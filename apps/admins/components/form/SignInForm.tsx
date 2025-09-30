import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/hooks/useAuth";
import ForgotPasswordPopup from '@/components/layout/navbar/ForgotPasswordPopup';

const SignInSchema = z.object({
  email: z.string().email({ message: "Email không hợp lệ" }),
  password: z.string().min(8, { message: "Mật khẩu phải có ít nhất 8 ký tự" }),
});

type FormFields = z.infer<typeof SignInSchema>;

function SignInForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(SignInSchema),
  });

  const { signInMutation } = useAuth();

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    signInMutation.mutate(data);
  };

  return (
    <div>
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <Label htmlFor="email" className="font-semibold">
            Email
          </Label>
          <Input
            {...register("email")}
            name="email"
            id="email"
            placeholder="Nhập Email"
          />
          {errors.email && (
            <div className="text-red-500">{errors.email.message}</div>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="font-semibold">
            Mật khẩu
          </Label>
          <Input
            {...register("password")}
            name="password"
            id="password"
            type="password"
            placeholder="Nhập mật khẩu"
            helperText="Mật khẩu bao gồm ít nhất 8 ký tự"
          />
          {errors.password && (
            <div className="text-red-500">{errors.password.message}</div>
          )}
        </div>

        <div className="flex justify-end">
          <ForgotPasswordPopup />
        </div>

        <div>
          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Đang xử lý..." : "Đăng nhập"}
          </Button>
        </div>
        {errors.root && (
          <div className="text-red-500">{errors.root.message}</div>
        )}
      </form>
    </div>
  );
}

export default SignInForm;
