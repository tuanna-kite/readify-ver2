import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const TabPasswordSchema = z
  .object({
    oldPassword: z.string().min(6, { message: "Mật khẩu cũ phải có ít nhất 6 ký tự" }),
    newPassword: z.string()
      .min(6, { message: "Mật khẩu mới phải có ít nhất 6 ký tự" })
      .regex(/[A-Z]/, { message: "Mật khẩu mới phải chứa ít nhất một chữ hoa" })
      .regex(/[0-9]/, { message: "Mật khẩu mới phải chứa ít nhất một chữ số" })
      .regex(/[@$!%*?&#]/, { message: "Mật khẩu mới phải chứa ít nhất một ký tự đặc biệt" }),
  })
  .refine((data) => data.oldPassword !== data.newPassword, {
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

  const onSubmit = (data: FormFields) => {
    console.log("Cập nhật thông tin", data);
  };

  return (
    <div>
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <Label htmlFor="oldPassword" className="mb-[8px]">Mật khẩu cũ</Label>
          <Input
            {...register("oldPassword")}
            id="oldPassword"
            type="text"
            className="w-full border rounded-lg mt-1 h-[48px]"
          />
          {errors.oldPassword && (
            <div className="text-red-500 text-sm">{errors.oldPassword.message}</div>
          )}
        </div>
        <div>
          <Label htmlFor="newPassword" className="mb-[8px]">Mật khẩu mới</Label>
          <Input
            {...register("newPassword")}
            id="newPassword"
            type="text"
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
            className="bg-[#D2A96E] h-[40px] text-white rounded-lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Đang xử lý..." : "Cập nhật"}
          </Button>
        </div>
      </form>
    </div>
  );
}
