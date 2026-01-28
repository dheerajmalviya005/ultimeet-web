import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://appconnect.ultimeet.io/api", 
  headers: { "Content-Type": "application/json" },
});

axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => {
    const msg =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong";
    return Promise.reject(new Error(msg));
  }
);

export default axiosInstance;
