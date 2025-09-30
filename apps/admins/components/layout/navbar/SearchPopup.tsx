import React, { use, useEffect, useState } from 'react';
import { Additem, SearchNormal, SearchNormal1 } from 'iconsax-react';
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
import { useProducts } from '@/hooks/useProduct';
import BookCard from '@/components/common/BookItem';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Routes } from '@/lib/routes/routes';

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
  const router = useRouter();

  const debounceSearch = _.debounce((value: string) => {
    setValueSearch(value);
  }, 500);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    debounceSearch(e.target.value);
  };

  const {data, refetch} = useProducts().searchProduct(valueSearch, {
    enabled: false
  });

  useEffect(() => {
    refetch()
  }, [valueSearch]);

  const handleNavigateToDetail = (slug: string) => () => {
    router.push(Routes.detailSlug(slug))
  }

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
        {data?.length && (
          <div className="max-h-[70vh] lg:max-h-[50vh] overflow-y-auto mt-4">
            {
              data.map(item => (
                <div
                  className="flex items-center cursor-pointer mb-3"
                  onClick={handleNavigateToDetail(item.slug)}
                >
                  <div className="h-full relative">
                    <Image
                      src={item.thumbnail}
                      height={90}
                      width={60}
                      alt={item.name}
                      className="rounded-2xl aspect-[3/4]"
                    />
                    <div
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(2, 0, 36, 0.16) 0%, rgba(0, 0, 0, 0.2) 1.8%, rgba(255, 255, 255, 0.144) 3.2%, rgba(0, 0, 0, 0.132) 5%, rgba(247, 254, 255, 0.112) 10%, rgba(255, 255, 255, 0) 50%)",
                      }}
                      className="rounded-2xl absolute w-full h-full top-0 bottom-0 left-0 right-0"
                    ></div>
                  </div>
                  <div className="px-2">
                    <div className="text-sm font-semibold line-clamp-2">
                      {item.name}
                    </div>
                    <div className="text-sm font-normal text-text-secondary">
                      {item.author.name}
                    </div>
                  </div>
                </div>
              ))
            }
          </div>
        )}
        {/*<ForgotPasswordForm submit={(email) => handleOpenOtp(email)}/>*/}
      </DialogContent>
    </Dialog>

  );
}

export default SearchPopup;
