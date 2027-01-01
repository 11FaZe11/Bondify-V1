import { useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Monitor,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { generateHtml, openHtmlInNewTab } from '../lib/exportHtml';
import type { Device, Site } from '../types';

const PREVIEW_DEVICES: { value: Device; label: string; icon: typeof Monitor }[] = [
  { value: 'desktop', label: 'Desktop', icon: Monitor },
  { value: 'tablet', label: 'Tablet', icon: Tablet },
  { value: 'mobile', label: 'Mobile', icon: Smartphone },
];

export interface PreviewProps {
  site: Site;
  device: Device;
  onDevice: (device: Device) => void;
  onClose: () => void;
  onExport: () => void;
}

export function Preview({ site, device, onDevice, onClose, onExport }: PreviewProps) {
  const html = useMemo(() => generateHtml(site), [site]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="preview-overlay" role="dialog" aria-modal="true" aria-label="Site preview">
      <div className="preview-bar">
        <div className="preview-bar-left">
          <button type="button" className="tb-btn preview-back" onClick={onClose}>
            <ArrowLeft size={15} />
            Back to editor
          </button>
        </div>

        <div className="preview-center">
          <div className="segmented" role="group" aria-label="Preview size">
            {PREVIEW_DEVICES.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                className={`seg-btn ${device === value ? 'is-active' : ''}`}
                onClick={() => onDevice(value)}
                aria-pressed={device === value}
                title={`${label} preview`}
              >
                <Icon size={14} />
                <span className="seg-label">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="preview-bar-right">
          <button
            type="button"
            className="tb-btn preview-open"
            onClick={() => openHtmlInNewTab(site)}
            title="Open this page in a new browser tab"
          >
            <ExternalLink size={14} />
            <span className="preview-open-label">Open in new tab</span>
          </button>
          <button type="button" className="tb-btn tb-btn-primary" onClick={onExport}>
            <Download size={15} />
            Export HTML
          </button>
        </div>
      </div>

      <div className="preview-stage">
        <div className={`preview-shell device-${device}`}>
          <iframe title={`Preview of ${site.name || 'your website'}`} srcDoc={html} />
        </div>
      </div>
    </div>
  );
}
