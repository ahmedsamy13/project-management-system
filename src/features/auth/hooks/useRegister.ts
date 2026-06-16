import { useMutation } from "@tanstack/react-query";
import { authApi } from "../api/authApi";
import { useAuthStore } from "../store/authStore";
import toast from "react-hot-toast";

export const useRegister = () => {
  const setCredentials = useAuthStore((state) => state.setCredentials);

  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (response) => {
      const { user, token } = response.data as any;
      setCredentials(user, token);
      toast.success("Register successfully");
    },
    onError: (error: any) => {
      toast.error(`Register failed: ${error?.message || "Unknown error"}`);
    },
  });
};
