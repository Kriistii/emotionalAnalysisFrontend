import axios from "axios";

export const axiosPublic = axios.create({
  baseURL: process.env.VUE_APP_URL + "/api",
});