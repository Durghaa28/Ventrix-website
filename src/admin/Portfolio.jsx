import { useState } from 'react';
import Modal from '../components/Modal.jsx';
import FormField from '../components/FormField.jsx';
import { getData, addData, updateData, deleteData, createId } from '../utils/storage.js';
import { isValidUrl } from '../utils/validation.js';

const emptyProduct = {
  name: '', tagline: '', category: '', description: '', features: '', tags: '', url: '', visual: 'default',
};

function Portfolio() {
  const [products, setProducts] = useState(() => getData('portfolio'));
  const [editingProduct, setEditingProduct] = useState(null); // null = closed, {} = add, product = edit
  const [formData, setFormData] = useState(emptyProduct);
  const [errors, setErrors] = useState({});

  function openAddForm() {
    setFormData(emptyProduct);
    setErrors({});
    setEditingProduct({});
  }

  function openEditForm(product) {
    // features: one per line, tags: comma separated
    setFormData({
      ...product,
      features: product.features.join('\n'),
      tags: product.tags.join(', '),
    });
    setErrors({});
    setEditingProduct(product);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  }

  function handleSave(event) {
    event.preventDefault();
    const newErrors = {};
    if (formData.name.trim() === '') newErrors.name = 'Product name is required.';
    if (formData.description.trim() === '') newErrors.description = 'Description is required.';
    if (formData.url.trim() !== '' && !isValidUrl(formData.url)) {
      newErrors.url = 'Enter a full URL starting with http:// or https://';
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const productData = {
      name: formData.name.trim(),
      tagline: formData.tagline.trim(),
      category: formData.category.trim() || 'General',
      description: formData.description.trim(),
      features: formData.features.split('\n').map((line) => line.trim()).filter((line) => line !== ''),
      tags: formData.tags.split(',').map((tag) => tag.trim()).filter((tag) => tag !== ''),
      url: formData.url.trim(),
      visual: formData.visual,
    };

    if (editingProduct.id) {
      setProducts(updateData('portfolio', editingProduct.id, productData));
    } else {
      // make a URL-friendly id from the name, e.g. "My Product" -> "my-product"
      let newId = productData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      if (newId === '' || products.some((item) => item.id === newId)) {
        newId = `${newId || 'product'}-${createId()}`;
      }
      const newProduct = { id: newId, badge: '', verified: false, ...productData };
      setProducts(addData('portfolio', newProduct) || products);
    }
    setEditingProduct(null);
  }

  function handleDelete(product) {
    if (window.confirm(`Delete "${product.name}" from the portfolio?`)) {
      setProducts(deleteData('portfolio', product.id));
    }
  }

  return (
    <div>
      <div className="admin-title-row">
        <h1>Portfolio</h1>
        <button className="btn btn-primary btn-sm" onClick={openAddForm}>+ Add product</button>
      </div>

      {products.length === 0 ? (
        <p className="empty-state">No products yet. Click "Add product" to create one.</p>
      ) : (
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Product</th><th>Category</th><th>Website</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td><strong>{product.name}</strong><br /><small>{product.tagline}</small></td>
                  <td>{product.category}</td>
                  <td>{product.url || '-'}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn btn-outline btn-sm" onClick={() => openEditForm(product)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(product)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editingProduct && (
        <Modal title={editingProduct.id ? 'Edit product' : 'Add product'} onClose={() => setEditingProduct(null)}>
          <form onSubmit={handleSave} noValidate className="modal-form">
            <FormField label="Product name" name="name" error={errors.name} required>
              <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} />
            </FormField>
            <FormField label="Tagline" name="tagline">
              <input id="tagline" name="tagline" type="text" value={formData.tagline} onChange={handleChange} />
            </FormField>
            <div className="form-row">
              <FormField label="Category" name="category">
                <input id="category" name="category" type="text" value={formData.category} onChange={handleChange} />
              </FormField>
              <FormField label="Illustration" name="visual">
                <select id="visual" name="visual" value={formData.visual} onChange={handleChange}>
                  <option value="default">Generic</option>
                  <option value="hub">Dashboard</option>
                  <option value="cars">Car</option>
                  <option value="hire">Hiring</option>
                  <option value="whatsapp">Chat</option>
                </select>
              </FormField>
            </div>
            <FormField label="Description" name="description" error={errors.description} required>
              <textarea id="description" name="description" rows="3" value={formData.description} onChange={handleChange}></textarea>
            </FormField>
            <FormField label="Features (one per line)" name="features">
              <textarea id="features" name="features" rows="4" value={formData.features} onChange={handleChange}></textarea>
            </FormField>
            <FormField label="Tags (comma separated)" name="tags">
              <input id="tags" name="tags" type="text" value={formData.tags} onChange={handleChange} />
            </FormField>
            <FormField label="Website URL (optional)" name="url" error={errors.url}>
              <input id="url" name="url" type="text" placeholder="https://" value={formData.url} onChange={handleChange} />
            </FormField>
            <div className="modal-actions">
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditingProduct(null)}>Cancel</button>
              <button type="submit" className="btn btn-primary btn-sm">Save product</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

export default Portfolio;
