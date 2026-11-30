import { useRequestStore } from '../shared/services/requestService';

export default function RequestViewButton({ id, showIcon = true }) {
  return (
    <button type="button" className="btn btn--sm" aria-label={`View ${id.startsWith('NCRR-') ? 'NCR request' : 'bulletin'} ${id}`}
      onClick={() => useRequestStore.getState().showRequest(id)}>
      {showIcon && <i className="fa-solid fa-folder-open" aria-hidden="true"></i>} View
    </button>
  );
}
