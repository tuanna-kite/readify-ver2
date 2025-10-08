import React, { useState } from "react";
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
import OtpPopup from "@/components/layout/navbar/OtpPopup";
import { usePathname } from "next/navigation";
import { Routes } from "@/lib/routes/routes";

function SignUpPopup({ scrolled }: { scrolled?: boolean }) {
  const pathname = usePathname();
  const [openOtp, setOpenOtp] = React.useState(false);
  const [open, setOpen] = useState(false);
  const [openSignIn, setOpenSignIn] = useState(false);
  const [email, setEmail] = useState("");

  const handleOpenOtp = (mail: string) => {
    setOpenOtp(true);
    setOpen(false);
    setEmail(mail);
  };

  const handleOpenSignIn = () => {
    setOpenSignIn(true);
    setOpen(false);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            variant="link"
            className={scrolled ? "h-10  text-primary" : "h-10 text-white"}
          >
            Đăng ký
          </Button>
        </DialogTrigger>
        <DialogContent className="w-[440px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Đăng ký tài khoản</DialogTitle>
            <DialogDescription>
              Đăng ký để mua và theo dõi quá trình đọc sách.
            </DialogDescription>
          </DialogHeader>

          <SignUpForm submit={(email) => handleOpenOtp(email)} />

          {/*<div className="text-disabled text-sm text-center">Hoặc</div>*/}

          {/*<Button className="w-full font-light relative" variant="outline">*/}
          {/*  <GoogleIcon className="absolute left-6" /> Đăng ký với Google*/}
          {/*</Button>*/}

          <p className="text-sm text-text-secondary text-center font-light">
            Bằng việc nhấn "Đăng ký", bạn đã đọc và đồng ý với{" "}
            <strong className="font-bold">điều kiện</strong> và{" "}
            <strong className="font-bold">điều khoản</strong> của Readify
          </p>

          <div className="flex justify-center">
            <div>Bạn đã có tài khoản?</div>
            <a
              className="text-primary cursor-pointer"
              onClick={handleOpenSignIn}
            >
              Đăng nhập
            </a>
          </div>
        </DialogContent>
      </Dialog>

      <OtpPopup open={openOtp} onOpenChange={setOpenOtp} email={email} />
      {/*<SignInPopup open={openSignIn} onOpenChange={setOpenSignIn} asChild={false}/>*/}
    </>
  );
}

export default SignUpPopup;
