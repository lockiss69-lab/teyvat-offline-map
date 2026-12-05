import { CategoryGroup, CategoryId, CategoryInfo } from '../types';

export const CATEGORY_GROUPS: { id: CategoryGroup; label: string }[] = [
  { id: 'chests', label: 'Peti Harta Karun (Chests)' },
  { id: 'oculi', label: 'Oculus & Koleksi Elemen' },
  { id: 'navigation', label: 'Waypoint, Domain & Boss' },
  { id: 'puzzles', label: 'Puzzle & Tantangan' },
  { id: 'resources', label: 'Material & Bijih' }
];

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'chest_common',
    group: 'chests',
    label: 'Common Chest',
    shortLabel: 'Common',
    color: '#9ca3af',
    primogems: 2,
    badgeText: 'C'
  },
  {
    id: 'chest_exquisite',
    group: 'chests',
    label: 'Exquisite Chest',
    shortLabel: 'Exquisite',
    color: '#34d399',
    primogems: 5,
    badgeText: 'E'
  },
  {
    id: 'chest_precious',
    group: 'chests',
    label: 'Precious Chest',
    shortLabel: 'Precious',
    color: '#a78bfa',
    primogems: 10,
    badgeText: 'P'
  },
  {
    id: 'chest_luxurious',
    group: 'chests',
    label: 'Luxurious Chest',
    shortLabel: 'Luxurious',
    color: '#fbbf24',
    primogems: 10,
    badgeText: 'L'
  },
  {
    id: 'chest_remarkable',
    group: 'chests',
    label: 'Remarkable Chest',
    shortLabel: 'Remarkable',
    color: '#38bdf8',
    primogems: 5,
    badgeText: 'R'
  },
  {
    id: 'oculus_anemo',
    group: 'oculi',
    label: 'Anemoculus',
    shortLabel: 'Anemoculus',
    color: '#4ecdc4',
    badgeText: 'A'
  },
  {
    id: 'oculus_geo',
    group: 'oculi',
    label: 'Geoculus',
    shortLabel: 'Geoculus',
    color: '#e6b34d',
    badgeText: 'G'
  },
  {
    id: 'oculus_electro',
    group: 'oculi',
    label: 'Electroculus',
    shortLabel: 'Electroculus',
    color: '#b388ff',
    badgeText: 'El'
  },
  {
    id: 'oculus_dendro',
    group: 'oculi',
    label: 'Dendroculus',
    shortLabel: 'Dendroculus',
    color: '#7bd865',
    badgeText: 'D'
  },
  {
    id: 'oculus_hydro',
    group: 'oculi',
    label: 'Hydroculus',
    shortLabel: 'Hydroculus',
    color: '#4fa8ff',
    badgeText: 'H'
  },
  {
    id: 'oculus_pyro',
    group: 'oculi',
    label: 'Pyroculus',
    shortLabel: 'Pyroculus',
    color: '#ff785a',
    badgeText: 'Py'
  },
  {
    id: 'waypoint',
    group: 'navigation',
    label: 'Teleport Waypoint',
    shortLabel: 'Waypoint',
    color: '#60a5fa',
    primogems: 5,
    badgeText: 'W'
  },
  {
    id: 'statue',
    group: 'navigation',
    label: 'Statue of The Seven',
    shortLabel: 'Statue',
    color: '#93c5fd',
    badgeText: 'S'
  },
  {
    id: 'domain',
    group: 'navigation',
    label: 'Domain',
    shortLabel: 'Domain',
    color: '#818cf8',
    primogems: 5,
    badgeText: 'Dm'
  },
  {
    id: 'boss',
    group: 'navigation',
    label: 'World Boss',
    shortLabel: 'Boss',
    color: '#f87171',
    badgeText: 'B'
  },
  {
    id: 'puzzle_seelie',
    group: 'puzzles',
    label: 'Seelie & Spirit',
    shortLabel: 'Seelie',
    color: '#67e8f9',
    badgeText: 'Se'
  },
  {
    id: 'puzzle_timetrial',
    group: 'puzzles',
    label: 'Time Trial Challenge',
    shortLabel: 'Time Trial',
    color: '#fb7185',
    badgeText: 'T'
  },
  {
    id: 'puzzle_mechanism',
    group: 'puzzles',
    label: 'Elemental Monument / Puzzle',
    shortLabel: 'Puzzle',
    color: '#facc15',
    badgeText: 'Pz'
  },
  {
    id: 'resource_specialty',
    group: 'resources',
    label: 'Local Specialty',
    shortLabel: 'Specialty',
    color: '#4ade80',
    badgeText: 'Sp'
  },
  {
    id: 'resource_ore',
    group: 'resources',
    label: 'Crystal & Ore',
    shortLabel: 'Ore',
    color: '#2dd4bf',
    badgeText: 'Or'
  }
];

export const CATEGORY_MAP: Record<CategoryId, CategoryInfo> = CATEGORIES.reduce(
  (acc, category) => {
    acc[category.id] = category;
    return acc;
  },
  {} as Record<CategoryId, CategoryInfo>
);
