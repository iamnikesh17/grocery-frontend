import toast from "react-hot-toast";
import axiosInstance from "./axios";

export const fetchBestSellers = async () => {
  try {
    const response = await axiosInstance.get("/products/best-seller");
    return response.data;
  } catch (error) {
    return error;
  }
};

export const fetchAllProducts = async () => {
  try {
    const response = await axiosInstance.get("/products");
    return response.data;
  } catch (error) {
    return error;
  }
};

export const getProductDetail = async (id: string) => {
  try {
    const response = await axiosInstance.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    return error;
  }
};

export const createProduct = async (data: FormData) => {
  try {
    const response = await axiosInstance.post("/products/add", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    return error;
  }
};
