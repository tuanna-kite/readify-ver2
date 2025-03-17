import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import SignUpForm from "@/components/form/SignUpForm";
import GoogleIcon from "@/components/icons/GoogleIcon";

function SignUpPopup() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost">Đăng ký</Button>
      </DialogTrigger>
      <DialogContent className="w-[440px]">
        <DialogHeader>
          <DialogTitle>Đăng ký tài khoản</DialogTitle>
          <DialogDescription>
            Đăng ký để mua và theo dõi quá trình đọc sách.
          </DialogDescription>
        </DialogHeader>

        <SignUpForm />

        <div className="text-disabled text-sm text-center">Hoặc</div>

        <Button className="w-full font-light relative" variant="outline">
          <GoogleIcon className="absolute left-6" /> Đăng ký với Google
        </Button>

        <p className="text-sm text-text-secondary text-center font-light">
          Bằng việc nhấn “Đăng ký”, bạn đã đọc và đồng ý với{" "}
          <strong className="font-bold">điều kiện</strong> và{" "}
          <strong className="font-bold">điều khoản</strong> của Readify
        </p>
      </DialogContent>
    </Dialog>
  );
}

export default SignUpPopup;
