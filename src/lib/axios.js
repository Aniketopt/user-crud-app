import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

api.interceptors.request.use((config) => {
  console.log(config.method.toUpperCase(), config.url);
  return config;
});

api.interceptors.response.use(
  (response) => {
    console.log( response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error("API error", error.message);
    return Promise.reject(error);
  }
);

export default api;
