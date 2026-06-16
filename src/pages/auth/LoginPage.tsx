import { useLogin } from "@/features/auth/hooks";
import { useState } from "react";
import { Form } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { mutate: login, isPending, error } = useLogin();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login({ email, password });
  };

  return (
    <Form
      className="flex flex-col gap-3 justify-center items-center"
      onSubmit={handleLogin}
    >
      <div className="flex gap-3">
        <label htmlFor="email">email</label>
        <input
          type="email"
          name="email"
          id="email"
          className="bg-primary"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="flex gap-3">
        <label htmlFor="password">password</label>
        <input
          type="password"
          name="password"
          id="password"
          className="bg-primary"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="bg-secondary w-full"
      >
        Login
      </button>
      {error ? `${error}` : ""}
    </Form>
  );
};

export default LoginPage;
