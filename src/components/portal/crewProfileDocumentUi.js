import React from 'react';
import FilePdfIcon from './FilePdfIcon';

export const CREW_PROFILE_DOC_LABELS = {
  cv: 'CV',
  passport: 'Passport',
  seamanBook: 'Seaman Book',
  stcw: 'STCW',
  coc: 'CoC',
  visa: 'Visa',
  photo: 'Photo',
  cdc: 'CDC',
  contract: 'Contract',
  aramcoApproveLetter: 'Aramco Approve Letter',
  lastAppraisals: 'Last Appraisals',
  additionalVisas: 'Additional Visas',
  adnocApproveLetter: 'ADNOC Approve Letter',
  marlinsScoreCard: 'Marlins Score Card',
  nebosh: 'NEBOSH',
  poshSafety: 'POSH Safety',
};

export function crewDocumentTypeLabel(key) {
  if (CREW_PROFILE_DOC_LABELS[key]) return CREW_PROFILE_DOC_LABELS[key];
  return String(key || '')
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

export function crewDocumentFileLabel(meta = {}) {
  const name = String(meta.fileName || meta.name || '').trim();
  if (!name || name.length <= 2) return '—';
  if (/^pending$/i.test(name)) return '—';
  return name;
}

export function crewDocumentHasFile(meta = {}) {
  if (meta.url || meta.fileUrl || meta.s3Key) return true;
  if (Number(meta.fileSize || meta.size) > 0) return true;
  const status = String(meta.status || '').trim().toLowerCase();
  if (status === 'available') return true;
  if (status === 'pending') return false;
  const name = String(meta.fileName || meta.name || '').trim();
  if (name.length > 2 && !/^pending$/i.test(name) && /\.(pdf|jpe?g|png)$/i.test(name)) {
    return true;
  }
  return false;
}

function CrewProfileIconActionButton({
  onClick,
  disabled,
  title,
  className = '',
  children,
}) {
  return (
    <button
      type="button"
      className={`co-profile-icon-btn ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
    >
      {children}
    </button>
  );
}

/** Icon-only PDF open (Certificates / Documents). */
export function CrewProfilePdfIconButton({
  onClick,
  disabled,
  title = 'View PDF',
  className = '',
}) {
  return (
    <CrewProfileIconActionButton
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`co-profile-icon-btn--pdf ${className}`.trim()}
    >
      <FilePdfIcon size={22} color="#dc2626" />
    </CrewProfileIconActionButton>
  );
}

/** Icon-only view (Certificates). */
export function CrewProfileViewIconButton({
  onClick,
  disabled,
  title = 'View',
}) {
  return (
    <CrewProfileIconActionButton
      onClick={onClick}
      disabled={disabled}
      title={title}
      className="co-profile-icon-btn--view"
    >
      <i className="fa-solid fa-eye" aria-hidden="true" />
    </CrewProfileIconActionButton>
  );
}

/** Icon-only edit (Certificates). */
export function CrewProfileEditIconButton({
  onClick,
  disabled,
  title = 'Edit',
}) {
  return (
    <CrewProfileIconActionButton
      onClick={onClick}
      disabled={disabled}
      title={title}
      className="co-profile-icon-btn--edit"
    >
      <i className="fa-solid fa-pen-to-square" aria-hidden="true" />
    </CrewProfileIconActionButton>
  );
}

/** Icon-only delete (Certificates). */
export function CrewProfileDeleteIconButton({
  onClick,
  disabled,
  title = 'Delete',
}) {
  return (
    <CrewProfileIconActionButton
      onClick={onClick}
      disabled={disabled}
      title={title}
      className="co-profile-icon-btn--delete"
    >
      <i className="fa-solid fa-trash-can" aria-hidden="true" />
    </CrewProfileIconActionButton>
  );
}

/** @deprecated Use CrewProfileViewIconButton for certificate rows. */
export function CrewProfileViewTextButton(props) {
  return <CrewProfileViewIconButton {...props} />;
}
