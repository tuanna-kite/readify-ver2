'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Image from 'next/image';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuthContext } from '@/context/AuthProvider';
import { useUsers } from '@/hooks/useUsers';
import { useAuthStore } from '@/store/useAuthStore';
import { useProvinces, useDistricts, useWards } from '@/hooks/useLocation';
import toast from 'react-hot-toast';

const InformationSchema = z.object({
  name: z.string().min(1, { message: 'Tên không được để trống' }),
  phone: z.string().min(1, { message: 'Số điện thoại không được để trống' }),
  birthday: z.string().min(1, { message: 'Vui lòng chọn ngày sinh' }),
  gender: z.string().min(1, { message: 'Vui lòng chọn giới tính' }),
  city: z.string().min(1, { message: 'Vui lòng chọn Tỉnh/Thành Phố' }),
  district: z.string().min(1, { message: 'Vui lòng chọn Quận/Huyện' }),
  ward: z.string().min(1, { message: 'Vui lòng chọn Phường/Xã/Thị Trấn' }),
  address: z.string().min(1, { message: 'Vui lòng nhập địa chỉ chi tiết' }),
});

export default function TabInformation() {
  const { user, isAuthenticated, signOut } = useAuthContext();
  const {setUser} = useAuthStore();
  const [avatar, setAvatar] = useState<string | null>(user?.avatarUrl);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [provinceQuery, setProvinceQuery] = useState('');
  const [districtQuery, setDistrictQuery] = useState('');

  const {
    register, setValue,
    watch, handleSubmit, formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(InformationSchema),
    defaultValues: {
      name: user?.lastName || '',
      phone: user?.phone || '',
      birthday: '',
      gender: user?.gender || '',
      city: user?.city  ||'',
      district: user?.district || '',
      ward: user?.ward || '',
      address: user?.address || '',
    },
  });

  const { data: provincesData } = useProvinces();
  const { data: districtsData } = useDistricts(provinceQuery);
  const { data: wardsData } = useWards(districtQuery);

  const {changeAvatarMutation} = useUsers();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);

      const formData = new FormData();
      formData.append('file', file)

      changeAvatarMutation.mutate(formData, {
        onSuccess: (data) => {
          setUser(data);
          setAvatar(imageUrl); // Cập nhật ảnh hiển thị
        },
        onError: (error) => {
          console.error('Cập nhật ảnh thất bại', error);
        },
      });
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const {patchUserMutation} = useUsers()

  const onSubmit = (data: any) => {
    console.log('Cập nhật thông tin', data);
    patchUserMutation.mutate(data, {
      onSuccess: (res) => {
        setUser(res);
        toast.success('Cập nhật thông tin thành công');
      }
    });
  };

  useEffect(() => {
    if (user?.city && provincesData?.data?.length) {
      const selectedProvince = provincesData.data.find((province) => province.name === user.city);
      if (selectedProvince) {
        setProvinceQuery(selectedProvince.id);
      }
    }
  }, [user?.city, provincesData]);

  useEffect(() => {
    if (user?.district && districtsData?.data?.length) {
      const selectedDistrict = districtsData.data.find((district) => district.name === user.district);
      if (selectedDistrict) {
        setDistrictQuery(selectedDistrict.id);
      }
    }
  }, [user?.district, districtsData]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex items-center gap-[24px] mt-4">
        <Image
          width={80}
          height={80}
          className="rounded-full object-cover w-[80px] h-[80px]"
          src={avatar || '/images/avatar-author.png'}
          alt="avatar"
        />
        <div className="flex gap-6">
          {/* Ẩn input file */}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleFileChange}
          />
          {/* Kích hoạt file picker khi bấm button */}
          <Button variant="outline" className="rounded-full" onClick={handleUploadClick}>
            Tải lên hình ảnh mới
          </Button>
          {/*<Button className="rounded-full bg-[#F4F4F5] text-black w-[80px]" onClick={() => setAvatar(null)}>*/}
          {/*  Xóa*/}
          {/*</Button>*/}
        </div>
      </div>

      <div className="grid gap-4 mt-6">
        <div>
          <label className="block text-sm font-medium mb-[8px]">Tên</label>
          <Input placeholder="Nhập họ và tên" {...register('name')} className="border-[#D4D4D8]" />
          {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-[8px]">Số điện thoại</label>
          <Input {...register('phone')} placeholder="Nhập số điện thoại" className="border-[#D4D4D8]" />
          {errors.phone && <p className="text-red-500 text-sm">{errors?.phone?.message as any}</p>}
        </div>

        {/* Ngày sinh & Giới tính: Chuyển thành cột khi mobile */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full md:w-1/2">
            <label className="block text-sm font-medium mb-[8px]">Ngày sinh</label>
            <div className="relative">
              <input
                type="date"
                {...register('birthday')}
                className="border-[#D4D4D8] border h-[48px] px-3 w-full rounded-md"
              />
            </div>
            {errors.birthday && <p className="text-red-500 text-sm">{errors.birthday.message}</p>}
          </div>
          <div className="w-full md:w-1/2">
            <label className="block text-sm font-medium mb-[8px]">Giới tính</label>
            <Select onValueChange={(value) => setValue('gender', value)}
                    defaultValue={watch('gender')}>
              <SelectTrigger className="h-[48px] border-[#D4D4D8] text-[#9F9FA9]">
                <SelectValue placeholder="Chọn" />
              </SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="male">Nam</SelectItem>
                <SelectItem value="female">Nữ</SelectItem>
                <SelectItem value="other">Khác</SelectItem>
              </SelectContent>
            </Select>
            {errors.gender && <p className="text-red-500 text-sm">{errors.gender.message}</p>}
          </div>
        </div>

        {/* Địa chỉ: Chuyển thành cột khi mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-[8px]">Tỉnh/Thành Phố</label>
            <Select 
              onValueChange={(value) => {
                setValue('city', value);
                const selectedProvince = provincesData?.data.find((province) => province.name === value);
                setProvinceQuery(selectedProvince?.id as any);
                setDistrictQuery('');
                setValue('district', '');
                setValue('ward', '');
              }}
              defaultValue={watch('city')}
            >
              <SelectTrigger className="h-[48px] border-[#D4D4D8] text-[#9F9FA9]">
                <SelectValue placeholder="Tỉnh/Thành Phố" />
              </SelectTrigger>
              <SelectContent position="popper" sideOffset={10} className="bg-white overflow-y-auto max-h-[50vh] overflow-scroll">
                {provincesData?.data.map((province) => (
                  <SelectItem key={province.id} value={province.name}>
                    {province.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.city && <p className="text-red-500 text-sm">{errors.city.message as any}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-[8px]">Quận/Huyện</label>
            <Select
              disabled={!provinceQuery}
              onValueChange={(value) => {
                setValue('district', value);
                const selectedDistrict = districtsData?.data.find((district) => district.name === value);
                setDistrictQuery(selectedDistrict?.id as any);
                setValue('ward', '');
              }}
              defaultValue={watch('district')}
            >
              <SelectTrigger className="h-[48px] border-[#D4D4D8] text-[#9F9FA9]">
                <SelectValue placeholder="Quận/Huyện" />
              </SelectTrigger>
              <SelectContent className="bg-white">
                {districtsData?.data.map((district: { id: string; name: string }) => (
                  <SelectItem key={district.id} value={district.name}>
                    {district.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.district && <p className="text-red-500 text-sm">{errors.district.message as any}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-[8px]">Phường/Xã/Thị Trấn</label>
            <Select
              disabled={!districtQuery}
              onValueChange={(value) => {
              setValue('ward', value);
            }}
                    defaultValue={watch('ward')}>
              <SelectTrigger className="h-[48px] border-[#D4D4D8] text-[#9F9FA9]">
                <SelectValue placeholder="Phường/Xã/Thị Trấn" />
              </SelectTrigger>
              <SelectContent className="bg-white">
                {wardsData?.data.map((ward: { id: string; name: string }) => (
                  <SelectItem key={ward.id} value={ward.name}>
                    {ward.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.address && <p className="text-red-500 text-sm">{errors.address.message as any}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-[8px]">Địa chỉ chi tiết</label>
          <Input {...register('address')} placeholder="Địa chỉ chi tiết" className="border-[#D4D4D8]" />
          {errors.address && <p className="text-red-500 text-sm">{errors.address.message as any}</p>}
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <Button variant="outline">Hủy</Button>
        <Button type="submit" className="bg-yellow-500 text-white" disabled={isSubmitting}>
          {isSubmitting ? 'Đang xử lý...' : 'Cập nhật'}
        </Button>
      </div>
    </form>
  );
}
