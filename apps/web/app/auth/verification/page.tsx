"use client";

import { useAuth } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/useAuthStore";
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

const AuthVerification = () => {
  
  // const searchParams = useSearchParams();
  // const token = searchParams.get('token');
  // const { signUp } = useAuthStore();
  // const { signUpMutation } = useAuth();
  
  
  return (
    <div>Verification .....</div>
  )
}

export default AuthVerification