import { useMutation } from "@tanstack/react-query";
import { authApi } from "../api/authApi";
import { useAuthStore } from "../store/authStore";
import toast from "react-hot-toast";

export const useLogin = () => {
  const setCredentials = useAuthStore((state) => state.setCredentials);
  return useMutation({
    mutationFn: authApi.login,

    onSuccess: (response) => {
      const { user, token } = response.data as any;
      setCredentials(user, token);
      toast.success(`Welcome Back ${user}`);
    },
    onError: (error: any) => {
      toast.error(`Login failed: ${error?.message || "Unknown error"}`);
    },
  });
};
