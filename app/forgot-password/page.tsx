import { redirect } from "next/navigation";
import { Brand } from "@/components/brand";
import { ForgotPasswordForm } from "@/components/forgot-password-form";
import { Card, Container, Shell } from "@/components/ui";
import { getSessionUser } from "@/lib/auth";

export default async function ForgotPasswordPage() {
  const user = await getSessionUser();
  if (user) redirect("/dashboard");

  return (
    <Shell>
      <Container>
        <div className="grid min-h-[88vh] items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-5">
            <div className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">Secure password reset</div>
            <Brand />
            <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Reset your password
            </h1>
            <p className="max-w-xl text-zinc-600">
              Enter your email address and we'll send you instructions to reset your password.
            </p>
          </div>
          <Card className="p-6 md:p-8">
            <div className="mb-5">
              <div className="text-2xl font-bold tracking-tight">Forgot password?</div>
              <div className="text-sm text-zinc-500">Enter your email to reset</div>
            </div>
            <ForgotPasswordForm />
          </Card>
        </div>
      </Container>
    </Shell>
  );
}
