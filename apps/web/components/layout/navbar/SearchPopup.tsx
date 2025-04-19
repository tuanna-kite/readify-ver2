import React, { use, useState } from 'react';
import { SearchNormal, SearchNormal1 } from "iconsax-react";
import _ from 'lodash';
import {
  Dialog, DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import ForgotPasswordForm from '@/components/form/ForgotPasswordForm';
import { Input } from '@/components/ui/input';

interface ISearchProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

function SearchPopup(
  {
    open,
    setOpen
  }: ISearchProps) {

  const [valueSearch, setValueSearch] = useState('');

  const debounceSearch = _.debounce((value: string) => {
    setValueSearch(value);
  }, 500);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    debounceSearch(e.target.value);
  };

  console.log("valueSearch---", valueSearch);

  return (
    <Dialog open={open} onOpenChange={() => setOpen(false)}>
      <DialogContent showCloseButton={false} className="w-[440px]">
        <div className="flex items-center gap-2">
          <SearchNormal1
            size="24"
            color="#9F9FA9"
            />
          <Input 
            className="border-0 shadow-none"
            onChange={handleSearchChange}
            placeholder="Nhập tên sách, tác giả,..."
          />
          <DialogClose className="text-[13px] text-text-primary right-4 px-2 py-1 rounded-lg bg-zinc-100">
            ESC
          </DialogClose>
        </div>
        {/*<ForgotPasswordForm submit={(email) => handleOpenOtp(email)}/>*/}
      </DialogContent>
    </Dialog>

  );
}

export default SearchPopup;
