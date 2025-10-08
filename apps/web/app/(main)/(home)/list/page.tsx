import { Suspense } from "react";
import Product from "@/app/(main)/(home)/list/_components/ProductPage";

export default function Page() {
  return (
    <Suspense fallback={<div className="p-6">Đang tải</div>}>
      <Product />
    </Suspense>
  );
}
