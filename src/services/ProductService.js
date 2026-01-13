import axios from 'axios';
import AuthService from './AuthService';

const API_URL = "http://localhost:8090/api/products";

class ProductService {

  getAllProducts() {
    return axios.get(API_URL, {
      headers: AuthService.getAuthHeader()
    });
  }

  getProductById(id) {
    return axios.get(`${API_URL}/${id}`, {
      headers: AuthService.getAuthHeader()
    });
  }

  createProduct(product) {
    return axios.post(API_URL, product, {
      headers: AuthService.getAuthHeader()
    });
  }

  updateProduct(id, product) {
    return axios.put(`${API_URL}/${id}`, product, {
      headers: AuthService.getAuthHeader()
    });
  }

  deleteProduct(id) {
    return axios.delete(`${API_URL}/${id}`, {
      headers: AuthService.getAuthHeader()
    });
  }

  getProductsByCategory(categoryId) {
    return axios.get(`${API_URL}/category/${categoryId}`, {
      headers: AuthService.getAuthHeader()
    });
  }

  uploadImage(formData) {
    return axios.post(
      `${API_URL}/upload-image`,
      formData,
      {
        headers: {
          ...AuthService.getAuthHeader(),
          'Content-Type': 'multipart/form-data',
        },
      }
    );
  }
}

export default new ProductService();
