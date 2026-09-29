import React from 'react';
import ProductPreviewAccessPanel from '../../components/productPreview/ProductPreviewAccessPanel';

const ProductPreviewAccessScreen = () => (
  <div className="pp-access-screen">
    <div className="cert-action-notice" data-state="info">
      <i className="fa-solid fa-eye" aria-hidden="true" />
      <span>
        View the current landing-page preview password and who is viewing PDFs live — updates sync automatically.
      </span>
    </div>
    <ProductPreviewAccessPanel mode="officer" embedded />
  </div>
);

export default ProductPreviewAccessScreen;
