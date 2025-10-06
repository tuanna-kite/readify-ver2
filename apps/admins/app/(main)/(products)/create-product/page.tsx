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
import { GalleryExport, CloseCircle, Trash, InfoCircle } from "iconsax-react";
import { useImageUpload, ImageFile } from "@/hooks/useImageUpload";

type CreateProductFormValues = {
  name: string;
  permalink: string;
  author: string;
  publisher: string;
  pages: number | string;
  description: string;
  sku: string;
  stock: number | string;
  category: string;
  price: number | string;
  discount: number | string;
  images: File[];
};

const defaultValues: Partial<CreateProductFormValues> = {
  sku: "#98239",
  permalink: "sach-moi",
};

const ProductCreatePage = () => {
  const { 
    images, 
    addImages, 
    removeImage, 
    clearAllImages, 
    getFiles, 
    getFormData,
    validateImages,
    hasImages 
  } = useImageUpload();
  
  const form = useForm<CreateProductFormValues>({
    defaultValues: {
      name: "",
      permalink: defaultValues.permalink ?? "",
      author: "",
      publisher: "",
      pages: "",
      description: "",
      sku: defaultValues.sku ?? "",
      stock: "",
      category: "",
      price: "",
      discount: "",
      images: [],
    },
  });

  const [dragActive, setDragActive] = React.useState(false);

  const onSubmit = async (values: CreateProductFormValues) => {
    try {
      // Lấy files từ image upload hook
      const imageFiles = getFiles();
      
      const payload = {
        ...values,
        pages: Number(values.pages || 0),
        stock: Number(values.stock || 0),
        price: Number(values.price || 0),
        discount: Number(values.discount || 0),
        images: imageFiles, // Gửi File objects xuống BE
      };
      
      console.log("create product payload", payload);
      console.log("FormData for images:", getFormData());
      
      // TODO: Gửi payload xuống BE
      // Có thể sử dụng FormData để gửi cả text data và files
      // const formData = getFormData();
      // formData.append('productData', JSON.stringify(productData));
      
    } catch (error) {
      console.error("Error creating product:", error);
    }
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    const fileList = Array.from(files);
    
    // Validate files
    const validation = validateImages(fileList);
    if (!validation.isValid) {
      alert(validation.message);
      return;
    }

    // Add images to hook
    addImages(fileList);
    
    // Update form with files
    const currentFiles = getFiles();
    form.setValue("images", currentFiles);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleRemoveImage = (imageId: string) => {
    removeImage(imageId);
    
    // Update form with remaining files
    const currentFiles = getFiles();
    form.setValue("images", currentFiles);
  };

  const handleClearAllImages = () => {
    clearAllImages();
    form.setValue("images", []);
  };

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
              {/* Tên sản phẩm */}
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

              {/* Liên kết cố định */}
              <FormField
                control={form.control}
                name="permalink"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Liên kết cố định</FormLabel>
                    <FormControl>
                      <Input className="border-[#DFE4EA]" placeholder="sach-moi" {...field} />
                    </FormControl>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                      <InfoCircle size={16} />
                      <span>Xem trước:</span>
                      <a href={`https://example.com/${field.value}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        https://example.com/{field.value}
                      </a>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Tác giả & Nhà xuất bản */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </div>

              {/* Danh mục & Số trang */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

              {/* Mô tả sản phẩm - Rich Text Editor */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mô tả sản phẩm</FormLabel>
                    <FormControl>
                      <div className="border border-[#DFE4EA] rounded-lg">
                        {/* Toolbar */}
                        <div className="border-b border-[#DFE4EA] p-2 flex items-center gap-2 flex-wrap">
                          <select className="px-2 py-1 text-sm border border-gray-300 rounded">
                            <option>Font</option>
                          </select>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded">B</button>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded italic">I</button>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded underline">U</button>
                          <div className="w-px h-4 bg-gray-300"></div>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded">⊞</button>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded">⊠</button>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded">⊟</button>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded">⊡</button>
                          <div className="w-px h-4 bg-gray-300"></div>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded">•</button>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded">1.</button>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded">⊞</button>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded">⊟</button>
                          <div className="w-px h-4 bg-gray-300"></div>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded">🔗</button>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded">🖼️</button>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded">🎥</button>
                          <button type="button" className="p-1 hover:bg-gray-100 rounded">❌</button>
                        </div>
                        {/* Text Area */}
                        <textarea
                          className="w-full min-h-[200px] p-3 border-0 resize-none focus:outline-none"
                          placeholder="Nhập mô tả..."
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Mã SP & Kho */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6 lg:col-span-1">
            <Card className="border-white bg-white">
              <CardHeader className="border-b mb-5 border-b-[#DFE4EA]">
                <CardTitle>Hình ảnh sản phẩm</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div 
                  className={`border-2 border-dashed rounded-xl h-72 flex items-center justify-center transition-colors ${
                    dragActive 
                      ? "border-primary-500 bg-primary-50" 
                      : hasImages 
                        ? "border-gray-200" 
                        : "border-gray-300 hover:border-gray-400"
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  {!hasImages ? (
                    <div className="text-center text-sm text-gray-400 flex flex-col items-center justify-center">
                      <GalleryExport size="48" color={dragActive ? "#800020" : "#9CA3AF"} className="mb-2"/>
                      <div className="mb-2">
                        {dragActive ? "Thả hình ảnh vào đây" : "Thả hình ảnh vào đây"}
                      </div>
                      <div>
                        hoặc <span className="text-primary cursor-pointer">chọn từ thư mục</span>
                      </div>
                      <div className="text-xs text-gray-500 mt-2">
                        Hỗ trợ: JPEG, PNG, WebP (tối đa 5MB mỗi file)
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-2 p-2 w-full h-full overflow-auto">
                      {images.map((image) => (
                        <div key={image.id} className="relative group">
                          <img 
                            src={image.preview} 
                            alt="preview" 
                            className="rounded-md object-cover w-full h-24 border border-gray-200" 
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(image.id)}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                          >
                            <CloseCircle size={16} />
                          </button>
                          <div className="absolute bottom-1 left-1 bg-blue-500 text-white text-xs px-1 py-0.5 rounded">
                            {image.file.name}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>


                <div className="flex gap-3">
                  <input
                    id="images"
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    multiple
                    className="hidden"
                    onChange={(e) => handleFiles(e.target.files)}
                  />
                  <label htmlFor="images" className="flex-1">
                    <Button 
                      type="button" 
                      className="w-full"
                    >
                      Chọn hình ảnh
                    </Button>
                  </label>
                  {hasImages && (
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="w-24"
                      onClick={handleClearAllImages}
                    >
                      <Trash size={16} className="mr-1" />
                      Xóa tất cả
                    </Button>
                  )}
                </div>

                {/* Image Info */}
                {hasImages && (
                  <div className="text-xs text-gray-500">
                    Đã chọn {images.length} hình ảnh
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <Card className="lg:col-span-3 border-white bg-white">
            <CardHeader className="border-b mb-5 border-b-[#DFE4EA]">
              <CardTitle>Chi tiết giá cả</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              </div>
            </CardContent>
          </Card>
        </form>
      </Form>
    </div>
  );
};

export default ProductCreatePage;
