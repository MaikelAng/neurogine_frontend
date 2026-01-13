import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductService from '../services/ProductService';
import CategoryService from '../services/CategoryService';

function ProductForm() {
  const [product, setProduct] = useState({
    name: '',
    price: '',
    description: '',
    categoryId: '',
    stock: 0,
    image_url: ''
  });

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();

    if (id) {
      fetchProduct();
    }
  }, [id]);

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const fetchCategories = async () => {
    try {
      const response = await CategoryService.getAllCategories();
      setCategories(response.data);
    } catch (error) {
    }
  };

  const fetchProduct = async () => {
    try {
      const response = await ProductService.getProductById(id);
      const productData = response.data;

      setProduct({
        name: productData.name || '',
        price: productData.price || '',
        description: productData.description || '',
        categoryId: productData.category ? productData.category.id : '',
        stock: productData.stock || 0,
        image_url: productData.image_url || ''
      });
    } catch (error) {
      setError('Failed to load product');
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setProduct({
      ...product,
      [name]: name === 'price' || name === 'stock' ? parseFloat(value) || 0 : value,
    });
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError('Invalid file type. Please upload JPG, PNG, or GIF images.');
      event.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('File size too large. Maximum size is 5MB.');
      event.target.value = '';
      return;
    }

    setImage(file);
    setError('');

    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
  };

  const handleImageUpload = async (file) => {
    if (!file) return null;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await ProductService.uploadImage(formData);
      return response.data;
    } catch (error) {
      throw new Error('Failed to upload image. Please try again.');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      let imageUrl = product.image_url;

      if (image) {
        imageUrl = await handleImageUpload(image);
      }

      const productDataForBackend = {
        name: product.name,
        description: product.description,
        price: parseFloat(product.price) || 0,
        stock: parseInt(product.stock) || 0,
        image_url: imageUrl,
        category: product.categoryId ? {
          id: parseInt(product.categoryId)
        } : null
      };

      if (id) {
        await ProductService.updateProduct(id, productDataForBackend);
        alert('Product updated successfully!');
      } else {
        await ProductService.createProduct(productDataForBackend);
        alert('Product created successfully!');
      }
      navigate('/products');
    } catch (error) {
      setError(error.response?.data?.message || error.message || 'Failed to save product. Please check console for details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        {id ? 'Edit Product' : 'Add New Product'}
      </h1>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name *
            </label>
            <input
              type="text"
              name="name"
              value={product.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter product name"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price (RM) *
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-500 text-sm font-medium">
                RM
              </span>
              <input
                type="number"
                name="price"
                value={product.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                required
                className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select
              name="categoryId"
              value={product.categoryId}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a category</option>
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.categoryName || category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Stock */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stock
            </label>
            <input
              type="number"
              name="stock"
              value={product.stock}
              onChange={handleChange}
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter stock quantity"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description *
          </label>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            required
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter product description"
          />
        </div>

        {/* Product Image */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Product Image
          </label>

          {/* Preview section */}
          <div className="mb-4">
            {(imagePreview || product.image_url) && (
              <div>
                <p className="text-sm text-gray-600 mb-2">Preview:</p>
                <div className="flex items-center space-x-4">
                  <img
                    src={imagePreview || product.image_url}
                    alt="Product preview"
                    className="h-32 w-32 object-cover rounded-lg border shadow-sm"
                  />
                  <div className="text-sm text-gray-500">
                    {image ? (
                      <>
                        <p>New image selected: {image.name}</p>
                        <p>Size: {(image.size / 1024).toFixed(2)} KB</p>
                      </>
                    ) : product.image_url && (
                      <p>Current image</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* File input */}
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg
                      focus:outline-none focus:ring-2 focus:ring-blue-500
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-full file:border-0
                      file:text-sm file:font-semibold
                      file:bg-blue-50 file:text-blue-700
                      hover:file:bg-blue-100"
          />

          <div className="mt-2 text-xs text-gray-500">
            <p>Supported formats: JPG, PNG, GIF, WebP</p>
            <p>Maximum file size: 5MB</p>
            {!id && !product.image_url && !image && (
              <p className="text-amber-600">* Uploading an image is recommended</p>
            )}
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex space-x-4 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Saving...</span>
              </>
            ) : (
              <span>{id ? 'Update Product' : 'Create Product'}</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate('/products')}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg transition-colors"
          >
            Cancel
          </button>

          {image && (
            <button
              type="button"
              onClick={() => {
                setImage(null);
                setImagePreview('');
                const fileInput = document.querySelector('input[type="file"]');
                if (fileInput) fileInput.value = '';
              }}
              className="bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg transition-colors text-sm"
            >
              Remove New Image
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default ProductForm;
