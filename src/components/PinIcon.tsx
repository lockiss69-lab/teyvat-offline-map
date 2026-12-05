import React from 'react';
import {
  Archive,
  Check,
  Compass,
  Crown,
  Flame,
  Gem,
  MapPin as MapPinIcon,
  Mountain,
  Pickaxe,
  ShieldAlert,
  Sparkles,
  Sprout,
  Timer
} from 'lucide-react';
import { CategoryId } from '../types';
import { CATEGORY_MAP } from '../data/categories';

interface PinBadgeProps {
  category: CategoryId;
  size?: number;
}

export const CategoryGlyph: React.FC<PinBadgeProps> = ({ category, size = 14 }) => {
  if (category.startsWith('chest_luxurious') || category.startsWith('chest_precious')) {
    return <Crown size={size} strokeWidth={2.2} />;
  }
  if (category.startsWith('chest_')) {
    return <Archive size={size} strokeWidth={2.2} />;
  }
  if (category.startsWith('oculus_')) {
    return <Sparkles size={size} strokeWidth={2.2} />;
  }
  switch (category) {
    case 'waypoint':
      return <Compass size={size} strokeWidth={2.2} />;
    case 'statue':
      return <Mountain size={size} strokeWidth={2.2} />;
    case 'domain':
      return <Gem size={size} strokeWidth={2.2} />;
    case 'boss':
      return <ShieldAlert size={size} strokeWidth={2.2} />;
    case 'puzzle_seelie':
      return <Flame size={size} strokeWidth={2.2} />;
    case 'puzzle_timetrial':
      return <Timer size={size} strokeWidth={2.2} />;
    case 'puzzle_mechanism':
      return <Sparkles size={size} strokeWidth={2.2} />;
    case 'resource_specialty':
      return <Sprout size={size} strokeWidth={2.2} />;
    case 'resource_ore':
      return <Pickaxe size={size} strokeWidth={2.2} />;
    default:
      return <MapPinIcon size={size} strokeWidth={2.2} />;
  }
};

interface MapMarkerProps {
  category: CategoryId;
  isFound: boolean;
  isSelected: boolean;
  isCustom?: boolean;
}

export const MapMarker: React.FC<MapMarkerProps> = ({
  category,
  isFound,
  isSelected,
  isCustom
}) => {
  const info = CATEGORY_MAP[category];
  return (
    <div
      className={`map-marker ${isFound ? 'is-found' : ''} ${isSelected ? 'is-selected' : ''} ${
        isCustom ? 'is-custom' : ''
      }`}
      style={{ '--pin-color': info.color } as React.CSSProperties}
    >
      <div className="map-marker-circle">
        <CategoryGlyph category={category} size={14} />
      </div>
      <div className="map-marker-tip" />
      {isFound && (
        <span className="map-marker-check" title="Sudah ditemukan">
          <Check size={9} strokeWidth={3} />
        </span>
      )}
    </div>
  );
};
