"use client";

import { useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";

export default function SessionListener() {
  const { data: session, status } = useSession();
  const firstLoad = useRef(true);

  useEffect(() => {
    if (status === "authenticated" && firstLoad.current && session?.user) {
      toast.success(
        `Welcome back, ${session.user.name ?? session.user.email}!`,
      );
      firstLoad.current = false;
    }
  }, [status, session]);

  return null;
}
