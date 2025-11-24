import React, { useState } from 'react';

const sampleOffers = [
  {
    id: 1,
    title: '50% Off on Electronics',
    desc: 'Selected items until Dec 31, 2025',
    discountPercent: 50,
    validUntil: '2025-12-31T23:59:59Z',
    image:
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80',
    code: 'HALFOFF',
    products: ['Laptop', 'Headphones', 'Smart Watch', 'Tablet'],
  },
  {
    id: 2,
    title: 'Buy 1 Get 1 Free',
    desc: 'Limited time offer on footwear',
    discountPercent: 50,
    validUntil: '2026-01-15T23:59:59Z',
    image:
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80',
    code: 'B1G1SHOES',
    products: ['Running Shoes', 'Sneakers', 'Boots', 'Sandals'],
  },
];

export default function Offers() {
  const [offers] = useState(sampleOffers);
  const [copiedCode, setCopiedCode] = useState(null);
  const [snackMessage, setSnackMessage] = useState('');
  const [selectedOffer, setSelectedOffer] = useState(null);

  const isExpired = (offer) => new Date(offer.validUntil) < new Date();

  const handleCopyCode = async (code, e) => {
    e.stopPropagation();

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setSnackMessage(`Code "${code}" copied to clipboard!`);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = code;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);

        textarea.select();
        textarea.setSelectionRange(0, 99999);
        document.execCommand('copy');
        document.body.removeChild(textarea);

        setCopiedCode(code);
        setSnackMessage(`Code "${code}" copied to clipboard!`);
      }

      setTimeout(() => {
        setCopiedCode(null);
        setSnackMessage('');
      }, 2500);
    } catch (err) {
      setSnackMessage(`Code: ${code} (Please copy manually)`);
      setTimeout(() => setSnackMessage(''), 3000);
    }
  };

  const handleViewProducts = (offer, e) => {
    e.stopPropagation();
    setSelectedOffer(offer);
    setSnackMessage(`Viewing products for "${offer.title}"`);
    setTimeout(() => setSnackMessage(''), 2000);
  };

  const handleCloseDetails = () => {
    setSelectedOffer(null);
  };

  if (selectedOffer) {
    const expired = isExpired(selectedOffer);
    const validDate = new Date(selectedOffer.validUntil).toLocaleDateString(
      'en-US',
      { month: 'short', day: 'numeric', year: 'numeric' }
    );

    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(to bottom right, #fff7ed, #fef3c7)',
          padding: '24px',
          paddingTop: '100px',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <button
            onClick={handleCloseDetails}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              marginBottom: '24px',
              backgroundColor: '#f59e0b',
              border: 'none',
              borderRadius: '8px',
              color: 'white',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#d97706';
              e.currentTarget.style.transform = 'translateX(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#f59e0b';
              e.currentTarget.style.transform = 'translateX(0)';
            }}
          >
            <span style={{ fontSize: '1.25rem' }}>←</span>
            Back to All Offers
          </button>

          <div
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '300px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <img
                src={selectedOffer.image}
                alt={selectedOffer.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{ position: 'absolute', top: '20px', right: '20px' }}>
                <span
                  className={`offer-badge ${expired ? 'expired' : ''}`}
                  style={{
                    padding: '8px 16px',
                    fontSize: '1.125rem',
                  }}
                >
                  {selectedOffer.discountPercent}% OFF
                </span>
              </div>
            </div>

            <div style={{ padding: '32px' }}>
              <h1
                style={{
                  fontSize: '2rem',
                  fontWeight: 'bold',
                  color: '#b45309',
                  marginBottom: '12px',
                }}
              >
                {selectedOffer.title}
              </h1>

              <p
                style={{
                  color: '#4b5563',
                  fontSize: '1rem',
                  marginBottom: '24px',
                }}
              >
                {selectedOffer.desc}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '24px',
                  padding: '16px',
                  backgroundColor: '#f9fafb',
                  borderRadius: '8px',
                  border: '2px dashed #d1d5db',
                }}
              >
                <span style={{ fontSize: '24px' }}>🏷️</span>
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      fontSize: '0.75rem',
                      color: '#6b7280',
                      marginBottom: '4px',
                    }}
                  >
                    USE CODE
                  </p>
                  <code
                    style={{
                      fontSize: '1.25rem',
                      fontFamily: 'monospace',
                      fontWeight: '600',
                      color: '#1f2937',
                    }}
                  >
                    {selectedOffer.code}
                  </code>
                </div>
                <button
                  onClick={(e) => handleCopyCode(selectedOffer.code, e)}
                  disabled={expired}
                  className="offer-btn offer-btn-primary"
                  style={{
                    padding: '12px 24px',
                    backgroundColor: expired
                      ? '#e5e7eb'
                      : copiedCode === selectedOffer.code
                      ? '#10b981'
                      : '#f59e0b',
                    color: expired ? '#9ca3af' : 'white',
                  }}
                >
                  {copiedCode === selectedOffer.code ? '✓ Copied!' : '📋 Copy'}
                </button>
              </div>

              <p
                style={{
                  fontSize: '0.875rem',
                  color: expired ? '#ef4444' : '#10b981',
                  marginBottom: '32px',
                  fontWeight: '500',
                }}
              >
                {expired ? '❌ Offer Expired' : `✓ Valid until ${validDate}`}
              </p>

              <h2
                style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#1f2937',
                  marginBottom: '16px',
                }}
              >
                Applicable Products
              </h2>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                  gap: '16px',
                }}
              >
                {selectedOffer.products.map((product, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '16px',
                      backgroundColor: '#fff7ed',
                      borderRadius: '8px',
                      border: '2px solid #fde68a',
                      textAlign: 'center',
                      fontWeight: '500',
                      color: '#92400e',
                    }}
                  >
                    🛍️ {product}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {snackMessage && <div className="snackbar">{snackMessage}</div>}
      </div>
    );
  }

  // Main Offers List
  return (
    <div className="offers-page" style={{ paddingTop: '100px' }}>
      <div className="offers-container">
        <h1 className="offers-title">Offers & Promotions</h1>

        <div className="offers-grid">
          {offers.length === 0 ? (
            <div
              style={{
                gridColumn: '1 / -1',
                textAlign: 'center',
                padding: '48px 0',
              }}
            >
              <p style={{ color: '#6b7280' }}>
                No current offers. Check back later.
              </p>
            </div>
          ) : (
            offers.map((offer) => {
              const expired = isExpired(offer);
              const validDate = new Date(offer.validUntil).toLocaleDateString(
                'en-US',
                { month: 'short', day: 'numeric', year: 'numeric' }
              );
              const isCopied = copiedCode === offer.code;

              return (
                <div key={offer.id} className="offer-card">
                  <div className="offer-image-container">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="offer-image"
                      onError={(e) => {
                        e.target.src =
                          'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80';
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                      }}
                    >
                      <span
                        className={`offer-badge ${expired ? 'expired' : ''}`}
                      >
                        {offer.discountPercent}% OFF
                      </span>
                    </div>
                  </div>

                  <div className="offer-content">
                    <h3 className="offer-title">{offer.title}</h3>
                    <p className="offer-desc">{offer.desc}</p>

                    <div className="offer-code-box">
                      <span style={{ fontSize: '16px' }}>🏷️</span>
                      <code className="offer-code">{offer.code}</code>
                    </div>

                    <div className="offer-buttons">
                      <button
                        onClick={(e) => handleCopyCode(offer.code, e)}
                        disabled={expired}
                        className={`offer-btn offer-btn-primary ${
                          isCopied ? 'copied' : ''
                        }`}
                        style={{
                          backgroundColor: expired
                            ? '#e5e7eb'
                            : isCopied
                            ? '#10b981'
                            : '#f59e0b',
                          color: expired ? '#9ca3af' : 'white',
                        }}
                      >
                        <span>{isCopied ? '✓' : '📋'}</span>
                        {isCopied ? 'Copied!' : 'Copy Code'}
                      </button>

                      <button
                        onClick={(e) => handleViewProducts(offer, e)}
                        className="offer-btn offer-btn-secondary"
                      >
                        <span>🛍️</span>
                        View Products
                      </button>
                    </div>

                    <p className={`offer-validity ${expired ? 'expired' : ''}`}>
                      {expired ? '❌ Expired' : `✓ Valid until ${validDate}`}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {snackMessage && <div className="snackbar">{snackMessage}</div>}
    </div>
  );
}
