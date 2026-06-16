import { useMutation } from "@tanstack/react-query";
import { authApi } from "../api/authApi";
import { useAuthStore } from "../store/authStore";
import toast from "react-hot-toast";

export const useLogin = () => {
  const setCredentials = useAuthStore((state) => state.setCredentials);

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (response) => {
      const { user, accessToken } = response.data.data;
      setCredentials(user, accessToken);
      toast.success(`Welcome Back ${user.firstName}`);
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ?? error?.message ?? "Unknown error";
      toast.error(`Login failed: ${message}`);
    },
  });
};
