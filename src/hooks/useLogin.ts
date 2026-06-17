import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { login } from "../api/auth";
import { useAuth } from "../context/AuthContext";
import type { LoginRequest } from "../types";

export function useLogin() {
  const { saveSession } = useAuth();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (payload: LoginRequest) => login(payload),
    onSuccess: (data, variables) => {
      saveSession(data.access_token, { email: variables.email });
      navigate("/dashboard");
    },
  });
}
