import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";

export const metadata = { title: "Sign up — Web Attendance" };

export default function SignupPage() {
  return (
    <div className="container">
      <Suspense>
        <AuthForm mode="signup" />
      </Suspense>
    </div>
  );
}
