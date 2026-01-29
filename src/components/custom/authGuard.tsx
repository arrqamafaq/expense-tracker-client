"use client";

import { app_Urls } from "@/core/constants/routes/app-urls";
import useHasSession from "@/hooks/use-has-session";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loading } from "../ui/feedback";

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const hasSession = useHasSession();
  const router = useRouter();

  useEffect(() => {
    if (hasSession === false) router.replace(app_Urls.login);
  }, [hasSession, router]);

  if (!hasSession) return <Loading />;

  return children;
};

export default AuthGuard;
