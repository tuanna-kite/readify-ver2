"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useVerification } from "@/hooks/useVerification"
import { useSearchParams } from "next/navigation"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import React from 'react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input';
import { useRouter } from "next/navigation";
import { Routes } from "@/lib/routes/routes";

const OtpSchema = z.object({
  pin: z.string().min(6, {
    message: "Mã OTP phải có 6 ký tự.",
  }),
})

type IOtpFormProps = {
  email: string;
  onOpenChange: (open: boolean) => void;
}

export function OtpForm({email, onOpenChange}: IOtpFormProps) {
  const router = useRouter();

  const { verifyOtpMutation, sendOtpMutation } = useVerification();
  
  const form = useForm<z.infer<typeof OtpSchema>>({
    resolver: zodResolver(OtpSchema),
    defaultValues: {
      pin: "",
    },
  })

  const handleResendOtp = () => {
    sendOtpMutation.mutate(email);
  }

  function onSubmit(data: z.infer<typeof OtpSchema>) {
    verifyOtpMutation.mutate(
      { email, otp: data.pin },
      {
        onSuccess: () => {
          onOpenChange(false);
        }
      }
    );
  }



  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="pin"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <InputOTP containerClassName="flex justify-center"  maxLength={6} {...field}>
                  <InputOTPGroup className="space-x-2">
                    <InputOTPSlot index={0} className="rounded-md border-l item" />
                    <InputOTPSlot index={1} className="rounded-md border-l" />
                    <InputOTPSlot index={2} className="rounded-md border-l" />
                    <InputOTPSlot index={3} className="rounded-md border-l" />
                    <InputOTPSlot index={4} className="rounded-md border-l" />
                    <InputOTPSlot index={5} className="rounded-md border-l" />
                  </InputOTPGroup>
                </InputOTP>
              </FormControl>
              <FormMessage className="text-red-500" />
            </FormItem>
          )}
        />
        <div>
          <Button className="w-full" type="submit" disabled={verifyOtpMutation.isPending}>
            {verifyOtpMutation.isPending ? "Đang xử lý..." : "Tiếp tục"}
          </Button>
        </div>
        <p className="text-sm text-text-secondary text-center font-light">
          Nếu bạn gặp sự cố hoặc không nhận được mã, vui lòng{" "}
          <a onClick={handleResendOtp} className="underline cursor-pointer">gửi lại mã</a>
        </p>
      </form>
    </Form>
  )
}
