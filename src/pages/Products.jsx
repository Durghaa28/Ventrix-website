import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import ProductCard from '../components/ProductCard.jsx';
import CtaBanner from '../components/CtaBanner.jsx';
import { getData } from '../utils/storage.js';
import { setPageMeta } from '../utils/seo.js';
import '../styles/products.css';

function Products() {
  const [products] = useState(() => getData('portfolio'));

  useEffect(() => {
    setPageMeta(
      'Products & Portfolio | Ventrix Technologies',
      'Explore MyServiceHub, VentrixCarros, VentrixHire AI and Ventrix WhatsApp AI from Ventrix Technologies.'
    );
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Products & Portfolio"
        title="Our products"
        subtitle="Explore the platforms and products built by Ventrix Technologies."
      />

      <section className="section">
        <div className="container">
          {products.length === 0 ? (
            <p className="empty-state">No products to show yet.</p>
          ) : (
            <div className="card-grid card-grid-2 product-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        title="Interested in a product?"
        text="Send us an enquiry and we will share more details."
        buttonLabel="Enquire Now"
        buttonLink="/contact"
      />
    </>
  );
}

export default Products;
