import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Crosshair, LocateFixed, Minus, Plus } from 'lucide-react';
import { REGIONS } from '../data/regions';
import { MapPin } from '../types';
import { MapMarker } from './PinIcon';

interface MapCanvasProps {
  pins: MapPin[];
  foundSet: Set<string>;
  selectedPinId: string | null;
  isAddMode: boolean;
  focusRequest: { x: number; y: number; zoom: number; nonce: number } | null;
  onSelectPin: (pin: MapPin) => void;
  onPlacePin: (x: number, y: number) => void;
}

const MAP_WIDTH = 1600;
const MAP_HEIGHT = 900;
const MIN_SCALE = 0.65;
const MAX_SCALE = 5.0;

export const MapCanvas: React.FC<MapCanvasProps> = ({
  pins,
  foundSet,
  selectedPinId,
  isAddMode,
  focusRequest,
  onSelectPin,
  onPlacePin
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });
  const [isDragging, setIsDragging] = useState(false);

  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragStartRef = useRef<{
    x: number;
    y: number;
    tx: number;
    ty: number;
    moved: boolean;
  } | null>(null);
  const pinchStartRef = useRef<{
    dist: number;
    scale: number;
    midX: number;
    midY: number;
    tx: number;
    ty: number;
  } | null>(null);

  const clampTransform = useCallback((tx: number, ty: number, scale: number) => {
    const vp = viewportRef.current;
    if (!vp) return { x: tx, y: ty, scale };
    const vw = vp.clientWidth;
    const vh = vp.clientHeight;
    const clampedScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));
    const mapW = MAP_WIDTH * clampedScale;
    const mapH = MAP_HEIGHT * clampedScale;
    const margin = 120;

    const minX = Math.min(margin, vw - mapW - margin);
    const maxX = Math.max(vw - margin - mapW, margin);
    const minY = Math.min(margin, vh - mapH - margin);
    const maxY = Math.max(vh - margin - mapH, margin);

    return {
      x: Math.min(Math.max(tx, minX), maxX),
      y: Math.min(Math.max(ty, minY), maxY),
      scale: clampedScale
    };
  }, []);

  const centerOn = useCallback(
    (pctX: number, pctY: number, targetScale: number) => {
      const vp = viewportRef.current;
      if (!vp) return;
      const vw = vp.clientWidth;
      const vh = vp.clientHeight;
      const clampedScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, targetScale));
      const worldX = (pctX / 100) * MAP_WIDTH;
      const worldY = (pctY / 100) * MAP_HEIGHT;
      const nextX = vw / 2 - worldX * clampedScale;
      const nextY = vh / 2 - worldY * clampedScale;
      setTransform(clampTransform(nextX, nextY, clampedScale));
    },
    [clampTransform]
  );

  // Initial fit-to-screen center
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const fitScale = Math.max(
      MIN_SCALE,
      Math.min(vp.clientWidth / MAP_WIDTH, vp.clientHeight / MAP_HEIGHT) * 1.35
    );
    centerOn(54, 48, fitScale);
  }, [centerOn]);

  useEffect(() => {
    if (!focusRequest) return;
    centerOn(focusRequest.x, focusRequest.y, focusRequest.zoom);
  }, [focusRequest, centerOn]);

  const zoomBy = (factor: number, clientX?: number, clientY?: number) => {
    const vp = viewportRef.current;
    if (!vp) return;
    const rect = vp.getBoundingClientRect();
    const cx = clientX !== undefined ? clientX - rect.left : rect.width / 2;
    const cy = clientY !== undefined ? clientY - rect.top : rect.height / 2;

    setTransform((prev) => {
      const nextScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, prev.scale * factor));
      const ratio = nextScale / prev.scale;
      const nextX = cx - (cx - prev.x) * ratio;
      const nextY = cy - (cy - prev.y) * ratio;
      return clampTransform(nextX, nextY, nextScale);
    });
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.14 : 0.88;
    zoomBy(factor, e.clientX, e.clientY);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('.map-pin-btn')) {
      return;
    }
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 1) {
      setIsDragging(true);
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        tx: transform.x,
        ty: transform.y,
        moved: false
      };
      pinchStartRef.current = null;
    } else if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      pinchStartRef.current = {
        dist: Math.max(dist, 1),
        scale: transform.scale,
        midX,
        midY,
        tx: transform.x,
        ty: transform.y
      };
      dragStartRef.current = null;
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2 && pinchStartRef.current && viewportRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      const rect = viewportRef.current.getBoundingClientRect();
      const localMidX = midX - rect.left;
      const localMidY = midY - rect.top;
      const startLocalX = pinchStartRef.current.midX - rect.left;
      const startLocalY = pinchStartRef.current.midY - rect.top;

      const nextScale = Math.min(
        MAX_SCALE,
        Math.max(MIN_SCALE, pinchStartRef.current.scale * (dist / pinchStartRef.current.dist))
      );
      const ratio = nextScale / pinchStartRef.current.scale;
      const nextX =
        localMidX - (startLocalX - pinchStartRef.current.tx) * ratio;
      const nextY =
        localMidY - (startLocalY - pinchStartRef.current.ty) * ratio;
      setTransform(clampTransform(nextX, nextY, nextScale));
      return;
    }

    if (pointersRef.current.size === 1 && dragStartRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      if (Math.hypot(dx, dy) > 5) {
        dragStartRef.current.moved = true;
      }
      setTransform(
        clampTransform(
          dragStartRef.current.tx + dx,
          dragStartRef.current.ty + dy,
          transform.scale
        )
      );
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const wasTap =
      pointersRef.current.size === 1 &&
      dragStartRef.current &&
      !dragStartRef.current.moved;

    if (wasTap && isAddMode && viewportRef.current) {
      const rect = viewportRef.current.getBoundingClientRect();
      const worldX = (e.clientX - rect.left - transform.x) / transform.scale;
      const worldY = (e.clientY - rect.top - transform.y) / transform.scale;
      const pctX = Math.min(99, Math.max(1, (worldX / MAP_WIDTH) * 100));
      const pctY = Math.min(99, Math.max(1, (worldY / MAP_HEIGHT) * 100));
      onPlacePin(pctX, pctY);
    }

    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size === 0) {
      setIsDragging(false);
      dragStartRef.current = null;
      pinchStartRef.current = null;
    }
  };

  return (
    <div
      ref={viewportRef}
      className={`map-viewport ${isDragging ? 'dragging' : ''} ${isAddMode ? 'add-mode' : ''}`}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {isAddMode && (
        <div className="add-mode-banner">
          <Crosshair size={16} />
          <span>Ketuk lokasi mana saja di peta untuk menaruh Pin Kustom</span>
        </div>
      )}

      <div
        className="map-world"
        style={{
          width: MAP_WIDTH,
          height: MAP_HEIGHT,
          transform: `translate3d(${transform.x}px, ${transform.y}px, 0) scale(${transform.scale})`
        }}
      >
        <img
          src="./assets/map/teyvat-map.jpg"
          alt="Peta Dunia Teyvat Offline"
          className="map-bg-image"
          draggable={false}
        />

        {/* Subtle Cartographic Grid */}
        <div className="map-grid-overlay" />

        {/* Region Labels */}
        {REGIONS.map((region) => (
          <div
            key={region.id}
            className="region-map-label"
            style={{
              left: `${region.centerX}%`,
              top: `${region.centerY}%`,
              '--region-accent': region.accentColor,
              transform: `translate(-50%, -50%) scale(${1 / Math.max(0.75, Math.min(1.6, transform.scale * 0.85))})`
            } as React.CSSProperties}
          >
            <span className="region-map-name">{region.name}</span>
            <span className="region-map-elem">{region.element}</span>
          </div>
        ))}

        {/* Interactive Pins */}
        {pins.map((pin) => {
          const isFound = foundSet.has(pin.id);
          const isSelected = selectedPinId === pin.id;
          const inverseScale = 1 / Math.pow(transform.scale, 0.72);
          return (
            <button
              key={pin.id}
              type="button"
              className={`map-pin-btn ${isSelected ? 'selected' : ''}`}
              style={{
                left: `${pin.x}%`,
                top: `${pin.y}%`,
                transform: `translate(-50%, -100%) scale(${inverseScale})`
              }}
              onClick={(ev) => {
                ev.stopPropagation();
                onSelectPin(pin);
              }}
              aria-label={pin.title}
            >
              <MapMarker
                category={pin.category}
                isFound={isFound}
                isSelected={isSelected}
                isCustom={pin.isCustom}
              />
            </button>
          );
        })}
      </div>

      {/* Zoom Controls */}
      <div className="zoom-controls">
        <button onClick={() => zoomBy(1.25)} title="Perbesar" aria-label="Perbesar peta">
          <Plus size={18} />
        </button>
        <button onClick={() => zoomBy(0.8)} title="Perkecil" aria-label="Perkecil peta">
          <Minus size={18} />
        </button>
        <button onClick={() => centerOn(54, 48, 1)} title="Reset tampilan" aria-label="Reset tampilan peta">
          <LocateFixed size={17} />
        </button>
      </div>
    </div>
  );
};
