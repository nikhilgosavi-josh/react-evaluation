import axiosInstance from "./axiosInstance";
import { API_ENDPOINTS } from "../constants";
import type { LoginRequest, LoginResponse, SignupRequest, SignupResponse } from "../types";

export async function login(payload: LoginRequest): Promise<LoginResponse> {
  const { data } = await axiosInstance.post<LoginResponse>(API_ENDPOINTS.LOGIN, payload);
  return data;
}

export async function signup(payload: SignupRequest): Promise<SignupResponse> {
  const { data } = await axiosInstance.post<SignupResponse>(API_ENDPOINTS.SIGNUP, payload);
  return data;
}
