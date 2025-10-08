"use client"
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthContext } from '@/context/AuthProvider';

const OverviewSchema = z.object({
  username: z.string().min(3, { message: "Tên đăng nhập phải có ít nhất 3 ký tự" }),
});

type FormFields = z.infer<typeof OverviewSchema>;

export default function TabOverview() {
  const { user, isAuthenticated, signOut } = useAuthContext();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>({
    defaultValues: {
      username: "tranlam.designer",
    },
    resolver: zodResolver(OverviewSchema),
  });

  const onSubmit = (data: FormFields) => {
    console.log("Cập nhật thông tin", data);
  };

  return (
    <div>
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {/*<div>*/}
        {/*  <Label htmlFor="username" className="mb-[8px]">Tên đăng nhập</Label>*/}
        {/*  <Input*/}
        {/*    {...register("username")}*/}
        {/*    id="username"*/}
        {/*    type="text"*/}
        {/*    className="w-full border rounded-lg mt-1 h-[48px]"*/}
        {/*  />*/}
        {/*  {errors.username && (*/}
        {/*    <div className="text-red-500 text-sm">{errors.username.message}</div>*/}
        {/*  )}*/}
        {/*</div>*/}
        <div>
          <Label className="mb-[8px]">Email</Label>
          <Input
            type="text"
            // value={user?.email}
            // disabled
            className="w-full rounded-lg mt-1 bg-[#E4E4E7] border-[#E4E4E7] h-[48px]"
          />
        </div>
        {/*<div className="flex justify-end space-x-4">*/}
        {/*  <Button*/}
        {/*    type="button"*/}
        {/*    className="border h-[40px] border-[#E0C09C] rounded-lg text-[#E0C09C] bg-white"*/}
        {/*  >*/}
        {/*    Hủy*/}
        {/*  </Button>*/}
        {/*  <Button*/}
        {/*    type="submit"*/}
        {/*    className="bg-[#800020] h-[40px] text-white rounded-lg"*/}
        {/*    disabled={isSubmitting}*/}
        {/*  >*/}
        {/*    {isSubmitting ? "Đang xử lý..." : "Cập nhật"}*/}
        {/*  </Button>*/}
        {/*</div>*/}
      </form>
    </div>
  );
}
