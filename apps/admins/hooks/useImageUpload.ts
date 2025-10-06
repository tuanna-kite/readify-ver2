import { useState } from "react";

export interface ImageFile {
  file: File;
  preview: string;
  id: string;
}

export function useImageUpload() {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const addImages = (files: File[]) => {
    const newImages: ImageFile[] = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36).substring(2, 15),
    }));

    setImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (id: string) => {
    setImages(prev => {
      const imageToRemove = prev.find(img => img.id === id);
      if (imageToRemove) {
        URL.revokeObjectURL(imageToRemove.preview);
      }
      return prev.filter(img => img.id !== id);
    });
  };

  const clearAllImages = () => {
    images.forEach(img => {
      URL.revokeObjectURL(img.preview);
    });
    setImages([]);
  };

  const getFiles = (): File[] => {
    return images.map(img => img.file);
  };

  const getFormData = (): FormData => {
    const formData = new FormData();
    images.forEach((img, index) => {
      formData.append(`images[${index}]`, img.file);
    });
    return formData;
  };

  const validateImages = (files: File[]): { isValid: boolean; message?: string } => {
    // Validate file types
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    const invalidFiles = files.filter(file => !allowedTypes.includes(file.type));
    
    if (invalidFiles.length > 0) {
      return { isValid: false, message: "Chỉ chấp nhận file hình ảnh (JPEG, PNG, WebP)" };
    }

    // Validate file sizes (max 5MB per file)
    const maxSize = 5 * 1024 * 1024; // 5MB
    const oversizedFiles = files.filter(file => file.size > maxSize);
    
    if (oversizedFiles.length > 0) {
      return { isValid: false, message: "Kích thước file quá lớn. Tối đa 5MB mỗi file." };
    }

    return { isValid: true };
  };

  return {
    images,
    addImages,
    removeImage,
    clearAllImages,
    getFiles,
    getFormData,
    validateImages,
    isUploading,
    setIsUploading,
    hasImages: images.length > 0,
  };
}
