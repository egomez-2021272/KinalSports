import axios from 'axios';
import { useAuthStore } from '../../features/auth/store/authStore.js'

//crear instancias de axios para cada servicio
//timeout tiempo de espera para la respuesta del servidor
const axiosAuth = axios.create({
    baseURL: import.meta.env.VITE_AUTH_URL,
    timeout: 5000,
    headers:{
        'Content-Type': 'application/json'
    }
});

const axiosAdmin = axios.create({
    baseURL: import.meta.env.VITE_ADMIN_URL,
    timeout: 5000,
    headers:{
        'Content-Type': 'application/json'
    }
});

//adjuntarlo en la peticion por medio de axios
// interceptar el request, obtenerlo en el store y asignarlo en el store y authorization
axiosAdmin.interceptors.request.use((config) =>{
    config._axiosClient = "admin";
    const token = useAuthStore.getState().token;
    if(token){// si tiene una carga valida
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

//exportar las instancias para usarlas en los servicios
export { axiosAuth, axiosAdmin};