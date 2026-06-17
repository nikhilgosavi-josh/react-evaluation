import { useMutation } from "@tanstack/react-query";
import { signup } from "../api/auth";
import type { SignupRequest } from "../types";

export function useSignup() {
  return useMutation({
    mutationFn: (payload: SignupRequest) => signup(payload),
  });
}
