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
import { usePaginatedCategories } from "@/hooks/useCategories";
import API_CLIENT from "@/lib/apis/api-client";
import { useRouter } from "next/navigation";
import { log } from "console";
import toast from "react-hot-toast";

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
  const { data: categoriesResponse } = usePaginatedCategories({ limit: 50, page: 1 });
  const categories = categoriesResponse?.items ?? [];
  const [authors, setAuthors] = React.useState<{ id: string; name: string }[]>([]);
  const [isPublished, setIsPublished] = React.useState(false);
  const router = useRouter();

  console.log(categoriesResponse, "---categoriesResponse?.data");
  

  const onSubmit = async (values: CreateProductFormValues) => {
    try {
      // Tạm thời KHÔNG gửi ảnh xuống BE theo yêu cầu
      // Map dữ liệu theo schema BE
      const payload = {
        name: values.name?.trim() || "",
        summary: (values.description || "").slice(0, 180),
        description: values.description || "",
        price: Number(values.price || 0),
        year: 0,
        categories: values.category ? [values.category] : [],
        author: values.author || undefined,
        series: undefined,
        bundles: [] as string[],
        tags: [] as string[],
        label: "hot",
        stock: Number(values.stock || 0),
        code: values.sku || "",
        publisher: values.publisher || "",
        numberOfPages: Number(values.pages || 0),
        status: (isPublished ? "PUBLISHED" : "DRAFT") as "PUBLISHED" | "DRAFT",
        slug: values.permalink || "",
        file: 'fake',
        thumbnail: 'fake'
      };

      console.log("create product payload", payload);
      
      const res = await API_CLIENT.post("/admin/products", payload);
      console.log("Product created:", res);
      toast.success("Tạo sản phẩm thành công");
      router.push("/products");
    } catch (error) {
      console.error("Error creating product:", error);
      alert("Tạo sản phẩm thất bại. Vui lòng thử lại.");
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

  React.useEffect(() => {
    // Fetch authors paginate
    (async () => {
      try {
        const res: any = await API_CLIENT.get("/authors/paginate", { params: { page: 1, limit: 50 } });

        console.log(res);
        const items = res?.data?.items || [];
        setAuthors(items.map((a: any) => ({ id: a.id, name: a.name })));
      } catch (e) {
        console.error("Failed to fetch authors", e);
      }
    })();
  }, []);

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
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="border-[#DFE4EA] h-12">
                            <SelectValue placeholder="Chọn tác giả" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-white">
                          {authors.map((a) => (
                            <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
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
                      <Select onValueChange={field.onChange} defaultValue={field.value}
                        >
                        <FormControl>
                          <SelectTrigger className="border-[#DFE4EA] h-12">
                            <SelectValue placeholder="Chọn danh mục" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-white">
                          {categories.map((c: any) => (
                            <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                          ))}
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

      {/* Actions */}
      <div className="flex items-center justify-between pt-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsPublished((v) => !v)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              isPublished ? "bg-primary-600" : "bg-gray-300"
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                isPublished ? "translate-x-5" : "translate-x-1"
              }`}
            />
          </button>
          <span className="text-gray-700 font-medium">Xuất bản</span>
        </div>
        <div className="flex items-center gap-3">
          <Button type="submit" onClick={form.handleSubmit(onSubmit)} className="h-11 px-6 bg-primary-700 text-white rounded-xl">
            Thêm sản phẩm
          </Button>
          <Button type="button" variant="outline" className="h-11 px-6" onClick={() => router.back()}>
            Hủy
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCreatePage;
