import { Link } from 'react-router-dom';
import ProductVisual from './ProductVisual.jsx';
import '../styles/products.css';

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-card-image">
        <ProductVisual type={product.visual} name={product.name} />
        {product.badge && <span className="badge badge-floating">{product.badge}</span>}
      </div>
      <div className="product-card-body">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="product-tagline">{product.tagline}</p>

        {product.features.length > 0 && (
          <ul className="product-features">
            {product.features.slice(0, 3).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}

        <div className="tag-list">
          {product.tags.map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </div>

        <div className="product-card-actions">
          <Link to={`/products/${product.id}`} className="btn btn-outline btn-sm">
            View Details
          </Link>
          {product.url && (
            <a href={product.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
              Visit Website
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
