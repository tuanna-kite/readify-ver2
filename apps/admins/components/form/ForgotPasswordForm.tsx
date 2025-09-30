import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/hooks/useAuth";

const ForgotPasswordScheme = z.object({
  email: z.string().email({ message: "Email không hợp lệ" }),
});

type FormFields = z.infer<typeof ForgotPasswordScheme>;

function ForgotPasswordForm({submit}: {submit: (email: string) => void}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(ForgotPasswordScheme),
  });

  const { forgotPasswordMutation } = useAuth();

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    forgotPasswordMutation.mutate(data, {
      onSuccess: (res) => {
        submit("minhpm123")
      },
      onError: (err) => {
        submit('minhpm123')

      }
    });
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

        <div>
          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Đang xử lý..." : "Quên mật khẩu"}
          </Button>
        </div>
        {errors.root && (
          <div className="text-red-500">{errors.root.message}</div>
        )}
      </form>
    </div>
  );
}

export default ForgotPasswordForm;
