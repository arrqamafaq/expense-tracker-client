"use client";

import { app_Urls } from "@/core/constants/routes/app-urls";
import Link from "next/link";
import { useState } from "react";
import ForgotPasswordForm from "./forgotPasswordForm";
import ResetPasswordForm from "./resetPasswordForm";

const ForgotPasswordPage = () => {
  // set after the code is requested
  const [sent, setSent] = useState<{ email: string; message: string } | null>(
    null,
  );

  return (
    <>
      {sent ? (
        <ResetPasswordForm
          email={sent.email}
          message={sent.message}
          onBack={() => setSent(null)}
        />
      ) : (
        <ForgotPasswordForm
          onSent={(email, message) => setSent({ email, message })}
        />
      )}
      <p className="mt-5 text-center text-sm">
        <Link href={app_Urls.login} className="text-accent hover:underline">
          Back to login
        </Link>
      </p>
    </>
  );
};

export default ForgotPasswordPage;
