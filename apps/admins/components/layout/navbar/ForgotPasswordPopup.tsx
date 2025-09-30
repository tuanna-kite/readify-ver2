import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import ForgotPasswordForm from "@/components/form/ForgotPasswordForm";
import OtpPopup from '@/components/layout/navbar/OtpPopup';

function ForgotPasswordPopup() {

  const [openOtp, setOpenOtp] = React.useState(false);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");

  const handleOpenOtp = (mail: string) => {
    setOpenOtp(true);
    setOpen(false);
    setEmail(mail);
  };

  return (
    <>

      <Dialog>
        <DialogTrigger asChild>
          <a className="text-primary font-light text-sm cursor-pointer">Quên mật khẩu</a>
        </DialogTrigger>
        <DialogContent className="w-[440px]">
          <DialogHeader>
            <DialogTitle>Đăng nhập tài khoản</DialogTitle>
            <DialogDescription>Đăng nhập tài khoản của bạn</DialogDescription>
          </DialogHeader>

          <ForgotPasswordForm submit={(email) => handleOpenOtp(email)}/>
        </DialogContent>
      </Dialog>
      <OtpPopup open={openOtp} onOpenChange={setOpenOtp} email={email}/>
    </>
);
}

export default ForgotPasswordPopup;
