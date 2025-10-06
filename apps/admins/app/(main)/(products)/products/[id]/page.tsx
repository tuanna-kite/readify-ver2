"use client";

import React from "react";
import { ArrowRight2, ArrowLeft2, Heart, Star1 } from "iconsax-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

type Product = {
  id: string;
  title: string;
  author: string;
  category: string;
  code: string;
  price: string;
  originalPrice: string;
  quantity: number;
  status: "Còn hàng" | "Hết hàng";
  dateAdded: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  description: string;
  authorBio: string;
};

// Mock data - in real app, this would come from API
const mockProduct: Product = {
  id: "1",
  title: "The Last Thing He Told Me",
  author: "Cao Mai Vân",
  category: "Thơ - Tản văn",
  code: "#77123",
  price: "99.000₫",
  originalPrice: "199.000₫",
  quantity: 134,
  status: "Còn hàng",
  dateAdded: "25/12/2024",
  imageUrl: "https://placehold.co/300x400/4ade80/ffffff?text=Book",
  rating: 4.8,
  reviewCount: 6,
  description: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.

Nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.

Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,
  authorBio: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`
};

const mockReviews = [
  {
    id: "1",
    name: "Nguyễn Anh Tuấn",
    date: "28/02/2024",
    rating: 5,
    comment: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    id: "2", 
    name: "Cora Franey",
    date: "28/02/2024",
    rating: 5,
    comment: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  },
  {
    id: "3",
    name: "Minh Anh", 
    date: "28/02/2024",
    rating: 5,
    comment: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  }
];

function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star1
          key={star}
          size={size}
          color={star <= rating ? "#FCD34D" : "#D1D5DB"}
          variant={star <= rating ? "Bold" : "Outline"}
        />
      ))}
    </div>
  );
}

function RatingBar({ rating, count, total }: { rating: number; count: number; total: number }) {
  const percentage = (count / total) * 100;
  
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600 w-4">{rating}</span>
      <Star1 size={14} color="#FCD34D" variant="Bold" />
      <div className="flex-1 bg-gray-200 rounded-full h-2">
        <div 
          className="bg-yellow-400 h-2 rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="text-sm text-gray-600 w-8">{count}</span>
    </div>
  );
}

function ProductDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [selectedVolume, setSelectedVolume] = React.useState("Tập 1");
  const [showMoreVolumes, setShowMoreVolumes] = React.useState(false);
  
  const product = mockProduct; // In real app, fetch by params.id
  
  const volumes = [
    { name: "Tập 1", price: "99.000₫" },
    { name: "Tập 2", price: "99.000₫" },
    { name: "Tập 3", price: "99.000₫" },
    { name: "Tập 4", price: "99.000₫" },
    { name: "Đặc biệt", price: "199.000₫" }
  ];

  const ratingDistribution = [
    { rating: 5, count: 1180 },
    { rating: 4, count: 50 },
    { rating: 3, count: 8 },
    { rating: 2, count: 0 },
    { rating: 1, count: 0 }
  ];

  const totalReviews = ratingDistribution.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <ArrowLeft2 size={20} color="#374151" />
            </Button>
            <h1 className="text-xl font-bold text-gray-900">Chi Tiết Sản Phẩm</h1>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Bảng điều khiển</span>
            <ArrowRight2 size="16" color="#6B7280" />
            <span>Sản phẩm</span>
            <ArrowRight2 size="16" color="#6B7280" />
            <span className="text-primary-600 font-medium">Chi tiết sản phẩm</span>
          </div>
          
          <div className="flex items-center gap-2">
            <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white">
              <option value="draft">Bản nháp</option>
              <option value="published">Xuất bản</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Product Information */}
        <Card className="bg-white rounded-2xl border-none shadow-sm mb-8">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Product Image */}
              <div className="flex justify-center">
                <div className="relative">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="w-[300px] h-[400px] rounded-xl object-cover shadow-lg"
                  />
                </div>
              </div>

              {/* Product Details */}
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.title}</h1>
                  <div className="flex items-center gap-2 mb-4">
                    <StarRating rating={product.rating} size={20} />
                    <span className="text-lg font-semibold text-gray-900">{product.rating}</span>
                    <span className="text-gray-600">({product.reviewCount} Nhận xét)</span>
                  </div>
                </div>

                {/* Product Info Table */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Tác giả:</span>
                      <span className="ml-2 font-medium text-gray-900">{product.author}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Thể loại:</span>
                      <span className="ml-2 font-medium text-gray-900">{product.category}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Nhà xuất bản:</span>
                      <span className="ml-2 font-medium text-gray-900">NXB Văn học</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Số tập:</span>
                      <span className="ml-2 font-medium text-gray-900">24 tập</span>
                    </div>
                  </div>
                </div>

                {/* Pricing */}
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-red-600">{product.price}</span>
                  <span className="text-lg text-gray-500 line-through">{product.originalPrice}</span>
                </div>

                {/* Volume Selection */}
                <div>
                  <span className="text-sm font-medium text-gray-900 mb-3 block">Phân loại:</span>
                  <div className="grid grid-cols-3 gap-2">
                    {volumes.slice(0, showMoreVolumes ? volumes.length : 3).map((volume) => (
                      <button
                        key={volume.name}
                        onClick={() => setSelectedVolume(volume.name)}
                        className={`p-3 rounded-lg border text-sm font-medium transition-colors ${
                          selectedVolume === volume.name
                            ? "border-primary-600 bg-primary-50 text-primary-600"
                            : "border-gray-200 hover:border-gray-300 text-gray-700"
                        }`}
                      >
                        <div>{volume.name}</div>
                        <div className="text-xs text-gray-500 mt-1">{volume.price}</div>
                      </button>
                    ))}
                  </div>
                  {!showMoreVolumes && (
                    <button
                      onClick={() => setShowMoreVolumes(true)}
                      className="mt-2 text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
                    >
                      Xem thêm <ArrowRight2 size={14} />
                    </button>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-4">
                  <Button className="flex-1 h-12 bg-primary-600 hover:bg-primary-700 text-white rounded-xl">
                    <span className="mr-2">📖</span>
                    Đọc sách
                  </Button>
                  <Button variant="outline" className="flex-1 h-12 border-gray-300 hover:bg-gray-50 rounded-xl">
                    <span className="mr-2">🛒</span>
                    Thêm vào giỏ hàng
                  </Button>
                  <Button variant="outline" className="h-12 px-4 border-gray-300 hover:bg-gray-50 rounded-xl">
                    Mua ngay
                  </Button>
                </div>

                {/* Additional Actions */}
                <div className="flex items-center gap-3">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Heart size={20} color="#EF4444" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    {/*<Share2 size={20} color="#6B7280" />*/}
                  </button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* General Introduction */}
        <Card className="bg-white rounded-2xl border-none shadow-sm mb-8">
          <CardContent className="p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Giới thiệu chung</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>{product.description}</p>
            </div>
          </CardContent>
        </Card>

        {/* About Author */}
        <Card className="bg-white rounded-2xl border-none shadow-sm mb-8">
          <CardContent className="p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Về tác giả</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>{product.authorBio}</p>
            </div>
          </CardContent>
        </Card>

        {/* Reviews & Comments */}
        <Card className="bg-white rounded-2xl border-none shadow-sm">
          <CardContent className="p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Đánh giá & nhận xét</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Rating Summary */}
              <div className="lg:col-span-1">
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-gray-900 mb-2">{product.rating}</div>
                  <StarRating rating={product.rating} size={24} />
                  <div className="text-gray-600 mt-2">{totalReviews} đánh giá</div>
                </div>

                <div className="space-y-3">
                  {ratingDistribution.map((item) => (
                    <RatingBar
                      key={item.rating}
                      rating={item.rating}
                      count={item.count}
                      total={totalReviews}
                    />
                  ))}
                </div>

                <Button className="w-full mt-6 h-11 bg-primary-600 hover:bg-primary-700 text-white rounded-xl">
                  <span className="mr-2">✏️</span>
                  Viết đánh giá
                </Button>
              </div>

              {/* Reviews List */}
              <div className="lg:col-span-2">
                <div className="space-y-4">
                  {mockReviews.map((review) => (
                    <div key={review.id} className="bg-gray-50 rounded-xl p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{review.name}</div>
                          <div className="text-sm text-gray-500">{review.date}</div>
                        </div>
                      </div>
                      <StarRating rating={review.rating} size={16} />
                      <p className="text-gray-700 mt-3 leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full mt-6 h-11 border-gray-300 hover:bg-gray-50 rounded-xl">
                  <span className="mr-2">Xem thêm</span>
                  {/*<ChevronDown size={16} />*/}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default ProductDetailPage;
