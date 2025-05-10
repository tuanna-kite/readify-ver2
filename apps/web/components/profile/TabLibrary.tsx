'use client'
import { useEffect, useState } from 'react';
import { IProduct, useProducts } from '@/hooks/useProduct';
import { useReadProgress } from '@/hooks/useReadProgress';

const tabs = [
  { id: 'reading', label: 'Đang đọc' },
  { id: 'purchased', label: 'Sách đã mua' },
  { id: 'favorites', label: 'Yêu thích' },
];
const books = [
  { id: 1, title: 'Book name', author: 'Author', image: '/images/books/book2.jpeg' },
  { id: 2, title: 'Book name', author: 'Author', image: '/images/books/book2.jpeg' },
  { id: 3, title: 'Book name', author: 'Author', image: '/images/books/book2.jpeg' },
  { id: 4, title: 'Book name', author: 'Author', image: '/images/books/book2.jpeg' },
];
export default function TabLibrary() {
  const [activeTab, setActiveTab] = useState('reading');
  const [listBook, setListBook] = useState<IProduct[]>([]);
  const [params, setParams] = useState({
    page: 1,
    limit: 12,
  })

  const {refetch: favoritesRefetch} = useProducts().getFavorite(params, {
    enabled: false
  });

  const {refetch: readingRefetch} = useReadProgress().getRead(params, {
    enabled: false
  })

  useEffect(() => {
    switch (activeTab) {
      case 'reading':
        // Fetch reading books
        readingRefetch().then((res) => setListBook(res?.data?.items ?? []))

        break;
      case 'purchased':
        // Fetch purchased books
        break;
      case 'favorites':
        // Fetch favorite books
        favoritesRefetch().then((res) => setListBook(res.data?.items ?? []))
        break;
      default:
        favoritesRefetch().then((res) => setListBook(res.data?.items ?? []))
        break;
    }
  }, [activeTab]);

  console.log("listBook---", listBook);

  return (
    <div className="">
      <div className="flex space-x-6 border-b border-gray-300 text-lg">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-2 border-b-2 transition-all duration-200 ${
              activeTab === tab.id ? 'border-black font-semibold' : 'border-transparent text-gray-500'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-6">
        {books.map((book) => (
          <div key={book.id} className="text-center">
            <img src={book.image} alt={book.title} className="w-full h-56 object-cover rounded-lg shadow-md" />
            <p className="mt-2 text-sm font-semibold">{book.title}</p>
            <p className="text-xs text-gray-500">{book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
