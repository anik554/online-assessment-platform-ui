import { SignUp } from "@/components/signup-from";
import { Suspense } from "react";

const RegisterPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignUp />
    </Suspense>
  );
};

export default RegisterPage;
