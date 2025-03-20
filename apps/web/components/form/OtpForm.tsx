"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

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

const OtpSchema = z.object({
  pin: z.string().min(6, {
    message: "Your one-time password must be 6 characters.",
  }),
})

export function OtpForm() {
  const form = useForm<z.infer<typeof OtpSchema>>({
    resolver: zodResolver(OtpSchema),
    defaultValues: {
      pin: "",
    },
  })

  function onSubmit(data: z.infer<typeof OtpSchema>) {
    // toast({
    //   title: "You submitted the following values:",
    //   description: (
    //     <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
    //       <code className="text-white">{JSON.stringify(data, null, 2)}</code>
    //     </pre>
    //   ),
    // })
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
          <Button className="w-full" type="submit">Tiếp tục</Button>
        </div>
        <p className="text-sm text-text-secondary text-center font-light">
          Nếu bạn gặp sự cố hoặc không nhận được mã, vui lòng{" "}
          <a className="underline">gửi lại mã</a>
        </p>
      </form>
    </Form>
  )
}
