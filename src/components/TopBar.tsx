import type { LucideIcon } from 'lucide-react';
import {
  Download,
  Eye,
  FilePlus2,
  Monitor,
  PanelLeft,
  Redo2,
  SlidersHorizontal,
  Smartphone,
  Tablet,
  Undo2,
} from 'lucide-react';
import type { Device } from '../types';

const DEVICES: { value: Device; label: string; icon: LucideIcon }[] = [
  { value: 'desktop', label: 'Desktop', icon: Monitor },
  { value: 'tablet', label: 'Tablet', icon: Tablet },
  { value: 'mobile', label: 'Mobile', icon: Smartphone },
];

export interface TopBarProps {
  name: string;
  saveState: 'saved' | 'saving';
  device: Device;
  canUndo: boolean;
  canRedo: boolean;
  onChangeName: (name: string) => void;
  onChangeDevice: (device: Device) => void;
  onUndo: () => void;
  onRedo: () => void;
  onNew: () => void;
  onPreview: () => void;
  onExport: () => void;
  blocksOpen: boolean;
  inspectorOpen: boolean;
  onToggleBlocks: () => void;
  onToggleInspector: () => void;
}

export function TopBar({
  name,
  saveState,
  device,
  canUndo,
  canRedo,
  onChangeName,
  onChangeDevice,
  onUndo,
  onRedo,
  onNew,
  onPreview,
  onExport,
  blocksOpen,
  inspectorOpen,
  onToggleBlocks,
  onToggleInspector,
}: TopBarProps) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="brand" aria-label="Bondify website builder">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span>Bondify</span>
        </div>
        <button
          type="button"
          className="tb-btn panel-toggle"
          onClick={onToggleBlocks}
          aria-expanded={blocksOpen}
          title="Open the block library"
        >
          <PanelLeft size={15} />
          <span>Blocks</span>
        </button>
        <span className="topbar-divider" aria-hidden="true" />
        <input
          className="project-name"
          value={name}
          onChange={(e) => onChangeName(e.target.value)}
          placeholder="Untitled site"
          maxLength={48}
          aria-label="Project name"
          spellCheck={false}
        />
        <button type="button" className="tb-icon" onClick={onNew} title="Start a new site" aria-label="Start a new site">
          <FilePlus2 size={16} />
        </button>
        <span className={`save-state ${saveState === 'saving' ? 'is-saving' : ''}`} aria-live="polite">
          <span className="save-dot" aria-hidden="true" />
          {saveState === 'saved' ? 'Saved locally' : 'Saving…'}
        </span>
      </div>

      <div className="topbar-center">
        <div className="segmented" role="group" aria-label="Canvas size">
          {DEVICES.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              className={`seg-btn ${device === value ? 'is-active' : ''}`}
              onClick={() => onChangeDevice(value)}
              aria-pressed={device === value}
              title={`${label} view`}
            >
              <Icon size={14} />
              <span className="seg-label">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className="tb-btn panel-toggle"
          onClick={onToggleInspector}
          aria-expanded={inspectorOpen}
          title="Open the block settings"
        >
          <SlidersHorizontal size={15} />
          <span>Edit</span>
        </button>
        <button
          type="button"
          className="tb-icon"
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          aria-label="Undo"
        >
          <Undo2 size={16} />
        </button>
        <button
          type="button"
          className="tb-icon"
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Shift+Z)"
          aria-label="Redo"
        >
          <Redo2 size={16} />
        </button>
        <span className="topbar-divider" aria-hidden="true" />
        <button type="button" className="tb-btn" onClick={onPreview} title="Preview your page">
          <Eye size={15} />
          Preview
        </button>
        <button type="button" className="tb-btn tb-btn-primary" onClick={onExport} title="Download your site as an HTML file">
          <Download size={15} />
          Export HTML
        </button>
      </div>
    </header>
  );
}
