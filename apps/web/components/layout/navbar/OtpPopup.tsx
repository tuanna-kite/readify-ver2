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
import MailIcon from "@/components/icons/MailIcon.";
import { OtpForm } from "@/components/form/OtpForm";

function OtpPopup({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[440px]">
        <DialogHeader className="items-center">
          <MailIcon width={64} height={64} />
          <DialogTitle>Xác thực tài khoản</DialogTitle>
          <DialogDescription>
            Chúng tôi đã gửi mã xác thực đến t*********r@gmail.com
          </DialogDescription>
        </DialogHeader>
        <OtpForm />
      </DialogContent>
    </Dialog>
  );
}

export default OtpPopup;