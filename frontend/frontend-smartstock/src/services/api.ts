import axios from 'axios';

const API_URL = 'https://swifttask.tech/universidad/api/productos';

export const predecirDemanda = async (datosProducto: any) => {
    const response = await axios.post(`${API_URL}/predict`, datosProducto);
    return response.data;
};

export const obtenerProductos = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};