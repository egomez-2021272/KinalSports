//busca el directorio, se dirige al index y reconoce todo lo exportado
//para apuntar al directorio y no a cada archivo, se exporta todo lo necesario en el index
export { axiosAuth, axiosAdmin, handleRefreshToken } from './api.js';
export * from './api.js';
export * from './auth.js';
export * from './admin.js';
