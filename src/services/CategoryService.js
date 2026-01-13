import axios from 'axios';
import AuthService from './AuthService';

const API_URL = 'http://localhost:8090/api/categories/';

const jsonHeaders = () => ({
  ...AuthService.getAuthHeader(),
  'Content-Type': 'application/json'
});

class CategoryService {

  getAllCategories() {
    return axios.get(API_URL, { headers: jsonHeaders() })
      .then(response => ({
        ...response,
        data: (response.data || []).map(cat => ({
          id: cat.id,
          name: cat.categoryName || '',
          description: cat.description || ''
        }))
      }));
  }

  getCategoryById(id) {
    return axios.get(API_URL + id, { headers: jsonHeaders() })
      .then(response => ({
        ...response,
        data: {
          id: response.data.id,
          name: response.data.categoryName || '',
          description: response.data.description || ''
        }
      }));
  }

  createCategory(category) {
    const backendData = {
      categoryName: category.name,
      description: category.description
    };

    return axios.post(API_URL, backendData, {
      headers: jsonHeaders()
    });
  }

  updateCategory(id, category) {
    const backendData = {
      categoryName: category.name,
      description: category.description
    };

    return axios.put(API_URL + id, backendData, {
      headers: jsonHeaders()
    });
  }

  deleteCategory(id) {
    return axios.delete(API_URL + id, {
      headers: jsonHeaders()
    });
  }
}

export default new CategoryService();
