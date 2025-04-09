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
import { useSearchParams } from "next/navigation";

function OtpPopup({
  open,
  onOpenChange,
  email,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  email: string;
}) {

  // Tạo email ẩn để hiển thị (chỉ hiện ký tự đầu và cuối)
  const maskedEmail = email ? 
    `${email.charAt(0)}${'*'.repeat(email.length - 2)}${email.charAt(email.length - 1)}` : 
    '';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[440px]">
        <DialogHeader className="items-center">
          <MailIcon width={64} height={64} />
          <DialogTitle>Xác thực tài khoản</DialogTitle>
          <DialogDescription>
            Chúng tôi đã gửi mã xác thực đến {maskedEmail}
          </DialogDescription>
        </DialogHeader>
        <OtpForm email={email} onOpenChange={onOpenChange}/>
      </DialogContent>
    </Dialog>
  );
}

export default OtpPopup;