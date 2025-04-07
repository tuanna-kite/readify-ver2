"use client";

import { useAuth } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/useAuthStore";
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

const AuthVerification = () => {
  
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const { verificationEmail } = useAuth();

  console.log("token----", token);

  useEffect(() => {
    if (token) {
      verificationEmail.mutate(token)
    }
  }, [token]);
  // const { signUp } = useAuthStore();
  // const { signUpMutation } = useAuth();
  
  
  return (
    <div>Verification .....</div>
  )
}

export default AuthVerification