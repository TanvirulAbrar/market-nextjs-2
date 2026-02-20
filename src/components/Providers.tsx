"use client";

import { ReactNode } from "react";
import { SessionProvider } from "next-auth/react";
import { ToastContainer } from "react-toastify";
import SessionListener from "./SessionListener";

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <SessionProvider>
      {children}
      <SessionListener />
      <ToastContainer position="top-right" />
    </SessionProvider>
  );
}
