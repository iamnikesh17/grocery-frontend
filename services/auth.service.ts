import { RegisterFormValues } from "@/schemas/register.schema";
import axiosInstance from "./axios";
import { loginFormValues } from "@/schemas/login.schema";

export const registerUser = async (data: RegisterFormValues) => {
  const response = await axiosInstance.post("/users/register", data);
  return response.data;
};

export const loginUser = async (data: loginFormValues) => {
  const response = await axiosInstance.post("/users/login", data);
  return response.data;
};

export const logoutUser = async () => {
  const response = await axiosInstance.post("/users/logout");
  return response.data;
};
