import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  Plus,
  Trash2,
} from 'lucide-react';
import type { FieldDef } from '../types';

const HEX6 = /^#[0-9a-fA-F]{6}$/;

const SWATCHES = [
  '#171717',
  '#FFFFFF',
  '#F7F4EE',
  '#FF6B3D',
  '#E8552D',
  '#F5B841',
  '#2F6BFF',
  '#7C3AED',
  '#0F766E',
];

function isHex6(value: unknown): value is string {
  return typeof value === 'string' && HEX6.test(value);
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: unknown;
  onChange: (value: string) => void;
}) {
  const current = isHex6(value) ? value.toLowerCase() : '#171717';
  const [draft, setDraft] = useState(current);

  useEffect(() => {
    setDraft(isHex6(value) ? value.toLowerCase() : '#171717');
  }, [value]);

  const handleHex = (raw: string) => {
    const next = (raw.startsWith('#') ? raw : `#${raw}`).replace(/[^#0-9a-fA-F]/g, '').slice(0, 7);
    setDraft(next);
    if (HEX6.test(next)) onChange(next.toLowerCase());
  };

  return (
    <>
      <div className="color-row">
        <label className="color-well" style={{ background: current }} title="Pick a color">
          <input
            type="color"
            value={current}
            onChange={(e) => onChange(e.target.value.toLowerCase())}
            aria-label={`${label} color picker`}
          />
        </label>
        <input
          className="input input-mono"
          value={draft}
          onChange={(e) => handleHex(e.target.value)}
          onBlur={() => setDraft(current)}
          maxLength={7}
          spellCheck={false}
          aria-label={`${label} hex value`}
        />
      </div>
      <div className="swatches" role="group" aria-label={`${label} presets`}>
        {SWATCHES.map((color) => (
          <button
            key={color}
            type="button"
            className={`swatch ${current === color.toLowerCase() ? 'is-active' : ''}`}
            style={{ background: color }}
            onClick={() => onChange(color.toLowerCase())}
            title={color}
            aria-label={`Use color ${color}`}
          />
        ))}
      </div>
    </>
  );
}

function ImageField({
  value,
  placeholder,
  onChange,
}: {
  value: unknown;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  const url = typeof value === 'string' ? value : '';
  const [broken, setBroken] = useState(false);
  const looksValid = /^(https?:\/\/|data:image\/|\/[^/])/i.test(url.trim());

  useEffect(() => {
    setBroken(false);
  }, [url]);

  return (
    <>
      <div className="image-preview">
        {looksValid && !broken ? (
          <img src={url} alt="" onError={() => setBroken(true)} />
        ) : (
          <span className="image-preview-empty">
            <ImageIcon size={20} />
            No image
          </span>
        )}
      </div>
      <input
        className="input"
        value={url}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder ?? 'https://images.unsplash.com/...'}
        spellCheck={false}
      />
      <p className="field-hint">Paste a direct image link. Wide images around 1200px work best.</p>
    </>
  );
}

function ListField({
  field,
  value,
  onChange,
}: {
  field: FieldDef;
  value: unknown;
  onChange: (value: Record<string, any>[]) => void;
}) {
  const items: Record<string, any>[] = Array.isArray(value) ? value : [];
  const itemLabel = field.itemLabel ?? 'Item';

  const patchItem = (index: number, key: string, nextValue: unknown) => {
    onChange(items.map((item, i) => (i === index ? { ...item, [key]: nextValue } : item)));
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const addItem = () => {
    const template = field.newItem ? JSON.parse(JSON.stringify(field.newItem)) : {};
    onChange([...items, template]);
  };

  return (
    <div className="field field-list">
      <div className="field-label-row">
        <span className="field-label">{field.label}</span>
        <span className="field-count">{items.length}</span>
      </div>
      <div className="list-items">
        {items.map((item, index) => {
          const caption = item.name || item.title || item.value || item.caption || '';
          return (
            <div className="list-item" key={index}>
              <div className="list-item-head">
                <div className="list-item-heading">
                  <span className="list-item-title">
                    {itemLabel} {index + 1}
                  </span>
                  {caption ? <span className="list-item-caption">{caption}</span> : null}
                </div>
                <div className="list-item-actions">
                  <button
                    type="button"
                    className="icon-btn-xs"
                    onClick={() => moveItem(index, -1)}
                    disabled={index === 0}
                    title="Move up"
                    aria-label={`Move ${itemLabel} ${index + 1} up`}
                  >
                    <ChevronUp size={13} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn-xs"
                    onClick={() => moveItem(index, 1)}
                    disabled={index === items.length - 1}
                    title="Move down"
                    aria-label={`Move ${itemLabel} ${index + 1} down`}
                  >
                    <ChevronDown size={13} />
                  </button>
                  <button
                    type="button"
                    className="icon-btn-xs icon-btn-danger"
                    onClick={() => removeItem(index)}
                    title="Remove"
                    aria-label={`Remove ${itemLabel} ${index + 1}`}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
              {field.itemFields?.map((subField) => (
                <FieldControl
                  key={subField.key}
                  field={subField}
                  value={item[subField.key]}
                  onChange={(nextValue) => patchItem(index, subField.key, nextValue)}
                  compact
                />
              ))}
            </div>
          );
        })}
      </div>
      <button type="button" className="add-item-btn" onClick={addItem}>
        <Plus size={14} />
        {field.addLabel ?? `Add ${itemLabel.toLowerCase()}`}
      </button>
    </div>
  );
}

export interface FieldControlProps {
  field: FieldDef;
  value: unknown;
  onChange: (value: any) => void;
  compact?: boolean;
}

export function FieldControl({ field, value, onChange, compact = false }: FieldControlProps) {
  if (field.type === 'toggle') {
    const checked = Boolean(value);
    return (
      <div className={`field field-toggle ${compact ? 'is-compact' : ''}`}>
        <div className="field-label-row">
          <span className="field-label">{field.label}</span>
          <button
            type="button"
            role="switch"
            aria-checked={checked}
            aria-label={field.label}
            className={`switch ${checked ? 'is-on' : ''}`}
            onClick={() => onChange(!checked)}
          >
            <span className="switch-thumb" />
          </button>
        </div>
        {field.hint ? <p className="field-hint">{field.hint}</p> : null}
      </div>
    );
  }

  if (field.type === 'list') {
    return <ListField field={field} value={value} onChange={onChange} />;
  }

  let control: React.ReactNode;
  switch (field.type) {
    case 'textarea':
      control = (
        <textarea
          className="input textarea"
          value={String(value ?? '')}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          rows={compact ? Math.min(field.rows ?? 2, 3) : field.rows ?? 3}
          spellCheck={false}
        />
      );
      break;
    case 'color':
      control = <ColorField label={field.label} value={value} onChange={onChange} />;
      break;
    case 'image':
      control = <ImageField value={value} placeholder={field.placeholder} onChange={onChange} />;
      break;
    case 'select':
      control = (
        <div className="select-wrap">
          <select
            className="input select"
            value={String(value ?? field.options?.[0]?.value ?? '')}
            onChange={(e) => onChange(e.target.value)}
          >
            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown size={14} aria-hidden="true" />
        </div>
      );
      break;
    case 'range':
      control = (
        <div className="range-row">
          <input
            type="range"
            min={field.min ?? 0}
            max={field.max ?? 100}
            step={field.step ?? 1}
            value={Number(value) || 0}
            onChange={(e) => onChange(Number(e.target.value))}
            aria-label={field.label}
          />
          <span className="range-value">{Number(value) || 0}px</span>
        </div>
      );
      break;
    default:
      control = (
        <input
          className="input"
          type="text"
          value={String(value ?? '')}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
          spellCheck={false}
        />
      );
  }

  return (
    <div
      className={`field ${compact ? 'is-compact' : ''} ${field.type === 'color' ? 'field-color' : ''} ${
        field.type === 'image' ? 'field-image' : ''
      }`}
    >
      <div className="field-label-row">
        <span className="field-label">{field.label}</span>
      </div>
      {control}
      {field.hint ? <p className="field-hint">{field.hint}</p> : null}
    </div>
  );
}
