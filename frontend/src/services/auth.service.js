import apiClient from './api';


export const authService = {
  async login(credentials) {


    // Crear un objeto con los datos de login, incluyendo la contraseña encriptada
    const loginData = {
      username: credentials.username,
      password: credentials.password,
    };

    return apiClient.post('/auth/login', loginData);
  },
};