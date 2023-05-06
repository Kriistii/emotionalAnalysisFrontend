import axios from "axios";


import { memoizedRefreshToken } from "./refreshToken";

axios.defaults.baseURL = process.env.VUE_APP_URL +  "/api";

axios.interceptors.request.use(
  async (config) => {
    const access_token = localStorage.getItem("access_token");

    if (access_token) {
      config.headers = {
        ...config.headers,
        authorization: `Bearer ${access_token}`,
      };
    }

    return config;
  },
  (error) => Promise.reject(error)
);

axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error?.config;

    if (error?.response?.status === 401 && !config?.sent) {
      config.sent = true;

      const access_token = await memoizedRefreshToken();

      if (access_token) {
        config.headers = {
          ...config.headers,
          authorization: `Bearer ${access_token}`,
        };
      }

      return axios(config);
    }
    return Promise.reject(error);
  }
);

export const axiosPrivate = axios;