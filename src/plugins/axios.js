import axios from "axios";
import Cookies from "js-cookie";
import { getToast } from "./toast";
import { useLoadingStore } from "@/stores/loading";
import eventBus from "@/stores/mitt";


const api = axios.create({
  baseURL: "http://localhost:8000/api/",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: true,
});

// contador de requisições simultâneas
let requestsCount = 0;

const startLoading = () => {
  eventBus.emit('start-loader');
};

const stopLoading = () => {
  eventBus.emit('finish-loader');
};

// Interceptor de request
api.interceptors.request.use((config) => {
  const token = Cookies.get("XSRF-TOKEN");
  if (token) {
    config.headers["X-XSRF-TOKEN"] = token;
  }

  startLoading();
  return config;
});

// Interceptor de response
api.interceptors.response.use(
  (response) => {
    stopLoading();

    const toast = getToast();
    if (response.data?.message) {
      toast.success(response.data.message);
    }

    return response;
  },
  (error) => {
    stopLoading();

    const toast = getToast();
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;
      console.log(status);

      if ((status < 200 || status > 299 ) && data.errors) {
        Object.values(data.errors).forEach((msgs) => {
          msgs.forEach((msg) => toast.error(msg));
        });
      } else if (status === 200 && data.message) {
        toast.success(data.message);
      } else {
        toast.error("Erro inesperado. Tente novamente.");
      }
    } else {
      toast.error("Erro interno. Contate o suporte.");
    }

    return Promise.reject(error);
  }
);

// export const initCsrf = async () => {
//   await api.get("http://localhost:8000/sanctum/csrf-cookie");
// };

export default api;
