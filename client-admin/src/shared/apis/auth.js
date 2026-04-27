import { axiosAuth } from './api.js';

//funcion para iniciar sesion, la consume
//se obtiene la respuesta, hace la peticion
export const login = async (data) => {
  return await axiosAuth.post('/auth/login', data);
};

export const getAllUsers = async () => {
  const { data } = await axiosAuth.get('/auth/users');
  return { users: data };
};

export const register = async (data) => {
  return await axiosAuth.post('/auth/register', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }); //expone la api de .net, lo ultimo /
};

//peticion para verificar email - se manda token  porque data acepta datos generales, aqui se desestructura
export const verifyEmail = async (token) => {
  return await axiosAuth.post('/auth/verify-email', {token});
};