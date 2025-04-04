import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, ArrowDown2, Edit } from 'iconsax-react';
import { Progress } from "@/components/ui/progress";
import { Rating } from 'react-simple-star-rating';
import Image from 'next/image';
import { bookDatas } from '@/ultils/dataBook';
import BookCard from '@/components/common/BookItem';
import { isMobile, isTablet } from '@/ultils';

const Favorite = () => {

  const [listItem, setListItem] = React.useState(4);

  useEffect(() => {
    const handleResize = () => {
      // Điều chỉnh số lượng item dựa trên kích thước màn hình
      if (isMobile() || isTablet()) {
        setListItem(4)
      } else {
        setListItem(6)
      }
    };

    // Khởi tạo ban đầu
    handleResize();

    // Thêm event listener
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  return (
    <div className="py-14">
      <div className="text-3xl font-semibold">Có thể bạn thích</div>
      <div className="pt-10 grid md:grid-cols-4 grid-cols-2 lg:grid-cols-6 gap-8">
        {Array.from({length: listItem}).map(book => (
          <BookCard
            title="Yêu sao cho đúng - Sống sao cho trọn"
            author="Author"
            coverImage="/images/books/book2.jpeg"
            originalPrice="199.000đ"
            salePrice="99.000đ"
            label="HOT"
          />
        ))}
      </div>
    </div>
  )
}

export default Favorite