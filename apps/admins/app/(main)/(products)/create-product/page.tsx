"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GalleryExport } from "iconsax-react";

type CreateProductFormValues = {
  name: string;
  author: string;
  publisher: string;
  publishDate: string;
  distributor: string;
  pages: number | string;
  description: string;
  sku: string;
  stock: number | string;
  category: string;
  price: number | string;
  discount: number | string;
  tax: number | string;
  images: File[];
};

const defaultValues: Partial<CreateProductFormValues> = {
  sku: "#98239",
};

const ProductCreatePage = () => {
  const form = useForm<CreateProductFormValues>({
    defaultValues: {
      name: "",
      author: "",
      publisher: "",
      publishDate: "",
      distributor: "",
      pages: "",
      description: "",
      sku: defaultValues.sku ?? "",
      stock: "",
      category: "",
      price: "",
      discount: "",
      tax: "",
      images: [],
    },
  });

  const [previewUrls, setPreviewUrls] = React.useState<string[]>([]);

  function onSubmit(values: CreateProductFormValues) {
    const payload = {
      ...values,
      pages: Number(values.pages || 0),
      stock: Number(values.stock || 0),
      price: Number(values.price || 0),
      discount: Number(values.discount || 0),
      tax: Number(values.tax || 0),
    };
    // TODO: integrate with backend API
    console.log("create product payload", payload);
  }

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    const list = Array.from(files);
    form.setValue("images", list);
    const urls = list.map((f) => URL.createObjectURL(f));
    setPreviewUrls(urls);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Thêm Sản Phẩm</h1>
      </div>

      <Form {...form}>
        <form className="grid grid-cols-1 lg:grid-cols-3 gap-6" onSubmit={form.handleSubmit(onSubmit)}>
          <Card className="lg:col-span-2 bottom-0 border-white bg-white">
            <CardHeader className="border-b mb-5 border-b-[#DFE4EA]">
              <CardTitle>Thông tin sản phẩm</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tên sản phẩm</FormLabel>
                      <FormControl>
                        <Input className="border-[#DFE4EA]" placeholder="Nhập tên sản phẩm" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="author"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tác giả</FormLabel>
                      <FormControl>
                        <Input className="border-[#DFE4EA]" placeholder="Nhập tác giả" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="publisher"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nhà xuất bản</FormLabel>
                      <FormControl>
                        <Input className="border-[#DFE4EA]" placeholder="Nhập nhà xuất bản" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="publishDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ngày xuất bản</FormLabel>
                      <FormControl>
                        <Input className="border-[#DFE4EA]" type="date" placeholder="Ngày xuất bản" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="distributor"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nhà phát hành</FormLabel>
                      <FormControl>
                        <Input className="border-[#DFE4EA]" placeholder="Nhà phát hành" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="pages"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Số trang</FormLabel>
                      <FormControl>
                        <Input className="border-[#DFE4EA]" placeholder="Nhập số trang" inputMode="numeric" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mô tả sản phẩm</FormLabel>
                    <FormControl>
                      <textarea
                        className="border-[#DFE4EA] placeholder:text-disabled selection:bg-primary selection:text-primary-foreground w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50"
                        placeholder="Nhập mô tả"
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="sku"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mã SP</FormLabel>
                      <FormControl>
                        <Input className="border-[#DFE4EA] bg-gray-200" disabled placeholder="#98239" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="stock"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Kho</FormLabel>
                      <FormControl>
                        <Input className="border-[#DFE4EA]" placeholder="Số lượng" inputMode="numeric" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Danh mục</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="border-[#DFE4EA] h-12">
                            <SelectValue placeholder="Chọn danh mục" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-white">
                          <SelectItem value="sach-moi">Sách mới</SelectItem>
                          <SelectItem value="tieu-thuyet">Tiểu thuyết</SelectItem>
                          <SelectItem value="thieu-nhi">Thiếu nhi</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6 lg:col-span-1">
            <Card className="border-white bg-white">
              <CardHeader className="border-b mb-5 border-b-[#DFE4EA]">
                <CardTitle>Hình ảnh sản phẩm</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border border-dashed border-disabled rounded-xl h-72 flex items-center justify-center">
                  {previewUrls.length === 0 ? (
                    <div className="text-center text-sm text-gray-400 flex flex-col items-center justify-center">
                      <GalleryExport size="48" color="#800020" className="mb-2"/>
                      <div className="mb-2">Thả hình ảnh vào đây</div>
                      <div>
                        hoặc <span className="text-primary cursor-pointer">chọn từ thư mục</span>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-2 p-2 w-full h-full overflow-auto">
                      {previewUrls.map((src, idx) => (
                        <img key={idx} src={src} alt="preview" className="rounded-md object-cover w-full h-24" />
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex gap-3">
                  <input
                    id="images"
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => handleFiles(e.target.files)}
                  />
                  <label htmlFor="images" className="flex-1">
                    <Button type="button" className="w-full">Thêm sản phẩm</Button>
                  </label>
                  <Button type="button" variant="outline" className="w-24">Hủy</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="lg:col-span-3 border-white bg-white">
            <CardHeader className="border-b mb-5 border-b-[#DFE4EA]">
              <CardTitle>Chi tiết giá cả</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Giá</FormLabel>
                      <FormControl>
                        <Input className="border-[#DFE4EA]" placeholder="000" inputMode="numeric" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="discount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Giảm giá</FormLabel>
                      <FormControl>
                        <Input className="border-[#DFE4EA]" placeholder="000" inputMode="numeric" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="tax"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Thuế</FormLabel>
                      <FormControl>
                        <Input className="border-[#DFE4EA]" placeholder="000" inputMode="numeric" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>
        </form>
      </Form>
    </div>
  );
};

export default ProductCreatePage;
