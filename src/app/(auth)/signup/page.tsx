import Image from "next/image";
import SignUpForm from "./signUpForm";

const SignUp = () => {
  return (
    <div className="w-full h-screen flex items-center justify-center text-white">
      <Image
        src="/dark_auth_background.svg"
        alt="Background"
        fill
        style={{ objectFit: "cover" }}
        priority
        className="-z-10"
      />
      <SignUpForm />
    </div>
  );
};

export default SignUp;
