import ReadBook from "@/app/(read)/read-book/_components/ReadBook";
import { Suspense } from "react";
import LoadingScreen from "@/app/Loading";

export default function Page() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <ReadBook />
    </Suspense>
  );
}
