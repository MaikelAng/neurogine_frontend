import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiBox, FiGrid, FiEdit } from 'react-icons/fi';
import ProductService from '../services/ProductService';
import CategoryService from '../services/CategoryService';

function Dashboard() {
  const [productCount, setProductCount] = useState(0);
  const [categoryCount, setCategoryCount] = useState(0);
  const [recentProducts, setRecentProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        ProductService.getAllProducts(),
        CategoryService.getAllCategories()
      ]);

      setProductCount(productsRes.data.length);
      setCategoryCount(categoriesRes.data.length);

      const sortedProducts = [...productsRes.data].slice(-5).reverse();
      setRecentProducts(sortedProducts);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const getCategoryName = (product) => {
    if (product.category) {
      return product.category.categoryName ||
             product.category.name ||
             'Uncategorized';
    }
    return 'Uncategorized';
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Dashboard
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

        {/* Products */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl shadow-sm p-6 hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-700">Total Products</p>
              <p className="text-4xl font-bold text-blue-900 mt-2">
                {productCount}
              </p>
            </div>
            <div className="p-4 bg-blue-100 rounded-full text-blue-700">
              <FiBox size={28} />
            </div>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center mt-4 text-sm font-medium text-blue-700 hover:text-blue-800"
          >
            View all products →
          </Link>
        </div>


        {/* Categories */}
        <div className="bg-green-50 border border-green-200 rounded-xl shadow-sm p-6 hover:shadow-md transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-700">Total Categories</p>
              <p className="text-4xl font-bold text-green-900 mt-2">
                {categoryCount}
              </p>
            </div>
            <div className="p-4 bg-green-100 rounded-full text-green-700">
              <FiGrid size={28} />
            </div>
          </div>

          <Link
            to="/categories"
            className="inline-flex items-center mt-4 text-sm font-medium text-green-700 hover:text-green-800"
          >
            View all categories →
          </Link>
        </div>
      </div>

      {/* Recent Products */}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Recent Products
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                  Image
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {recentProducts.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-6 text-center text-gray-500">
                    No products found
                  </td>
                </tr>
              ) : (
                recentProducts.map(product => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      RM {product.price}
                    </td>
                    <td className="px-6 py-4 text-gray-500 max-w-xs truncate">
                      {product.description}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-3 py-1 rounded-full text-xs font-medium
                                       bg-blue-50 text-blue-700 border border-blue-200">
                        {getCategoryName(product)}
                      </span>
                    </td>
                   <td className="px-6 py-4">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-14 h-14 object-cover rounded-lg border cursor-pointer hover:scale-105 transition"
                        onClick={() => setPreviewImage(product.image_url)}
                        onError={(e) => {
                          e.target.src = "/no-image.png";
                        }}
                      />
                    ) : (
                      <span className="text-gray-400 text-sm">No Image</span>
                    )}
                  </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {previewImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="bg-white p-4 rounded-xl max-w-3xl max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={previewImage}
              alt="Preview"
              className="max-h-[80vh] object-contain rounded-lg"
            />
            <div className="text-center mt-3">
              <button
                className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-blue-900"
                onClick={() => setPreviewImage(null)}
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
