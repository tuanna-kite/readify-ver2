import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

function SignInForm() {
  return (
    <div>
      <form className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="email" className="font-semibold">
            Email
          </Label>
          <Input
            name="email"
            id="email"
            type="email"
            placeholder="Nhập Email"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password" className="font-semibold">
            Mật khẩu
          </Label>
          <Input
            name="password"
            id="password"
            type="password"
            placeholder="Nhập mật khẩu"
            helperText="Mật khẩu bao gồm ít nhất 6 ký tự"
          />
        </div>

        <div className="flex justify-end">
          <a className="text-primary font-light text-sm">Quên mật khẩu</a>
        </div>

        <div>
          <Button className="w-full">Đăng nhập</Button>
        </div>
      </form>
    </div>
  );
}

export default SignInForm;
