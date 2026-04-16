import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api/prompts/'
});

export const getPrompts = async () => {
  const response = await api.get('');
  return response.data;
};

export const getPrompt = async (id) => {
  const response = await api.get(`${id}/`);
  return response.data;
};

export const createPrompt = async (data) => {
  const response = await api.post('', data);
  return response.data;
};
