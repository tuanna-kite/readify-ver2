import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '@/hooks/useAuth';
import { z } from 'zod';

const SignUpSchema = z.object({
  email: z.string().email({ message: "Email không hợp lệ" }),
  password: z.string().min(6, { message: "Mật khẩu phải có ít nhất 6 ký tự" }),
  confirmPassword: z.string().min(6, { message: "Mật khẩu phải có ít nhất 6 ký tự" }),
}).refine(
  (values) => {
    return values.password === values.confirmPassword;
  },
  {
    message: "Mật khẩu không trùng nhau!",
    path: ["confirmPassword"],
  }
);;

type FormFields = z.infer<typeof SignUpSchema>;

function SignUpForm({submit}: {submit: () => void}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(SignUpSchema),
  });

  const { signInMutation } = useAuth();

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    signInMutation.mutate(data);
    submit();
  };

  return (
    <div>
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <Label htmlFor="email" className="font-semibold">
            Email/Tên đăng nhập
          </Label>
          <Input
            {...register("email")}
            name="email"
            id="email"
            placeholder="Nhập Email/ Tên đăng nhập"
          />
          {errors.email && (
            <div className="text-red-500">{errors.email.message}</div>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="password" className="font-semibold">
            Nhập mật khẩu
          </Label>
          <Input
            {...register("password")}
            name="password"
            id="password"
            type="password"
            placeholder="Nhập mật khẩu"
            helperText="Mật khẩu bao gồm ít nhất 6 ký tự"
          />
          {errors.password && (
            <div className="text-red-500">{errors.password.message}</div>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="confirmPassword" className="font-semibold">
            Nhập lại mật khẩu
          </Label>
          <Input
            {...register("confirmPassword")}
            name="confirmPassword"
            id="confirmPassword"
            type="password"
            placeholder="Nhập lại mật khẩu"
            helperText="Mật khẩu bao gồm ít nhất 6 ký tự"
          />
          {errors.confirmPassword && (
            <div className="text-red-500">{errors.confirmPassword.message}</div>
          )}
        </div>
        <div>
          <Button className="w-full">Đăng ký</Button>
        </div>
      </form>
    </div>
  );
}

export default SignUpForm;
