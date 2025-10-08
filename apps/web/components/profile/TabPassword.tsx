'use client'

import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUsers } from "@/hooks/useUsers";
import toast from 'react-hot-toast';

const TabPasswordSchema = z
  .object({
    currentPassword: z.string().min(6, { message: "Mật khẩu cũ phải có ít nhất 8 ký tự" }),
    newPassword: z.string()
      .min(6, { message: "Mật khẩu mới phải có ít nhất 8 ký tự" })
      // .regex(/[A-Z]/, { message: "Mật khẩu mới phải chứa ít nhất một chữ hoa" })
      // .regex(/[0-9]/, { message: "Mật khẩu mới phải chứa ít nhất một chữ số" })
      // .regex(/[@$!%*?&#]/, { message: "Mật khẩu mới phải chứa ít nhất một ký tự đặc biệt" }),
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "Mật khẩu mới không được trùng với mật khẩu cũ",
    path: ["newPassword"],
  });

type FormFields = z.infer<typeof TabPasswordSchema>;

export default function TabPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {},
    resolver: zodResolver(TabPasswordSchema),
  });

  const {changePasswordMutation} = useUsers();

  const onSubmit = (data: FormFields) => {
    console.log("Cập nhật thông tin", data);
    changePasswordMutation.mutate(data, {
      onSuccess: () => {
        // Handle success, e.g., show a success message or redirect
        toast.success("Đổi mật khẩu thành công",)
      },
      onError: (error) => {
        // Handle error, e.g., show an error message
        toast.error("Đổi mật khẩu thất bại",)
      },
    })
  };

  return (
    <div>
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <Label htmlFor="currentPassword" className="mb-[8px]">Mật khẩu cũ</Label>
          <Input
            {...register("currentPassword")}
            id="currentPassword"
            type="password"
            className="w-full border rounded-lg mt-1 h-[48px]"
          />
          {errors.currentPassword && (
            <div className="text-red-500 text-sm">{errors.currentPassword.message}</div>
          )}
        </div>
        <div>
          <Label htmlFor="newPassword" className="mb-[8px]">Mật khẩu mới</Label>
          <Input
            {...register("newPassword")}
            id="newPassword"
            type="password"
            className="w-full border rounded-lg mt-1 h-[48px]"
          />
          {errors.newPassword && (
            <div className="text-red-500 text-sm">{errors.newPassword.message}</div>
          )}
        </div>
        <div className="flex justify-end space-x-4">
          <Button
            type="button"
            className="border h-[40px] border-[#E0C09C] rounded-lg text-[#E0C09C] bg-white"
          >
            Hủy
          </Button>
          <Button
            type="submit"
            className="bg-[#800020] h-[40px] text-white rounded-lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Đang xử lý..." : "Cập nhật"}
          </Button>
        </div>
      </form>
    </div>
  );
}
