import React, { useEffect } from "react";
import BookCard from "@/components/common/BookItem";
import { isMobile, isTablet } from "@/ultils";
import { useRouter } from 'next/navigation';
import { IRequestProduct, useProducts } from '@/hooks/useProduct';
import { ELabel } from '@/lib/apis/interfaces';

const Favorite = () => {
  const [limit, setLimit] = React.useState(4);

  const router = useRouter();

  const params: IRequestProduct = {
    page: 1,
    limit: limit,
  };

  const { data, isLoading } = useProducts().getRecommended(params);
  const booksData = data?.items || [];

  const handleNavigateToList = () => {
    router.push(`/list?label=${ELabel.recommended}`)
  }


  useEffect(() => {
    const handleResize = () => {
      // Điều chỉnh số lượng item dựa trên kích thước màn hình
      if (isMobile() || isTablet()) {
        setLimit(4);
      } else {
        setLimit(6);
      }
    };

    // Khởi tạo ban đầu
    handleResize();

    // Thêm event listener
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="py-14">
      <div className="text-3xl font-semibold">Có thể bạn thích</div>
      <div className="pt-10 grid md:grid-cols-4 grid-cols-2 lg:grid-cols-6 gap-8">
        {booksData.map((book) => (
          <BookCard
            key={book.id}
            data={book}
          />
        ))}
      </div>
    </div>
  );
};

export default Favorite;