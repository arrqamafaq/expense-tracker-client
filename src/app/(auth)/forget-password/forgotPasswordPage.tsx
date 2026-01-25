"use client";

import Image from "next/image";
import ForgotPasswordForm from "./forgotPasswordForm";
import { useState } from "react";
import ResetPasswordModal from "@/components/custom/resetPasswordModal";

const ForgetPasswordPage = () => {
  const [isOpen, setOpen] = useState<boolean>(false);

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
      <ForgotPasswordForm setOpen={setOpen} />

      {isOpen && <ResetPasswordModal onClose={() => setOpen(false)} />}
    </div>
  );
};

export default ForgetPasswordPage;
