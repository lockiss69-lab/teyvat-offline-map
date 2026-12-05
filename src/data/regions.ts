import { RegionId, RegionInfo } from '../types';

export const REGIONS: RegionInfo[] = [
  {
    id: 'mondstadt',
    name: 'Mondstadt',
    element: 'Anemo',
    accentColor: '#4ecdc4',
    centerX: 76,
    centerY: 28,
    defaultZoom: 1.85,
    description: 'Kota Kebebasan dengan dataran tinggi berangin, Danau Cider, dan reruntuhan Stormterror.'
  },
  {
    id: 'liyue',
    name: 'Liyue',
    element: 'Geo',
    accentColor: '#e6b34d',
    centerX: 59,
    centerY: 54,
    defaultZoom: 1.8,
    description: 'Negeri Kontrak dengan puncak batu karst Jueyun, lembah terasering, dan Pelabuhan Liyue.'
  },
  {
    id: 'inazuma',
    name: 'Inazuma',
    element: 'Electro',
    accentColor: '#b388ff',
    centerX: 82,
    centerY: 76,
    defaultZoom: 1.9,
    description: 'Kepulauan Keabadian dengan pohon sakura suci, pulau badai petir, dan kuil kuno.'
  },
  {
    id: 'sumeru',
    name: 'Sumeru',
    element: 'Dendro',
    accentColor: '#7bd865',
    centerX: 34,
    centerY: 66,
    defaultZoom: 1.75,
    description: 'Negeri Kebijaksanaan yang memadukan hutan hujan raksasa dan gurun pasir keemasan.'
  },
  {
    id: 'fontaine',
    name: 'Fontaine',
    element: 'Hydro',
    accentColor: '#4fa8ff',
    centerX: 46,
    centerY: 25,
    defaultZoom: 1.9,
    description: 'Negeri Keadilan di dataran tinggi air terjun raksasa dengan reruntuhan mekanik air.'
  },
  {
    id: 'natlan',
    name: 'Natlan',
    element: 'Pyro',
    accentColor: '#ff785a',
    centerX: 18,
    centerY: 44,
    defaultZoom: 1.85,
    description: 'Negeri Api dengan ngarai vulkanik, tebing obsidian, dan mata air panas.'
  }
];

export const REGION_MAP: Record<RegionId, RegionInfo> = REGIONS.reduce(
  (acc, region) => {
    acc[region.id] = region;
    return acc;
  },
  {} as Record<RegionId, RegionInfo>
);
