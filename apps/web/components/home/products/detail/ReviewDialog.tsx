import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Rating } from "react-simple-star-rating";

interface ReviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (rating: number, comment: string) => void;
}

export const ReviewDialog: React.FC<ReviewDialogProps> = ({
  open,
  onOpenChange,
  onSubmit,
}) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[440px] lg:w-[600px]">
        <DialogHeader>
          <DialogTitle>Đánh giá và nhận xét</DialogTitle>
        </DialogHeader>
        <div className="mb-4 flex gap-2 items-center">
          <div className="font-semibold">Đánh giá</div>
          <Rating
            initialValue={rating}
            onClick={setRating}
            size={24}
            allowFraction={false}
            SVGstyle={{ display: "inline" }}
          />
        </div>
        <div className="mb-4">
          <div className="font-semibold mb-2">Nhận xét</div>
          <textarea
            className="w-full p-3 border-zinc-300 border rounded-xl resize-none focus:outline-none"
            rows={4}
            maxLength={300}
            placeholder="Viết nhận xét"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <div className="text-right text-gray-400 text-sm">{comment.length}/300</div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" className="flex-1 border-zinc-300 hover:border-zinc-300 text-primary font-semibold">Hủy</Button>
          </DialogClose>
          <Button
            className="flex-1 bg-primary font-semibold text-white"
            onClick={() => {
              onSubmit(rating, comment);
              setComment("");
              setRating(5);
            }}
            disabled={!comment}
          >
            Gửi nhận xét
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};