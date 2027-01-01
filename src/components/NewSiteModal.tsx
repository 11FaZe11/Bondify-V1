import { useEffect } from 'react';
import { ArrowRight, FilePlus2, Sparkles, X } from 'lucide-react';

export interface NewSiteModalProps {
  onBlank: () => void;
  onSample: () => void;
  onClose: () => void;
}

export function NewSiteModal({ onBlank, onSample, onClose }: NewSiteModalProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="new-site-title">
        <div className="modal-head">
          <div>
            <div className="modal-kicker">New site</div>
            <h2 id="new-site-title">What would you like to build?</h2>
            <p className="modal-sub">
              Pick a starting point. Your current page stays as it is until you choose.
            </p>
          </div>
          <button type="button" className="tb-icon modal-close" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="modal-options">
          <button type="button" className="modal-option" onClick={onBlank} autoFocus>
            <span className="modal-option-icon">
              <FilePlus2 size={18} />
            </span>
            <span className="modal-option-text">
              <strong>Blank canvas</strong>
              <span>Start fresh with an empty page and build from zero.</span>
            </span>
            <ArrowRight size={16} className="modal-option-arrow" />
          </button>
          <button type="button" className="modal-option" onClick={onSample}>
            <span className="modal-option-icon">
              <Sparkles size={18} />
            </span>
            <span className="modal-option-text">
              <strong>Sample site</strong>
              <span>Open the Northstar Studio example, then make it your own.</span>
            </span>
            <ArrowRight size={16} className="modal-option-arrow" />
          </button>
        </div>
      </div>
    </div>
  );
}
