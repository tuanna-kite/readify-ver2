"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";

const PropertyCreatePage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    value: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // TODO: Implement API call to create property
    // router.push("/property");
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumbs */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Thêm Thuộc Tính</h1>
        <div className="text-sm text-gray-500">
          <span>Bảng điều khiển</span>
          <span className="mx-2">/</span>
          <span>Thuộc tính</span>
          <span className="mx-2">/</span>
          <span className="text-primary font-medium">Thêm thuộc tính</span>
        </div>
      </div>

      {/* Main Card */}
      <Card className="bg-white">
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Tên thuộc tính */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-semibold text-gray-900">
                Tên thuộc tính
              </Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Nhập tên thuộc tính"
                value={formData.name}
                onChange={handleInputChange}
                className="h-12 rounded-lg border-gray-300 focus:border-primary focus:ring-primary"
                required
              />
            </div>

            {/* Giá trị thuộc tính */}
            <div className="space-y-2">
              <Label htmlFor="value" className="text-sm font-semibold text-gray-900">
                Giá trị thuộc tính
              </Label>
              <Input
                id="value"
                name="value"
                type="text"
                placeholder="Nhập giá trị"
                value={formData.value}
                onChange={handleInputChange}
                className="h-12 rounded-lg border-gray-300 focus:border-primary focus:ring-primary"
                required
              />
            </div>

            {/* Save Button */}
            <div className="pt-4">
              <Button
                type="submit"
                className="h-12 w-20 bg-primary hover:bg-primary/90 text-white font-medium rounded-xl"
              >
                Lưu
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default PropertyCreatePage;
