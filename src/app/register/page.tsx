import type { Metadata } from "next";
import AuthForm from "@/components/auth/AuthForm";

export const metadata: Metadata = {
  title: "Register — NextFlow",
  description: "Create your NextFlow account and streamline your workflows.",
};

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}
