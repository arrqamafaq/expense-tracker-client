"use client";

import { Loading } from "@/components/ui/feedback";
import { app_Urls } from "@/core/constants/routes/app-urls";
import useHasSession from "@/hooks/use-has-session";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const Page = () => {
  const hasSession = useHasSession();
  const router = useRouter();

  useEffect(() => {
    if (hasSession === null) return;
    router.replace(hasSession ? app_Urls.dashboard : app_Urls.login);
  }, [hasSession, router]);

  return <Loading />;
};

export default Page;
