import api from '../api';

class AuthService {
  async login(email, password) {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('name', response.data.name);
      localStorage.setItem('email', response.data.email);
    }
    return response.data;
  }

  async register(name, email, password, gender, dateOfBirth, age, phoneNumber) {
    const response = await api.post('/auth/register', { 
      name, email, password, gender, dateOfBirth, age, phoneNumber 
    });
    return response.data;
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('name');
    localStorage.removeItem('email');
  }

  getCurrentUser() {
    return {
      token: localStorage.getItem('token'),
      name: localStorage.getItem('name'),
      email: localStorage.getItem('email'),
    };
  }

  isAuthenticated() {
    return !!localStorage.getItem('token');
  }
}

export default new AuthService();
