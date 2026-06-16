import { useRegister } from "@/features/auth/hooks";
import { useState } from "react";
import { Form } from "react-router-dom";

const RegisterPage = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPasswor] = useState<string>("");
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [companyName, setCompanyName] = useState<string>("");
  //
  const { mutate: register, isPending, error } = useRegister();
  //
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    register({ email, password, firstName, lastName, companyName });
  };
  return (
    <Form onSubmit={handleRegister}>
      <div>
        <label htmlFor="email">email</label>
        <input
          type="text"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-secondary"
        />
      </div>
      <div>
        <label htmlFor="password">password</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPasswor(e.target.value)}
          className="bg-secondary"
        />
      </div>{" "}
      <div>
        <label htmlFor="firstName">First Name</label>
        <input
          type="text"
          id="firstName"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          className="bg-secondary"
        />
      </div>{" "}
      <div>
        <label htmlFor="lastName">Last Name</label>
        <input
          type="text"
          id="lastName"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          className="bg-secondary"
        />
      </div>{" "}
      <div>
        <label htmlFor="companyName">Company Name</label>
        <input
          type="text"
          id="companyName"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className="bg-secondary"
        />
      </div>
      <button type="submit" disabled={isPending} className="bg-secondary">
        Register
      </button>
    </Form>
  );
};

export default RegisterPage;
