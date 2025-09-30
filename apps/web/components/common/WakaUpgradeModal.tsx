import React from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import ImageBook from "@/components/common/ImageBook";

interface WakaUpgradeModalProps {
  open: boolean;
  onClose: () => void;
  thumbnail: string;
  handleNavigateToDetail?: () => void;
}

const WakaUpgradeModal: React.FC<WakaUpgradeModalProps> = ({ open, onClose, thumbnail, handleNavigateToDetail }) => {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="text-text-primary max-w-[250px] rounded-xl p-8 flex flex-col items-center">
        <div className="text-2xl font-bold mb-2 text-center">Thông báo</div>
        <div className="text-center text-base mb-4">
          Để đọc hết nội dung cuốn sách này <br/> bạn cần mua sách để tiếp tục
        </div>
        <div className="flex justify-center mb-6">
          <ImageBook url={thumbnail} className="w-[120px] h-[180px]"/>
        </div>
        <Button
          className="px-6 py-2 rounded-full text-base font-semibold w-full mt-2 hover:bg-[#00b07b]"
          onClick={() => {
            handleNavigateToDetail?.();
            onClose();
          }}
        >
          Mua Sách
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default WakaUpgradeModal; 