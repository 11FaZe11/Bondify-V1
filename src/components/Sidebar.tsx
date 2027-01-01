import { useDraggable } from '@dnd-kit/core';
import { GripVertical, X } from 'lucide-react';
import { BLOCK_DEFINITIONS, BLOCK_LIST, CATEGORY_ORDER } from '../data/blocks';
import type { BlockDefinition, BlockType } from '../types';

function PaletteItem({ def, onAdd }: { def: BlockDefinition; onAdd: (type: BlockType) => void }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${def.type}`,
    data: { from: 'palette', type: def.type },
  });
  const Icon = def.icon;

  return (
    <button
      ref={setNodeRef}
      type="button"
      className={`palette-item ${isDragging ? 'is-dragging' : ''}`}
      onClick={() => onAdd(def.type)}
      title={`Drag to the page, or click to add ${def.label}`}
      {...listeners}
      {...attributes}
    >
      <span className="palette-icon">
        <Icon size={16} strokeWidth={1.9} />
      </span>
      <span className="palette-label">{def.label}</span>
    </button>
  );
}

export function Sidebar({
  onAdd,
  open,
  onClose,
}: {
  onAdd: (type: BlockType) => void;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <aside className={`sidebar ${open ? 'is-open' : ''}`} aria-label="Block library">
      <div className="sidebar-head">
        <div className="sidebar-title-row">
          <div className="sidebar-title-left">
            <h2>Blocks</h2>
            <span className="count-pill">{BLOCK_LIST.length}</span>
          </div>
          <button type="button" className="panel-close" onClick={onClose} aria-label="Close block library">
            <X size={16} />
          </button>
        </div>
        <p className="sidebar-sub">
          <GripVertical size={13} aria-hidden="true" />
          Drag a block onto the page, or click to add it.
        </p>
      </div>
      <div className="sidebar-scroll">
        {CATEGORY_ORDER.map((category) => {
          const defs = BLOCK_LIST.filter((def) => def.category === category);
          return (
            <section className="palette-group" key={category}>
              <h3 className="palette-group-title">{category}</h3>
              <div className="palette-grid">
                {defs.map((def) => (
                  <PaletteItem key={def.type} def={def} onAdd={onAdd} />
                ))}
              </div>
            </section>
          );
        })}
        <div className="sidebar-card">
          <span className="sidebar-card-dot" />
          <div>
            <strong>{BLOCK_DEFINITIONS.hero.label} starts the story.</strong>
            <p>Mix sections like building blocks. Every block can be edited, moved, duplicated or removed.</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
