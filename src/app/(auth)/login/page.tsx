import Image from "next/image";
import LoginForm from "./loginForm";

function Login() {
  return (
    <div className="w-full h-screen flex items-center justify-center bg">
      <Image
        src="/dark_auth_background.svg"
        alt="Background"
        fill
        style={{ objectFit: "cover" }}
        priority
        className="-z-10"
      />
      <LoginForm />
    </div>
  );
}

export default Login;
