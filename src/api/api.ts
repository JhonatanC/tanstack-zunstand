import axios from 'axios';

export const baseUrl = axios.create({
  baseURL: 'https://api.ejemplo.com',
  // timeout: 10000, // 10 segundos
  /*headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer tu_token_aqui'
  }*/
});
