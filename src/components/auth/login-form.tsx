"use client";

import Link from "next/link";
import { Mail, Lock, RadioTower } from "lucide-react";
import { FcGoogle } from "react-icons/fc";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/lib/schema/loginSchema";
import type { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useLoginMutation } from "@/services/auth.service";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setCredentials } from "@/store/slices/authSlice";
import { getErrorMessage } from "@/utils/errorHandler";
import { toastError, toastSuccess } from "@/utils/toast";

type LoginType = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginType>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: LoginType) => {
    try {
      const user = await login(data).unwrap();
      dispatch(setCredentials(user));
      toastSuccess("Signed in successfully.");
     router.push("/me");
    } catch (error: unknown) {
      const message = getErrorMessage(error);
      toastError(message);
    }
  };

  return (
    <Card className="w-full max-w-lg sm:max-w-xl shadow-xl transition-all duration-300 hover:shadow-2xl">
      <CardHeader className="space-y-5 pb-2 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
          <RadioTower className="h-8 w-8 text-primary" />
        </div>

        <div>
          <CardTitle className="text-2xl font-bold sm:text-3xl">Welcome Back</CardTitle>

          <CardDescription className="mt-2 text-sm sm:text-base">Sign in to your account</CardDescription>
        </div>
      </CardHeader>

      <CardContent className="px-6 pb-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                className={`h-11 pl-10 transition-all focus-visible:ring-2 ${
                  errors.email ? "border-red-500 focus-visible:ring-red-500" : "focus-visible:ring-primary"
                }`}
                {...register("email")}
              />
            </div>

            {errors.email && (
              <p className="mt-1 text-xs font-medium text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>

              <Link href="/forgot-password" className="cursor-pointer text-sm text-primary transition-colors hover:underline">
                Forgot Password?
              </Link>
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                className={`h-11 pl-10 transition-all focus-visible:ring-2 ${
                  errors.password ? "border-red-500 focus-visible:ring-red-500" : "focus-visible:ring-primary"
                }`}
                {...register("password")}
              />
            </div>

            {errors.password && <p className="mt-1 text-xs font-medium text-red-500">{errors.password.message}</p>}
          </div>

          <Button type="submit" disabled={isLoading} className="h-11 w-full cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:bg-primary/90">
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="my-6 flex items-center">
          <div className="flex-1 border-t" />

          <span className="px-3 text-xs text-muted-foreground">OR CONTINUE WITH</span>

          <div className="flex-1 border-t" />
        </div>

        <Button variant="outline" className="h-11 w-full cursor-pointer transition-all duration-200 hover:scale-[1.02]">
          <FcGoogle className="mr-2 h-5 w-5" /> Continue with Google
        </Button>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account? {" "}
          <Link href="/auth/register" className="cursor-pointer font-medium text-primary hover:underline">
            Create Account
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}