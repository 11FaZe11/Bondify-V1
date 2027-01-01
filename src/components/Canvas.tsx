import { useMemo } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  Copy,
  GripVertical,
  Monitor,
  Plus,
  Smartphone,
  Sparkles,
  Tablet,
  Trash2,
} from 'lucide-react';
import { BLOCK_DEFINITIONS } from '../data/blocks';
import { renderBlock } from '../lib/render';
import { SITE_CSS } from '../lib/siteCss';
import type { Block, Device, Site } from '../types';

const DEVICE_LABEL: Record<Device, string> = {
  desktop: 'Desktop',
  tablet: 'Tablet',
  mobile: 'Mobile',
};

function EmptyCanvas({
  onLoadSample,
  highlight,
}: {
  onLoadSample: () => void;
  highlight: boolean;
}) {
  const { setNodeRef } = useDroppable({
    id: 'canvas-empty',
    data: { from: 'canvas-empty' },
  });

  return (
    <div ref={setNodeRef} className={`canvas-empty ${highlight ? 'is-over' : ''}`}>
      <span className="canvas-empty-icon">
        <Plus size={22} />
      </span>
      <h3>Your page starts here</h3>
      <p>
        Drag a block from the left and drop it on this page. Not sure where to begin? Load the
        sample site and make it yours.
      </p>
      <div className="canvas-empty-actions">
        <button type="button" className="empty-btn empty-btn-primary" onClick={onLoadSample}>
          <Sparkles size={15} />
          Load sample site
        </button>
      </div>
      <div className="canvas-empty-tip">
        <span>Tip</span>
        Add as many sections as you like. You can reorder them at any time.
      </div>
    </div>
  );
}

function EndDropZone({ dragging }: { dragging: boolean }) {
  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas-end',
    data: { from: 'canvas-end' },
  });

  return (
    <div
      ref={setNodeRef}
      className={`canvas-end-zone ${dragging ? 'is-active' : ''} ${isOver ? 'is-over' : ''}`}
    >
      {dragging ? <span>Drop here to add to the end</span> : null}
    </div>
  );
}

function SortableBlock({
  block,
  selected,
  onSelect,
  onDuplicate,
  onDelete,
}: {
  block: Block;
  selected: boolean;
  onSelect: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const def = BLOCK_DEFINITIONS[block.type];
  const Icon = def.icon;
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: block.id,
    data: { from: 'canvas' },
  });

  const html = useMemo(() => renderBlock(block), [block]);
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`canvas-block ${selected ? 'is-selected' : ''} ${isDragging ? 'is-dragging' : ''}`}
      data-block-type={block.type}
      onClick={() => onSelect(block.id)}
    >
      <div className="block-html" dangerouslySetInnerHTML={{ __html: html }} />
      <div className="block-toolbar" onClick={(e) => e.stopPropagation()}>
        <span className="block-chip">
          <Icon size={12} />
          {def.label}
        </span>
        <button
          ref={setActivatorNodeRef}
          type="button"
          className="block-tool block-tool-handle"
          title="Drag to reorder"
          aria-label={`Move ${def.label} block`}
          {...attributes}
          {...listeners}
        >
          <GripVertical size={14} />
        </button>
        <button
          type="button"
          className="block-tool"
          onClick={() => onDuplicate(block.id)}
          title="Duplicate block"
          aria-label={`Duplicate ${def.label} block`}
        >
          <Copy size={14} />
        </button>
        <button
          type="button"
          className="block-tool block-tool-danger"
          onClick={() => onDelete(block.id)}
          title="Delete block"
          aria-label={`Delete ${def.label} block`}
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}

export interface CanvasProps {
  site: Site;
  device: Device;
  selectedId: string | null;
  draggingAny: boolean;
  draggingFromPalette: boolean;
  onSelect: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onLoadSample: () => void;
}

export function Canvas({
  site,
  device,
  selectedId,
  draggingAny,
  draggingFromPalette,
  onSelect,
  onDuplicate,
  onDelete,
  onLoadSample,
}: CanvasProps) {
  const DeviceIcon = device === 'desktop' ? Monitor : device === 'tablet' ? Tablet : Smartphone;

  return (
    <main className="canvas">
      <style>{SITE_CSS}</style>
      <div className="canvas-topline">
        <div className="canvas-topline-left">
          <span className="topline-pill">
            <DeviceIcon size={13} />
            {DEVICE_LABEL[device]}
          </span>
          <span className="topline-count">
            {site.blocks.length} {site.blocks.length === 1 ? 'block' : 'blocks'}
          </span>
        </div>
        <span className="topline-hint">Click a block to edit it</span>
      </div>

      <div className="canvas-scroll">
        <div className={`page-frame device-${device}`}>
          <div className={`builder-page nb-page nb-font-${site.font}`}>
            {site.blocks.length === 0 ? (
              <EmptyCanvas onLoadSample={onLoadSample} highlight={draggingFromPalette} />
            ) : (
              <SortableContext
                items={site.blocks.map((block) => block.id)}
                strategy={verticalListSortingStrategy}
              >
                {site.blocks.map((block) => (
                  <SortableBlock
                    key={block.id}
                    block={block}
                    selected={selectedId === block.id}
                    onSelect={onSelect}
                    onDuplicate={onDuplicate}
                    onDelete={onDelete}
                  />
                ))}
                <EndDropZone dragging={draggingAny} />
              </SortableContext>
            )}
          </div>
        </div>
        <div className="canvas-bottom-space" />
      </div>
    </main>
  );
}
