import type { Block, Site } from '../types';

export interface BuilderState {
  past: Site[];
  present: Site;
  future: Site[];
  lastKey: string | null;
  lastAt: number;
}

export type BuilderAction =
  | { type: 'addBlock'; block: Block; index: number }
  | { type: 'moveBlock'; from: number; to: number }
  | { type: 'removeBlock'; id: string }
  | { type: 'updateField'; id: string; key: string; value: unknown }
  | { type: 'updateSite'; key: 'name' | 'font'; value: unknown }
  | { type: 'replace'; site: Site }
  | { type: 'undo' }
  | { type: 'redo' };

const MAX_HISTORY = 60;
const COALESCE_MS = 650;

export function initHistory(site: Site): BuilderState {
  return { past: [], present: site, future: [], lastKey: null, lastAt: 0 };
}

function commit(state: BuilderState, next: Site, coalesceKey?: string): BuilderState {
  const now = Date.now();
  const merge =
    Boolean(coalesceKey) &&
    state.lastKey === coalesceKey &&
    now - state.lastAt < COALESCE_MS;

  return {
    past: merge ? state.past : [...state.past.slice(-(MAX_HISTORY - 1)), state.present],
    present: next,
    future: [],
    lastKey: coalesceKey ?? null,
    lastAt: now,
  };
}

export function builderReducer(state: BuilderState, action: BuilderAction): BuilderState {
  switch (action.type) {
    case 'addBlock': {
      const blocks = [...state.present.blocks];
      const index = Math.max(0, Math.min(action.index, blocks.length));
      blocks.splice(index, 0, action.block);
      return commit(state, { ...state.present, blocks });
    }

    case 'moveBlock': {
      const blocks = [...state.present.blocks];
      if (
        action.from < 0 ||
        action.from >= blocks.length ||
        action.to < 0 ||
        action.to >= blocks.length ||
        action.from === action.to
      ) {
        return state;
      }
      const [moved] = blocks.splice(action.from, 1);
      blocks.splice(action.to, 0, moved);
      return commit(state, { ...state.present, blocks });
    }

    case 'removeBlock': {
      if (!state.present.blocks.some((b) => b.id === action.id)) return state;
      return commit(state, {
        ...state.present,
        blocks: state.present.blocks.filter((b) => b.id !== action.id),
      });
    }

    case 'updateField': {
      let found = false;
      const blocks = state.present.blocks.map((block) => {
        if (block.id !== action.id) return block;
        found = true;
        return { ...block, props: { ...block.props, [action.key]: action.value } };
      });
      if (!found) return state;
      return commit(
        state,
        { ...state.present, blocks },
        `${action.id}:${action.key}`,
      );
    }

    case 'updateSite': {
      const next = { ...state.present, [action.key]: action.value } as Site;
      return commit(state, next, `site:${action.key}`);
    }

    case 'replace':
      return initHistory(action.site);

    case 'undo': {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return {
        past: state.past.slice(0, -1),
        present: previous,
        future: [state.present, ...state.future].slice(0, MAX_HISTORY),
        lastKey: null,
        lastAt: 0,
      };
    }

    case 'redo': {
      if (state.future.length === 0) return state;
      const [next, ...rest] = state.future;
      return {
        past: [...state.past.slice(-(MAX_HISTORY - 1)), state.present],
        present: next,
        future: rest,
        lastKey: null,
        lastAt: 0,
      };
    }

    default:
      return state;
  }
}
