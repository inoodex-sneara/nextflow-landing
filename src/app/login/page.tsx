import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Login — NextFlow",
  description: "Log in to your NextFlow workspace.",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
