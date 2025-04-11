import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '@/hooks/useAuth';
import { z } from 'zod';
import { ISignUpData, ISignUpResponse } from '@/lib/apis/interfaces/auth';
import toast from 'react-hot-toast';
import { useMutation } from '@tanstack/react-query';
import { POST } from '@/app/api/auth/sign-up/route';
import { useVerification } from '@/hooks/useVerification';
import { data } from 'autoprefixer';

const SignUpSchema = z.object({
  email: z.string().email({ message: "Email không hợp lệ" }),
  password: z.string().min(8, { message: "Mật khẩu phải có ít nhất 8 ký tự" }),
  passwordConfirmation: z.string().min(8, { message: "Mật khẩu phải có ít nhất 8 ký tự" }),
  firstName: z.string().min(0, { message: "Họ không được để trống" }),
  lastName: z.string().min(0, { message: "Tên không được để trống" }),
}).refine(
  (values) => {
    return values.password === values.passwordConfirmation;
  },
  {
    message: "Mật khẩu không trùng nhau!",
    path: ["passwordConfirmation"],
  }
);;

type FormFields = z.infer<typeof SignUpSchema>;

function SignUpForm({submit}: {submit: (email: string) => void}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      email: "",
      password: "",
      passwordConfirmation: "",
      firstName: '',
      lastName: ''
    },
    resolver: zodResolver(SignUpSchema),
  });

  const { signUpMutation } = useAuth();
  const { sendOtpMutation } = useVerification();

  const onSubmit: SubmitHandler<FormFields> = (data: ISignUpData) => {
    signUpMutation.mutate(data, {
      onSuccess: (res) => {
        // Send OTP
        sendOtpMutation.mutate(res.email);
        // Chuyển đến trang OTP với email
        submit(res.email);
      }
    });
  };

  return (
    <div>
      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <Label htmlFor="firstName" className="font-semibold">
            Họ và tên đệm
          </Label>
          <Input
            {...register("firstName")}
            name="firstName"
            id="firstName"
            placeholder="Nhập họ và tên đệm"
          />
          {errors.firstName && (
            <div className="text-red-500">{errors.firstName.message}</div>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName" className="font-semibold">
            Tên
          </Label>
          <Input
            {...register("lastName")}
            name="lastName"
            id="lastName"
            placeholder="Nhập tên"
          />
          {errors.lastName && (
            <div className="text-red-500">{errors.lastName.message}</div>
          )}
        </div>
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
            Nhập mật khẩu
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
        <div className="space-y-2">
          <Label htmlFor="passwordConfirmation" className="font-semibold">
            Nhập lại mật khẩu
          </Label>
          <Input
            {...register("passwordConfirmation")}
            name="passwordConfirmation"
            id="passwordConfirmation"
            type="password"
            placeholder="Nhập lại mật khẩu"
            helperText="Mật khẩu bao gồm ít nhất 8 ký tự"
          />
          {errors.passwordConfirmation && (
            <div className="text-red-500">{errors.passwordConfirmation.message}</div>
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
