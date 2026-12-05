export type RegionId =
  | 'mondstadt'
  | 'liyue'
  | 'inazuma'
  | 'sumeru'
  | 'fontaine'
  | 'natlan';

export type CategoryGroup =
  | 'chests'
  | 'oculi'
  | 'navigation'
  | 'puzzles'
  | 'resources';

export type CategoryId =
  | 'chest_common'
  | 'chest_exquisite'
  | 'chest_precious'
  | 'chest_luxurious'
  | 'chest_remarkable'
  | 'oculus_anemo'
  | 'oculus_geo'
  | 'oculus_electro'
  | 'oculus_dendro'
  | 'oculus_hydro'
  | 'oculus_pyro'
  | 'waypoint'
  | 'statue'
  | 'domain'
  | 'boss'
  | 'puzzle_seelie'
  | 'puzzle_timetrial'
  | 'puzzle_mechanism'
  | 'resource_specialty'
  | 'resource_ore';

export interface RegionInfo {
  id: RegionId;
  name: string;
  element: string;
  accentColor: string;
  /** Map center coordinates in percentage (0-100) */
  centerX: number;
  centerY: number;
  defaultZoom: number;
  description: string;
}

export interface CategoryInfo {
  id: CategoryId;
  group: CategoryGroup;
  label: string;
  shortLabel: string;
  color: string;
  primogems?: number;
  badgeText: string;
}

export interface MapPin {
  id: string;
  title: string;
  region: RegionId;
  category: CategoryId;
  /** Coordinates in percentage (0-100) relative to map canvas */
  x: number;
  y: number;
  description: string;
  guideSteps: string[];
  images: string[];
  difficulty?: 'Mudah' | 'Sedang' | 'Sulit';
  rewardText?: string;
  isCustom?: boolean;
  createdAt?: string;
}

export interface UserMapState {
  foundIds: string[];
  customPins: MapPin[];
  pinNotes: Record<string, string>;
  pinExtraImages: Record<string, string[]>;
}
