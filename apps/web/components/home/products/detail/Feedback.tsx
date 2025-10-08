import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown2, Edit } from "iconsax-react";
import { Progress } from "@/components/ui/progress";
import { Rating } from "react-simple-star-rating";
import Image from "next/image";
import { IReview, useReview } from "@/hooks/useReview";
import { IProduct, useProducts } from "@/hooks/useProduct";
import moment from "moment";
import { ReviewDialog } from "./ReviewDialog";
import toast from "react-hot-toast";
import { useAuthContext } from "@/context/AuthProvider";

interface IFeedbackProps {
  review?: IReview;
  content: IProduct;
  refetchReview?: any;
}

const Feedback = ({ review, content, refetchReview }: IFeedbackProps) => {
  const { isAuthenticated } = useAuthContext();
  const [openReview, setOpenReview] = useState(false);

  const { data, refetch } = useReview().getFeedback(
    {
      referenceId: content.id,
      page: 1,
      limit: 3,
    },
    {
      enabled: !!content,
    },
  );

  const { updateReviewMutation } = useReview();

  const handleUpdateReview = (rating: number, review: string) => {
    updateReviewMutation.mutate(
      {
        referenceId: content?.id as any,
        type: "product",
        rating: rating,
        content: review,
      },
      {
        onSuccess: () => {
          refetch();
          refetchReview();
          setOpenReview(false);
          toast.success("Cảm ơn bạn đã gửi đánh giá");
        },
        onError: (error) => {
          console.error("Error updating review:", error);
        },
      },
    );
  };

  useEffect(() => {
    refetch();
  }, [content]);

  const reviewList = data?.items;

  return (
    <div className="flex flex-col gap-4">
      <div className="text-xl md:text-2xl font-semibold">
        Đánh giá & nhận xét
      </div>
      <div className="bg-zinc-100 rounded-2xl p-6">
        <div className="flex justify-between items-start">
          <div className="flex gap-2 items-end">
            <div className="md:text-6xl font-semibold text-4xl">
              {review?.average}
            </div>
            <div className="text-sx shrink-0 md:text-sm text-text-secondary pb-2">
              {review?.total} đánh giá
            </div>
          </div>
          {isAuthenticated && (
            <Button
              onClick={() => setOpenReview(true)}
              className="flex py-2.5 px-4"
              size="lg"
              variant="outline"
            >
              <Edit size="20" color="#27272A" />
              <div className="text-sm font-semibold">Viết đánh giá</div>
            </Button>
          )}
        </div>
        <div className="flex items-center gap-4 pt-3">
          <Rating
            className="flex items-center w-20"
            style={{ display: "flex", alignItems: "center" }}
            readonly
            rtl
            size={16}
            iconsCount={5}
            initialValue={5}
            allowFraction
            emptyStyle={{ display: "flex" }}
            fillStyle={{ display: "-webkit-inline-box" }}
          />
          <div className="flex-1">
            <Progress value={review?.["5"]} className="bg-white" />
          </div>
        </div>
        <div className="flex items-center gap-4 pt-3">
          <Rating
            className="flex items-center w-20"
            style={{ display: "flex", alignItems: "center" }}
            readonly
            rtl
            size={16}
            iconsCount={4}
            initialValue={4}
            allowFraction
            emptyStyle={{ display: "flex" }}
            fillStyle={{ display: "-webkit-inline-box" }}
          />
          <div className="flex-1">
            <Progress value={review?.["4"]} className="bg-white" />
          </div>
        </div>
        <div className="flex items-center gap-4 pt-3">
          <Rating
            className="flex items-center w-20"
            style={{ display: "flex", alignItems: "center" }}
            readonly
            rtl
            size={16}
            iconsCount={3}
            initialValue={3}
            allowFraction
            emptyStyle={{ display: "flex" }}
            fillStyle={{ display: "-webkit-inline-box" }}
          />
          <div className="flex-1">
            <Progress value={review?.["3"]} className="bg-white" />
          </div>
        </div>
        <div className="flex items-center gap-4 pt-3">
          <Rating
            className="flex items-center w-20"
            style={{ display: "flex", alignItems: "center" }}
            readonly
            rtl
            size={16}
            iconsCount={2}
            initialValue={2}
            allowFraction
            emptyStyle={{ display: "flex" }}
            fillStyle={{ display: "-webkit-inline-box" }}
          />
          <div className="flex-1">
            <Progress value={review?.["2"]} className="bg-white" />
          </div>
        </div>
        <div className="flex items-center gap-4 pt-3">
          <Rating
            className="flex items-center w-20"
            style={{ display: "flex", alignItems: "center" }}
            readonly
            rtl
            size={16}
            iconsCount={1}
            initialValue={1}
            allowFraction
            emptyStyle={{ display: "flex" }}
            fillStyle={{ display: "-webkit-inline-box" }}
          />
          <div className="flex-1">
            <Progress value={review?.["1"]} className="bg-white" />
          </div>
        </div>
      </div>
      {reviewList?.map((item, index) => (
        <div key={item.id} className="bg-zinc-100 rounded-2xl p-6">
          <div className="flex gap-3 items-start">
            <Image
              src={"/images/avatar-author.png"}
              alt="avatar"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full"
            />
            <div className="flex flex-1 flex-col">
              <div className="flex-1 flex justify-between">
                <div className="text-base font-semibold">{`${item.user.firstName} ${item.user.lastName}`}</div>
                <div className="text-text-secondary text-sm">
                  {moment(item.createdAt).format("DD/MM/YYYY")}
                </div>
              </div>
              <div className="flex flex-1 justify-between items-end gap-2">
                <div className="text-base font-light">{item?.content}</div>
                <Rating
                  className="flex items-center"
                  style={{ display: "flex", alignItems: "center" }}
                  readonly
                  size={14}
                  initialValue={item.rating}
                  allowFraction
                  emptyStyle={{ display: "flex" }}
                  fillStyle={{ display: "-webkit-inline-box" }}
                />
              </div>
            </div>
          </div>
        </div>
      ))}
      <div className="items-center justify-center flex">
        <Button
          variant="ghost"
          className="w-[120px] flex items-center justify-center gap-2"
        >
          <div className="font-semibold text-text-secondary text-sm">
            Xem thêm
          </div>
          <ArrowDown2 size={20} color="#71717B" />
        </Button>
      </div>
      <ReviewDialog
        open={openReview}
        onOpenChange={setOpenReview}
        onSubmit={(rating, comment) => {
          // Xử lý gửi đánh giá ở đây
          handleUpdateReview(rating, comment);
        }}
      />
    </div>
  );
};

export default Feedback;
