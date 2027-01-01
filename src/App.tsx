import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';

import { TopBar } from './components/TopBar';
import { Sidebar } from './components/Sidebar';
import { Canvas } from './components/Canvas';
import { Inspector } from './components/Inspector';
import { Preview } from './components/Preview';
import { NewSiteModal } from './components/NewSiteModal';

import {
  BLOCK_DEFINITIONS,
  createBlankSite,
  createBlock,
  createStarterSite,
} from './data/blocks';
import { downloadHtml } from './lib/exportHtml';
import { loadStoredSite, saveStoredSite } from './lib/storage';
import { builderReducer, initHistory } from './state/builder';
import type { BlockType, Device, Site } from './types';

type ActiveDrag =
  | { from: 'palette'; type: BlockType }
  | { from: 'canvas'; blockId: string }
  | null;

function initialSite(): Site {
  return loadStoredSite() ?? createStarterSite();
}

export default function App() {
  const [history, dispatch] = useReducer(builderReducer, undefined, () =>
    initHistory(initialSite()),
  );
  const site = history.present;

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [device, setDevice] = useState<Device>('desktop');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [newOpen, setNewOpen] = useState(false);
  const [saveState, setSaveState] = useState<'saved' | 'saving'>('saved');
  const [activeDrag, setActiveDrag] = useState<ActiveDrag>(null);
  const [leftOpen, setLeftOpen] = useState(false);
  const [rightOpen, setRightOpen] = useState(false);

  // Set while a drag is in progress. Stops a drag from firing the palette
  // tile's click handler (which would add a second block at the end).
  const draggedRef = useRef(false);
  const siteRef = useRef(site);
  siteRef.current = site;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  /* ---------- Persistence ---------- */

  useEffect(() => {
    setSaveState('saving');
    const timer = window.setTimeout(() => {
      saveStoredSite(site);
      setSaveState('saved');
    }, 350);
    return () => window.clearTimeout(timer);
  }, [site]);

  // Write any pending change when the page is closed or hidden.
  useEffect(() => {
    const flush = () => saveStoredSite(siteRef.current);
    window.addEventListener('pagehide', flush);
    return () => window.removeEventListener('pagehide', flush);
  }, []);

  useEffect(() => {
    if (selectedId && !site.blocks.some((block) => block.id === selectedId)) {
      setSelectedId(null);
    }
  }, [site.blocks, selectedId]);

  /* ---------- Block actions ---------- */

  const addBlockAt = useCallback((type: BlockType, index: number) => {
    const block = createBlock(type);
    dispatch({ type: 'addBlock', block, index });
    setSelectedId(block.id);
    setLeftOpen(false);
    setRightOpen(true);
  }, []);

  const handlePaletteAdd = (type: BlockType) => {
    if (draggedRef.current) return;
    addBlockAt(type, site.blocks.length);
  };

  const handleDuplicate = (id: string) => {
    const index = site.blocks.findIndex((block) => block.id === id);
    if (index < 0) return;
    const source = site.blocks[index];
    const copy = createBlock(source.type, source.props);
    dispatch({ type: 'addBlock', block: copy, index: index + 1 });
    setSelectedId(copy.id);
    setLeftOpen(false);
    setRightOpen(true);
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setLeftOpen(false);
    setRightOpen(true);
  };

  const handleDelete = useCallback((id: string) => {
    dispatch({ type: 'removeBlock', id });
    setSelectedId((current) => (current === id ? null : current));
  }, []);

  const handleChangeBlockProp = (blockId: string, key: string, value: unknown) => {
    dispatch({ type: 'updateField', id: blockId, key, value });
  };

  const handleChangeSite = (key: 'name' | 'font', value: string) => {
    dispatch({ type: 'updateSite', key, value });
  };

  const handleReplaceSite = (next: Site) => {
    draggedRef.current = false;
    setActiveDrag(null);
    dispatch({ type: 'replace', site: next });
    setSelectedId(null);
    setPreviewOpen(false);
    setNewOpen(false);
    setLeftOpen(false);
    setRightOpen(false);
    setDevice('desktop');
  };

  /* ---------- Undo, redo and delete shortcuts ---------- */

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (previewOpen || newOpen) return;
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const typing =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable;
      if (typing) return;

      const mod = event.metaKey || event.ctrlKey;
      const key = event.key.toLowerCase();

      if (mod && key === 'z') {
        event.preventDefault();
        dispatch({ type: event.shiftKey ? 'redo' : 'undo' });
        return;
      }
      if (mod && key === 'y') {
        event.preventDefault();
        dispatch({ type: 'redo' });
        return;
      }
      if (selectedId && (event.key === 'Delete' || event.key === 'Backspace')) {
        event.preventDefault();
        handleDelete(selectedId);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewOpen, newOpen, selectedId, handleDelete]);

  /* ---------- Drag and drop ---------- */

  const releaseDragGuard = () => {
    window.setTimeout(() => {
      draggedRef.current = false;
    }, 0);
  };

  const handleDragStart = (event: DragStartEvent) => {
    const data = event.active.data.current as { from?: string; type?: BlockType } | undefined;
    if (data?.from === 'palette' && data.type) {
      draggedRef.current = true;
      setActiveDrag({ from: 'palette', type: data.type });
    } else if (data?.from === 'canvas') {
      draggedRef.current = true;
      setActiveDrag({ from: 'canvas', blockId: String(event.active.id) });
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDrag(null);
    releaseDragGuard();
    if (!over) return;

    const activeData = active.data.current as { from?: string; type?: BlockType } | undefined;
    const overData = over.data.current as { from?: string } | undefined;
    const blocks = site.blocks;

    if (activeData?.from === 'palette' && activeData.type) {
      const type = activeData.type;

      if (over.id === 'canvas-end') {
        addBlockAt(type, blocks.length);
        return;
      }
      if (over.id === 'canvas-empty') {
        addBlockAt(type, 0);
        return;
      }
      if (overData?.from === 'canvas') {
        const overIndex = blocks.findIndex((block) => block.id === String(over.id));
        if (overIndex < 0) return;
        const translated = active.rect.current.translated;
        const activeCenterY = translated
          ? translated.top + translated.height / 2
          : over.rect.top + over.rect.height / 2;
        const overCenterY = over.rect.top + over.rect.height / 2;
        addBlockAt(type, activeCenterY > overCenterY ? overIndex + 1 : overIndex);
      }
      return;
    }

    if (activeData?.from === 'canvas') {
      const from = blocks.findIndex((block) => block.id === String(active.id));
      if (from < 0) return;

      let to = -1;
      if (over.id === 'canvas-end') {
        to = blocks.length - 1;
      } else if (overData?.from === 'canvas') {
        to = blocks.findIndex((block) => block.id === String(over.id));
      }
      if (to < 0 || to === from) return;
      dispatch({ type: 'moveBlock', from, to });
    }
  };

  const handleDragCancel = () => {
    setActiveDrag(null);
    releaseDragGuard();
  };

  let overlayContent: React.ReactNode = null;
  if (activeDrag?.from === 'palette') {
    const def = BLOCK_DEFINITIONS[activeDrag.type];
    const Icon = def.icon;
    overlayContent = (
      <div className="drag-preview">
        <Icon size={15} />
        <span>Add</span>
        {def.label}
      </div>
    );
  } else if (activeDrag?.from === 'canvas') {
    const block = site.blocks.find((item) => item.id === activeDrag.blockId);
    if (block) {
      const def = BLOCK_DEFINITIONS[block.type];
      const Icon = def.icon;
      overlayContent = (
        <div className="drag-preview is-moving">
          <Icon size={15} />
          <span>Move</span>
          {def.label}
        </div>
      );
    }
  }

  /* ---------- Render ---------- */

  return (
    <div className="app">
      <TopBar
        name={site.name}
        saveState={saveState}
        device={device}
        canUndo={history.past.length > 0}
        canRedo={history.future.length > 0}
        onChangeName={(name) => handleChangeSite('name', name)}
        onChangeDevice={(nextDevice) => {
          setDevice(nextDevice);
          setLeftOpen(false);
          setRightOpen(false);
        }}
        onUndo={() => dispatch({ type: 'undo' })}
        onRedo={() => dispatch({ type: 'redo' })}
        onNew={() => {
          setLeftOpen(false);
          setRightOpen(false);
          setNewOpen(true);
        }}
        onPreview={() => setPreviewOpen(true)}
        onExport={() => downloadHtml(site)}
        blocksOpen={leftOpen}
        inspectorOpen={rightOpen}
        onToggleBlocks={() => {
          setLeftOpen((open) => !open);
          setRightOpen(false);
        }}
        onToggleInspector={() => {
          setRightOpen((open) => !open);
          setLeftOpen(false);
        }}
      />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <div className="workspace">
          <Sidebar
            onAdd={handlePaletteAdd}
            open={leftOpen}
            onClose={() => setLeftOpen(false)}
          />
          <Canvas
            site={site}
            device={device}
            selectedId={selectedId}
            draggingAny={activeDrag !== null}
            draggingFromPalette={activeDrag?.from === 'palette'}
            onSelect={handleSelect}
            onDuplicate={handleDuplicate}
            onDelete={handleDelete}
            onLoadSample={() => handleReplaceSite(createStarterSite())}
          />
          <Inspector
            site={site}
            selectedId={selectedId}
            onChangeBlockProp={handleChangeBlockProp}
            onChangeSite={handleChangeSite}
            onDuplicate={handleDuplicate}
            onDelete={handleDelete}
            open={rightOpen}
            onClose={() => setRightOpen(false)}
          />
        </div>

        <DragOverlay dropAnimation={null}>{overlayContent}</DragOverlay>
      </DndContext>

      {previewOpen ? (
        <Preview
          site={site}
          device={device}
          onDevice={setDevice}
          onClose={() => setPreviewOpen(false)}
          onExport={() => downloadHtml(site)}
        />
      ) : null}

      {newOpen ? (
        <NewSiteModal
          onBlank={() => handleReplaceSite(createBlankSite())}
          onSample={() => handleReplaceSite(createStarterSite())}
          onClose={() => setNewOpen(false)}
        />
      ) : null}
    </div>
  );
}
