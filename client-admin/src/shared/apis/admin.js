import axios from 'axios';
import { axiosAdmin } from './api';

//funcion que va a traer la informacion
export const getFields = async () => {
  return await axiosAdmin.get('/fields');
};

export const createField = async (data) => {
  return await axiosAdmin.post('/fields', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const updateField = async (id, data) => {
  return await axiosAdmin.put(`/fields/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const deleteField = async (id) => {
  return await axiosAdmin.put(`/fields/${id}/deactivate`);
};
