import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ProductVisual from '../components/ProductVisual.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Icon from '../components/Icon.jsx';
import { getData } from '../utils/storage.js';
import { setPageMeta } from '../utils/seo.js';
import { getWhatsAppLink } from '../config.js';
import '../styles/products.css';

function ProductDetails() {
  const { productId } = useParams(); 
  const [products] = useState(() => getData('portfolio'));
  const product = products.find((item) => item.id === productId);

  useEffect(() => {
    if (product) {
      setPageMeta(`${product.name} | Ventrix Technologies`, product.tagline + '. ' + product.description.slice(0, 120));
    } else {
      setPageMeta('Product not found | Ventrix Technologies', 'The requested product could not be found.');
    }
  }, [product]);

  if (!product) {
    return (
      <section className="section not-found">
        <div className="container">
          <h1>Product not found</h1>
          <p>This product does not exist or was removed.</p>
          <Link to="/products" className="btn btn-primary">Back to products</Link>
        </div>
      </section>
    );
  }

  const otherProducts = products.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <Link to="/products" className="back-link">&larr; All products</Link>
          <h1>{product.name}</h1>
          <p>{product.tagline}</p>
        </div>
      </section>

      <section className="section">
        <div className="container detail-grid">
          <div className="detail-visual">
            <ProductVisual type={product.visual} name={product.name} />
          </div>

          <div>
            <div className="tag-list">
              {product.badge && <span className="badge">{product.badge}</span>}
              <span className="tag">{product.category}</span>
              {product.tags.filter((tag) => tag !== product.badge).map((tag) => (
                <span className="tag" key={tag}>{tag}</span>
              ))}
            </div>

            <h2 className="detail-subtitle">Overview</h2>
            <p className="detail-text">{product.description}</p>
            {!product.verified && (
              <p className="sample-note">
                Details pending approval: this product's official description, features and screenshots will be added once Ventrix confirms them.
              </p>
            )}

            {product.features.length > 0 ? (
              <>
                <h2 className="detail-subtitle">Key features</h2>
                <ul className="feature-list">
                  {product.features.map((feature) => (
                    <li key={feature}><Icon name="check" size={18} /> {feature}</li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="detail-text">Feature list pending approval.</p>
            )}

            <div className="detail-actions">
              <Link to="/contact" className="btn btn-primary">Enquire about {product.name}</Link>
              <a
                href={getWhatsAppLink(`Hi Ventrix Technologies, I'd like to know more about ${product.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Ask on WhatsApp
              </a>
              {product.url && (
                <a href={product.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  Visit Website
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {otherProducts.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <h2 className="detail-subtitle">More from Ventrix</h2>
            <div className="card-grid card-grid-3 product-grid">
              {otherProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default ProductDetails;
