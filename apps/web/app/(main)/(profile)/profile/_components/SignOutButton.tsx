import React, { FunctionComponent } from "react";
import { Routes } from "@/lib/routes/routes";
import { useAuthContext } from "@/context/AuthProvider";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { IconLogOut } from "@/components/icons/tab-profile/IconLougout";

interface OwnProps {}

type Props = OwnProps;

const SignOutButton: FunctionComponent<Props> = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuthContext();
  const { signOut, user } = useAuthStore();
  const { signOutMutation } = useAuth();

  const onClick = () => {
    if (isAuthenticated) {
      signOut();
      signOutMutation.mutate();
      router.push(Routes.home);
    }
  };
  return (
    <button
      className={`flex items-center space-x-2 w-full text-left px-4 py-2 rounded-lg mb-2 transition-all text-gray-600 hover:bg-gray-100"`}
      onClick={onClick}
    >
      <IconLogOut color="#9F9FA9" />
      <span>Đăng xuất</span>
    </button>
  );
};

export default SignOutButton;
