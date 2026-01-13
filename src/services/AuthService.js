import axios from 'axios';

const API_URL = 'http://localhost:8090/api/auth/';

class AuthService {
  async login(username, password) {
    try {

      const requestData = {
        username: username,
        password: password
      };


      const response = await axios.post(API_URL + 'login', requestData, {
        headers: {
          'Content-Type': 'application/json'
        },
        timeout: 10000
      });


      const { token, username: responseUsername, message } = response.data;

      if (!token) {
        throw new Error('Authentication failed: No token received');
      }

      const userData = {
        accessToken: token,
        token: token,
        username: responseUsername || username,
        isAuthenticated: true,
        message: message
      };

      localStorage.setItem('user', JSON.stringify(userData));

      return userData;

    } catch (error) {



      if (error.response) {

        const serverMessage = error.response.data?.message || error.response.data?.error;
        throw new Error(serverMessage || `Login failed (${error.response.status})`);
      } else if (error.request) {

        throw new Error('Cannot connect to server. Please make sure backend is running on port 8090.');
      } else {

        throw error;
      }
    }
  }

  async register(username, email, password) {
    try {

      const requestData = {
        username: username,
        email: email,
        password: password
      };


      const response = await axios.post(API_URL + 'register', requestData, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      return response.data;

    } catch (error) {
      throw error;
    }
  }

  logout() {
    localStorage.removeItem('user');
  }

  getCurrentUser() {
    try {
      const userStr = localStorage.getItem('user');
      if (!userStr) {
        return null;
      }

      const user = JSON.parse(userStr);

      return user;
    } catch (e) {

      return null;
    }
  }

 getAuthHeader() {
  try {
    const user = this.getCurrentUser();
    const headers = {
      'Content-Type': 'application/json'
    };

    if (user && user.accessToken) {
      headers['Authorization'] = 'Bearer ' + user.accessToken;

    } else {

    }

    return headers;

  } catch (error) {

    return {
      'Content-Type': 'application/json'
    };
  }
}

  isAuthenticated() {
    const user = this.getCurrentUser();
    return !!(user && user.accessToken);
  }
}

export default new AuthService();
