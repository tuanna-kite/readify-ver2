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
import { auth, googleProvider } from '@/ultils/firebase';
import { signInWithPopup } from "@firebase/auth";
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';

function SignInPopup({ open, onOpenChange, asChild }: { open?: boolean; onOpenChange?: (open: boolean) => void, asChild: boolean }) {
  const { setOpenSignIn, openSignIn } = useOpenDialogStore();

  const { signInGoogleMutation } = useAuth()

  const handleSignInGoogle = async ()=> {
    try {
     const response = await signInWithPopup(auth, googleProvider);
     const user = response.user;
      const token = await user.getIdToken();
      console.log("token", token);
      if(token) {
        signInGoogleMutation.mutate(token)
      } else {
        toast.error("Login Error")
      }
    } catch (err) {
      // Handle error
    }
  }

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

        <Button onClick={handleSignInGoogle} className="w-full font-light relative" variant="outline">
          <GoogleIcon className="absolute left-6" /> Đăng nhập với Google
        </Button>
      </DialogContent>
    </Dialog>
  );
}

export default SignInPopup;
