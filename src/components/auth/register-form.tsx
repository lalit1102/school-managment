"use client";

import Link from "next/link";
import { User, Mail, Lock, RadioTower } from "lucide-react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/lib/schema/registerSchema";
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
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { useRegisterMutation } from "@/services/auth.service";
import { setCredentials } from "@/store/slices/authSlice";
import { getErrorMessage } from "@/utils/errorHandler";
import { toastError, toastSuccess } from "@/utils/toast";
import type { RegisterRequest } from "@/types/auth.types";

type RegisterType = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [registerMutation, { isLoading }] = useRegisterMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterType>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: RegisterType) => {
    try {
      const payload: RegisterRequest = {
        name: data.name,
        email: data.email,
        password: data.password,
      };

      console.debug("Register payload:", payload);
      const user = await registerMutation(payload).unwrap();
      dispatch(setCredentials(user));
      toastSuccess("Account created successfully.");
      router.push("/auth/login");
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
          <CardTitle className="text-2xl font-bold sm:text-3xl">Create Account</CardTitle>

          <CardDescription className="mt-2 text-sm sm:text-base">Create your account</CardDescription>
        </div>
      </CardHeader>

      <CardContent className="px-6 pb-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>

            <div className="relative">
              <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <Input id="name" placeholder="Enter your name" className="h-11 pl-10" {...register("name")} />
            </div>

            {errors.name && <p className="text-xs font-medium text-red-500">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <Input id="email" type="email" placeholder="Enter your email" className="h-11 pl-10" {...register("email")} />
            </div>

            {errors.email && <p className="text-xs font-medium text-red-500">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <Input id="password" type="password" placeholder="Enter password" className="h-11 pl-10" {...register("password")} />
            </div>

            {errors.password && <p className="text-xs font-medium text-red-500">{errors.password.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

              <Input id="confirmPassword" type="password" placeholder="Confirm password" className="h-11 pl-10" {...register("confirmPassword")} />
            </div>

            {errors.confirmPassword && <p className="text-xs font-medium text-red-500">{errors.confirmPassword.message}</p>}
          </div>

          <Button type="submit" disabled={isLoading} className="h-11 w-full">
            {isLoading ? "Creating Account..." : "Create Account"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account? {" "}
          <Link href="/auth/login" className="font-medium text-primary hover:underline">
            Sign In
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}

