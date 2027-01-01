import { useEffect, useState } from 'react';
import { Check, Copy, Sparkles, Trash2, X } from 'lucide-react';
import { BLOCK_DEFINITIONS } from '../data/blocks';
import type { Block, FieldDef, Site, SiteFont } from '../types';
import { FieldControl } from './Fields';

const NAME_FIELD: FieldDef = {
  key: 'name',
  label: 'Project name',
  type: 'text',
  placeholder: 'My website',
};

const FONT_OPTIONS: { value: SiteFont; label: string; note: string; sampleClass: string }[] = [
  { value: 'modern', label: 'Modern', note: 'Manrope + Inter', sampleClass: 'font-sample-modern' },
  { value: 'editorial', label: 'Editorial', note: 'Fraunces + DM Sans', sampleClass: 'font-sample-editorial' },
  { value: 'minimal', label: 'Minimal', note: 'Inter throughout', sampleClass: 'font-sample-minimal' },
];

export interface InspectorProps {
  site: Site;
  selectedId: string | null;
  onChangeBlockProp: (blockId: string, key: string, value: unknown) => void;
  onChangeSite: (key: 'name' | 'font', value: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  open: boolean;
  onClose: () => void;
}

export function Inspector({
  site,
  selectedId,
  onChangeBlockProp,
  onChangeSite,
  onDuplicate,
  onDelete,
  open,
  onClose,
}: InspectorProps) {
  const block: Block | null = selectedId
    ? site.blocks.find((item) => item.id === selectedId) ?? null
    : null;
  const [tab, setTab] = useState<'content' | 'style'>('content');

  useEffect(() => {
    setTab('content');
  }, [selectedId]);

  if (!block) {
    return (
      <aside className={`inspector ${open ? 'is-open' : ''}`} aria-label="Site settings">
        <div className="inspector-head">
          <button type="button" className="panel-close inspector-close" onClick={onClose} aria-label="Close settings">
            <X size={16} />
          </button>
          <div className="inspector-kicker">Site settings</div>
          <h2 className="inspector-heading">Page setup</h2>
          <p className="inspector-sub">Quick controls for the whole page.</p>
        </div>
        <div className="inspector-body">
          <FieldControl
            field={NAME_FIELD}
            value={site.name}
            onChange={(value) => onChangeSite('name', String(value))}
          />

          <div className="field">
            <div className="field-label-row">
              <span className="field-label">Typography</span>
            </div>
            <div className="font-options" role="group" aria-label="Typography">
              {FONT_OPTIONS.map((option) => {
                const active = site.font === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    className={`font-option ${active ? 'is-active' : ''}`}
                    onClick={() => onChangeSite('font', option.value)}
                    aria-pressed={active}
                  >
                    <span className={`font-sample ${option.sampleClass}`}>Aa</span>
                    <span className="font-option-text">
                      <strong>{option.label}</strong>
                      <span>{option.note}</span>
                    </span>
                    {active ? <Check size={15} className="font-option-check" /> : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="inspector-note">
            <Sparkles size={16} />
            <div>
              <strong>Make it yours</strong>
              <p>Click any block on the page to edit its text, images, colors and spacing.</p>
            </div>
          </div>
          <div className="inspector-note is-muted">
            <Check size={15} />
            <div>
              <strong>Saved automatically</strong>
              <p>Your work stays in this browser. No account and no sign-in.</p>
            </div>
          </div>
          <div className="inspector-credit">
            <strong>Bondify</strong>
            <span>Developer: Abdo Zakaria</span>
            <a href="tel:+2011007589099">+2011007589099</a>
            <a href="mailto:abdozakaria0106@gmail.com">abdozakaria0106@gmail.com</a>
          </div>
        </div>
      </aside>
    );
  }

  const def = BLOCK_DEFINITIONS[block.type];
  const Icon = def.icon;
  const index = site.blocks.findIndex((item) => item.id === block.id);
  const fields = tab === 'content' ? def.content : def.style;

  return (
    <aside className={`inspector ${open ? 'is-open' : ''}`} aria-label={`${def.label} settings`}>
      <div className="inspector-head">
        <button type="button" className="panel-close inspector-close" onClick={onClose} aria-label="Close settings">
          <X size={16} />
        </button>
        <div className="inspector-kicker">Editing block</div>
        <div className="inspector-title-row">
          <span className="inspector-block-icon">
            <Icon size={15} />
          </span>
          <h2>{def.label}</h2>
          <span className="inspector-block-num">#{index + 1}</span>
        </div>
        <div className="tabs" role="tablist" aria-label="Block settings">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'content'}
            className={`tab ${tab === 'content' ? 'is-active' : ''}`}
            onClick={() => setTab('content')}
          >
            Content
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'style'}
            className={`tab ${tab === 'style' ? 'is-active' : ''}`}
            onClick={() => setTab('style')}
          >
            Style
          </button>
        </div>
      </div>

      <div className="inspector-body">
        {fields.map((field) => (
          <FieldControl
            key={field.key}
            field={field}
            value={block.props[field.key]}
            onChange={(value) => onChangeBlockProp(block.id, field.key, value)}
          />
        ))}
        {tab === 'style' ? (
          <p className="inspector-footnote">
            Colors and spacing apply to this block only. Use Ctrl+Z to undo any change.
          </p>
        ) : null}
      </div>

      <div className="inspector-footer">
        <button type="button" className="inspector-action" onClick={() => onDuplicate(block.id)}>
          <Copy size={14} />
          Duplicate
        </button>
        <button
          type="button"
          className="inspector-action is-danger"
          onClick={() => onDelete(block.id)}
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </aside>
  );
}
