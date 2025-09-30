import React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import SignInForm from "@/components/form/SignInForm";
import { Button } from "@/components/ui/button";
import GoogleIcon from "@/components/icons/GoogleIcon";
import { useOpenDialogStore } from '@/store/useOpenDialog';

function SignInPopup({ open, onOpenChange, asChild }: { open?: boolean; onOpenChange?: (open: boolean) => void, asChild: boolean }) {
  const { setOpenSignIn, openSignIn } = useOpenDialogStore();

  return (
    <Dialog open={openSignIn} onOpenChange={(open) => {
      setOpenSignIn(open);
    }}>
      <DialogTrigger asChild>
        <Button className="h-10">Đăng nhập</Button>
      </DialogTrigger>
      <DialogContent className="w-[440px]">
        <DialogHeader>
          <DialogTitle>Đăng nhập tài khoản</DialogTitle>
          <DialogDescription>Đăng nhập tài khoản của bạn</DialogDescription>
        </DialogHeader>

        <SignInForm />

        <div className="text-disabled text-sm text-center">Hoặc</div>

        <Button className="w-full font-light relative" variant="outline">
          <GoogleIcon className="absolute left-6" /> Đăng nhập với Google
        </Button>
      </DialogContent>
    </Dialog>
  );
}

export default SignInPopup;
