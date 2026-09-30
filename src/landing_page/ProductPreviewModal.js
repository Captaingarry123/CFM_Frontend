import { useCallback, useEffect, useId, useRef, useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../utils/api';
import { fetchPublicProtectedBlob } from '../utils/filePreview';
import SecurePdfViewer from '../components/productPreview/SecurePdfViewer';
import {
  clearPreviewAccessToken,
  endPreviewSession,
  getOrCreatePreviewSessionId,
  getStoredPreviewAccessToken,
  getStoredPreviewAllowedRank,
  trackPreviewSession,
  verifyPreviewPassword,
} from '../utils/productPreviewAccess';
import {
  isPublicPreviewRank,
  PRODUCT_PREVIEW_INTRO,
  PRODUCT_PREVIEW_TIERS,
} from '../constants/productPreviewRoles';
import { registerProductPreviewOpener } from './productPreviewBus';
import RequestAccessModal from './RequestAccessModal';
import {
  PRODUCT_PREVIEW_ALL_LIVE_EVENTS,
  PRODUCT_PREVIEW_LIVE_DEBOUNCE_MS,
  subscribeToLiveRefresh,
} from '../services/socket';
import './product-preview-modal.css';

const publicApi = axios.create({ baseURL: API_BASE_URL, timeout: 30000 });

function RankPicker({
  selectedRank,
  onSelect,
  onRestrictedSelect,
  rankMap,
  loadingRanks,
  disabled,
  onOpenChange,
}) {
  const listboxId = useId();
  const rootRef = useRef(null);
  const [open, setOpen] = useState(false);

  const setPickerOpen = useCallback(
    (value) => {
      setOpen(value);
      onOpenChange?.(value);
    },
    [onOpenChange]
  );

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setPickerOpen(false);
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open, setPickerOpen]);

  const handleSelect = (rank, hasDocument) => {
    if (!hasDocument || loadingRanks || disabled) return;
    onSelect(rank);
    if (!isPublicPreviewRank(rank)) {
      onRestrictedSelect?.(rank);
    }
    setPickerOpen(false);
  };

  const availableCount = PRODUCT_PREVIEW_TIERS.flatMap((tier) => tier.ranks).filter(
    (rank) => rankMap.get(rank)?.hasDocument
  ).length;

  const selectedLabel = selectedRank || 'Select rank…';

  return (
    <div
      ref={rootRef}
      className={`pp-rank-picker${open ? ' is-open' : ''}${disabled ? ' is-disabled' : ''}`}
    >
      <div className="pp-rank-field">
        <button
          type="button"
          className="pp-rank-trigger"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          disabled={disabled}
          onClick={() => setPickerOpen(!open)}
        >
          <span className="pp-rank-trigger-main">
            <span className={selectedRank ? 'pp-rank-trigger-value' : 'pp-rank-trigger-placeholder'}>
              {selectedLabel}
            </span>
            {!loadingRanks && !selectedRank ? (
              <span className="pp-rank-trigger-meta">
                {availableCount} preview{availableCount === 1 ? '' : 's'} ready
              </span>
            ) : null}
          </span>
          <span className="pp-rank-chevron-wrap" aria-hidden="true">
            <svg className="pp-rank-chevron" width="16" height="16" viewBox="0 0 16 16">
              <path
                d="m4 6 4 4 4-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>

        {open ? (
          <div className="pp-rank-menu-wrap">
            <div className="pp-rank-menu" id={listboxId} role="listbox" aria-label="Select rank">
              {PRODUCT_PREVIEW_TIERS.map((tier) => {
                const tierAvailable = tier.ranks.filter((rank) => rankMap.get(rank)?.hasDocument).length;

                return (
                  <div
                    key={tier.id}
                    className="pp-rank-group"
                    style={{
                      '--tier-accent': tier.accent,
                      '--tier-accent-soft': tier.accentSoft,
                      '--tier-accent-border': tier.accentBorder,
                    }}
                  >
                    <div className="pp-rank-group-head">
                      <div className="pp-rank-group-labels">
                        <span className="pp-rank-tier">{tier.name}</span>
                        <span className="pp-rank-tier-title">{tier.title}</span>
                      </div>
                      {!loadingRanks ? (
                        <span className="pp-rank-tier-count">
                          {tierAvailable}/{tier.ranks.length}
                        </span>
                      ) : null}
                    </div>
                    <ul className="pp-rank-options">
                      {tier.ranks.map((rank) => {
                        const info = rankMap.get(rank);
                        const hasDocument = Boolean(info?.hasDocument);
                        const isSelected = selectedRank === rank;
                        const showSoon = !loadingRanks && !hasDocument;
                        const isPublic = isPublicPreviewRank(rank);

                        return (
                          <li key={rank}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              className={[
                                'pp-rank-option',
                                isSelected ? 'is-selected' : '',
                                hasDocument ? 'is-ready' : '',
                                hasDocument && isPublic ? 'is-public' : '',
                                hasDocument && !isPublic ? 'is-restricted' : '',
                                !hasDocument && !loadingRanks ? 'is-unavailable' : '',
                              ]
                                .filter(Boolean)
                                .join(' ')}
                              disabled={!hasDocument || loadingRanks || disabled}
                              onClick={() => handleSelect(rank, hasDocument)}
                            >
                              <span className="pp-rank-option-main">
                                <span className="pp-rank-option-name">{rank}</span>
                                {info?.description ? (
                                  <span className="pp-rank-option-desc">{info.description}</span>
                                ) : null}
                              </span>
                              <span className="pp-rank-option-status">
                                {showSoon ? (
                                  <span className="pp-rank-soon">Coming soon</span>
                                ) : hasDocument ? (
                                  isPublic ? (
                                    <span className="pp-rank-public">Public</span>
                                  ) : (
                                    <span className="pp-rank-restricted">Restricted</span>
                                  )
                                ) : null}
                                {hasDocument && isSelected ? (
                                  <svg className="pp-rank-check" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                                    <path
                                      d="M2.5 7.5 5.5 10.5 11.5 3.5"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="1.5"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                ) : null}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function ProductPreviewModal() {
  const [open, setOpen] = useState(false);
  const [loadingRanks, setLoadingRanks] = useState(false);
  const [opening, setOpening] = useState(false);
  const [selectedRank, setSelectedRank] = useState('');
  const [ranks, setRanks] = useState([]);
  const [error, setError] = useState('');
  const [rankMenuOpen, setRankMenuOpen] = useState(false);
  const [previewPassword, setPreviewPassword] = useState('');
  const [viewerName, setViewerName] = useState('');
  const [showPasswordFields, setShowPasswordFields] = useState(false);
  const [requestAccessOpen, setRequestAccessOpen] = useState(false);
  const [requestAccessRank, setRequestAccessRank] = useState('');
  const [secureViewer, setSecureViewer] = useState({ open: false, blob: null, title: '' });
  const [activePreview, setActivePreview] = useState({
    rank: '',
    isPublic: false,
    viewerName: 'Guest',
  });

  const selectedIsPublic = selectedRank ? isPublicPreviewRank(selectedRank) : false;
  const selectedIsRestricted = selectedRank ? !isPublicPreviewRank(selectedRank) : false;

  const close = useCallback(() => {
    setOpen(false);
    setError('');
    setSelectedRank('');
    setRankMenuOpen(false);
    setPreviewPassword('');
    setViewerName('');
    setShowPasswordFields(false);
  }, []);

  useEffect(() => registerProductPreviewOpener(() => setOpen(true)), []);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') close();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, close]);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    const loadRanks = async () => {
      setLoadingRanks(true);
      setError('');
      try {
        const { data } = await publicApi.get('/product-preview/ranks');
        if (!cancelled) {
          setRanks(Array.isArray(data.ranks) ? data.ranks : []);
        }
      } catch {
        if (!cancelled) {
          setError('Could not load ranks. Please try again.');
          setRanks([]);
        }
      } finally {
        if (!cancelled) setLoadingRanks(false);
      }
    };

    loadRanks();
    const unsubscribe = subscribeToLiveRefresh(
      PRODUCT_PREVIEW_ALL_LIVE_EVENTS,
      loadRanks,
      PRODUCT_PREVIEW_LIVE_DEBOUNCE_MS
    );

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [open]);

  const rankMap = new Map(ranks.map((item) => [item.rank, item]));

  useEffect(() => {
    if (!selectedRank) return;
    const info = ranks.find((item) => item.rank === selectedRank);
    if (info && !info.hasDocument) {
      setSelectedRank('');
    }
  }, [ranks, selectedRank]);

  useEffect(() => {
    setShowPasswordFields(false);
    setPreviewPassword('');
    setError('');
  }, [selectedRank]);

  useEffect(() => {
    if (!secureViewer.open || !activePreview.rank) return undefined;

    getOrCreatePreviewSessionId();

    const ping = () => {
      trackPreviewSession({
        rank: activePreview.rank,
        viewerName: activePreview.viewerName,
        isPublic: activePreview.isPublic,
        accessToken: activePreview.isPublic ? '' : getStoredPreviewAccessToken(),
      }).catch(() => null);
    };

    ping();
    const timer = setInterval(ping, 30000);

    return () => {
      clearInterval(timer);
      endPreviewSession().catch(() => null);
    };
  }, [secureViewer.open, activePreview.rank, activePreview.isPublic, activePreview.viewerName]);

  const handleCloseViewer = () => {
    setSecureViewer({ open: false, blob: null, title: '' });
    setActivePreview({ rank: '', isPublic: false, viewerName: 'Guest' });
  };

  const openPublicPreview = async () => {
    if (!selectedRank) {
      setError('Please select your rank.');
      return;
    }

    const rankInfo = rankMap.get(selectedRank);
    if (!rankInfo?.hasDocument) {
      setError('No product preview is available for this rank yet.');
      return;
    }

    setOpening(true);
    setError('');

    try {
      const { blob } = await fetchPublicProtectedBlob(
        `/product-preview/document/${encodeURIComponent(selectedRank)}/file`,
        {
          errorMessage:
            'Could not open the product preview. Please try another rank or try again later.',
          viewerName: viewerName.trim() || 'Public visitor',
        }
      );
      close();
      setActivePreview({
        rank: selectedRank,
        isPublic: true,
        viewerName: viewerName.trim() || 'Public visitor',
      });
      setSecureViewer({ open: true, blob, title: selectedRank });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          'Could not open the product preview. Please try again.'
      );
    } finally {
      setOpening(false);
    }
  };

  const openRestrictedPreview = async () => {
    if (!selectedRank) {
      setError('Please select your rank.');
      return;
    }

    const scopedRank = getStoredPreviewAllowedRank();
    if (scopedRank && scopedRank !== selectedRank) {
      setError(`Your access code is only valid for the ${scopedRank} preview. Please select that rank.`);
      return;
    }

    if (!previewPassword.trim()) {
      setError('Enter the preview access password shared by DexCentral.');
      return;
    }

    setOpening(true);
    setError('');

    try {
      let accessToken = getStoredPreviewAccessToken();
      try {
        const verified = await verifyPreviewPassword(previewPassword.trim(), {
          rank: selectedRank,
        });
        accessToken = verified.accessToken;
        if (verified?.scoped && verified?.allowedRank && verified.allowedRank !== selectedRank) {
          throw new Error(
            `This access code is only valid for the ${verified.allowedRank} product preview.`
          );
        }
      } catch (verifyError) {
        clearPreviewAccessToken();
        throw verifyError;
      }

      trackPreviewSession({
        rank: selectedRank,
        viewerName: viewerName.trim() || 'Guest',
        accessToken,
      }).catch(() => null);

      const { blob } = await fetchPublicProtectedBlob(
        `/product-preview/document/${encodeURIComponent(selectedRank)}/file`,
        {
          errorMessage:
            'Could not open the product preview. Please try another rank or try again later.',
          accessToken,
          viewerName: viewerName.trim() || 'Guest',
        }
      );
      close();
      setActivePreview({
        rank: selectedRank,
        isPublic: false,
        viewerName: viewerName.trim() || 'Guest',
      });
      setSecureViewer({ open: true, blob, title: selectedRank });
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        'Could not open the product preview. Please try again.';
      if (/expired|reset|incorrect|password/i.test(message)) {
        clearPreviewAccessToken();
      }
      setError(message);
    } finally {
      setOpening(false);
    }
  };

  const handlePrimaryAction = () => {
    if (selectedIsPublic) {
      openPublicPreview();
      return;
    }
    if (selectedIsRestricted && showPasswordFields) {
      openRestrictedPreview();
      return;
    }
    if (selectedIsRestricted) {
      setRequestAccessRank(selectedRank);
      setRequestAccessOpen(true);
    }
  };

  const primaryLabel = selectedIsPublic
    ? opening
      ? 'Opening…'
      : 'Open Preview'
    : showPasswordFields
      ? opening
        ? 'Opening…'
        : 'Open with Password'
      : 'Request Product Access';

  const primaryDisabled =
    !selectedRank ||
    opening ||
    loadingRanks ||
    (selectedIsRestricted && showPasswordFields && !previewPassword.trim());

  if (!open && !secureViewer.open && !requestAccessOpen) return null;

  return (
    <>
    <SecurePdfViewer
      open={secureViewer.open}
      blob={secureViewer.blob}
      title={secureViewer.title}
      onClose={handleCloseViewer}
    />
      <RequestAccessModal
        open={requestAccessOpen}
        requestedRank={requestAccessRank}
        onClose={() => {
          setRequestAccessOpen(false);
          setRequestAccessRank('');
        }}
      />
      {!open ? null : (
        <div className={`product-preview-modal${open ? ' open' : ''}`} role="dialog" aria-modal="true" aria-labelledby="pp-title">
          <button type="button" className="pp-backdrop" aria-label="Close product preview" onClick={close} />
          <div className="pp-panel">
            <div className="pp-header">
              <div>
                <p className="pp-kicker">DexCentral</p>
                <h2 id="pp-title">Product Preview</h2>
                <p className="pp-sub">{PRODUCT_PREVIEW_INTRO}</p>
              </div>
              <button type="button" className="pp-close" aria-label="Close" onClick={close}>
                ×
              </button>
            </div>

            <div className={`pp-body${rankMenuOpen ? ' is-expanded' : ''}`}>
              <div className="pp-access-legend">
                <span className="pp-legend-item pp-legend-public">Public — no password</span>
                <span className="pp-legend-item pp-legend-restricted">Restricted — on request</span>
              </div>

              <label className="pp-label" id="pp-rank-label">
                Your rank
              </label>
              <RankPicker
                selectedRank={selectedRank}
                onSelect={(rank) => {
                  setSelectedRank(rank);
                  setError('');
                }}
                onRestrictedSelect={(rank) => {
                  setRequestAccessRank(rank);
                  setRequestAccessOpen(true);
                }}
                rankMap={rankMap}
                loadingRanks={loadingRanks}
                disabled={opening}
                onOpenChange={setRankMenuOpen}
              />

              {selectedRank && rankMap.get(selectedRank)?.description ? (
                <p className="pp-rank-selected-desc">{rankMap.get(selectedRank).description}</p>
              ) : null}

              {selectedIsPublic ? (
                <>
                  <label className="pp-label" htmlFor="pp-viewer-name">
                    Your name
                  </label>
                  <input
                    id="pp-viewer-name"
                    type="text"
                    value={viewerName}
                    onChange={(event) => setViewerName(event.target.value)}
                    placeholder="Optional — helps us understand who is exploring DexCentral"
                    className="pp-input"
                    disabled={opening}
                  />
                  <p className="pp-hint pp-hint-public">
                    This preview is publicly available — open it directly without a password.
                  </p>
                </>
              ) : null}

              {selectedIsRestricted ? (
                <>
                  <p className="pp-restricted-note">
                    Additional previews are available on request. If DexCentral emailed you an access
                    code, use it on the same preview role you requested.
                  </p>
                  {showPasswordFields ? (
                    <>
                      <label className="pp-label" htmlFor="pp-viewer-name-restricted">
                        Your name
                      </label>
                      <input
                        id="pp-viewer-name-restricted"
                        type="text"
                        value={viewerName}
                        onChange={(event) => setViewerName(event.target.value)}
                        placeholder="Optional"
                        className="pp-input"
                        disabled={opening}
                      />
                      <label className="pp-label" htmlFor="pp-access-password">
                        Access password
                      </label>
                      <input
                        id="pp-access-password"
                        type="text"
                        value={previewPassword}
                        onChange={(event) => setPreviewPassword(event.target.value.toUpperCase())}
                        placeholder="Enter the 8-character preview password"
                        className="pp-input pp-input-code"
                        autoComplete="off"
                        disabled={opening}
                      />
                      <p className="pp-hint">
                        Password resets every 24 hours. Ask your DexCentral contact if you do not have it.
                      </p>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="pp-password-toggle"
                      onClick={() => setShowPasswordFields(true)}
                      disabled={opening}
                    >
                      Already have an access password?
                    </button>
                  )}
                </>
              ) : null}

              {loadingRanks ? <p className="pp-hint">Loading available previews…</p> : null}
              {error ? <p className="pp-error">{error}</p> : null}
            </div>

            <div className="pp-footer">
              <button type="button" className="pp-btn ghost" onClick={close} disabled={opening}>
                Cancel
              </button>
              <button
                type="button"
                className="pp-btn primary"
                onClick={handlePrimaryAction}
                disabled={primaryDisabled}
              >
                {primaryLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
