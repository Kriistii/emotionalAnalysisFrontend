import mem from "mem";

import { axiosPublic } from "./axiosPublic";
import logout from "./logout";

const refreshTokenFn = async () => {
  const r_token = localStorage.getItem("refresh_token");

  try {
    const response = await axiosPublic.post("/token/refresh/", {
      refresh: r_token
    });

    const { access } = response.data;

    if (!access) {
      logout()
    }

    localStorage.setItem("access_token", access );

    return access;
  } catch (error) {
    logout()
  }
};

const maxAge = 10000;

export const memoizedRefreshToken = mem(refreshTokenFn, {
  maxAge,
});