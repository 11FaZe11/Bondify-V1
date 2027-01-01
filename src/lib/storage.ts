import { BLOCK_DEFINITIONS } from '../data/blocks';
import type { Block, BlockType, Site, SiteFont } from '../types';

const STORAGE_KEY = 'bondify.site.v1';
const LEGACY_KEY = 'brik.site.v1';
const FONTS: SiteFont[] = ['modern', 'editorial', 'minimal'];

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function isRecord(value: unknown): value is Record<string, any> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

export function loadStoredSite(): Site | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const rawSite = parsed?.site;
    if (!isRecord(rawSite) || !Array.isArray(rawSite.blocks)) return null;

    const blocks: Block[] = [];
    for (const rawBlock of rawSite.blocks) {
      if (!isRecord(rawBlock)) continue;
      if (typeof rawBlock.id !== 'string' || typeof rawBlock.type !== 'string') continue;
      if (!(rawBlock.type in BLOCK_DEFINITIONS)) continue;
      const type = rawBlock.type as BlockType;
      const def = BLOCK_DEFINITIONS[type];
      const props = isRecord(rawBlock.props) ? clone(rawBlock.props) : {};
      blocks.push({
        id: rawBlock.id,
        type,
        props: { ...clone(def.defaults), ...props },
      });
    }

    const font: SiteFont = FONTS.includes(rawSite.font) ? rawSite.font : 'modern';
    return {
      name: typeof rawSite.name === 'string' ? rawSite.name : 'Untitled site',
      font,
      blocks,
    };
  } catch {
    return null;
  }
}

export function saveStoredSite(site: Site): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, site }));
  } catch {
    // Storage can be full or blocked. The editor still works in memory.
  }
}
