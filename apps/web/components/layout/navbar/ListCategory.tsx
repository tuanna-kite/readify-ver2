"use client";
import React, { FunctionComponent } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown";
import { DropdownMenuItem } from "@/components/ui/menu";
import { Button } from "@/components/ui/button";
import { ArrowDown2 } from "iconsax-react";
import { ICategory } from "@/hooks/useCategory";
import { Routes } from "@/lib/routes/routes";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface OwnProps {
  transparentMode?: boolean;
  data: ICategory[];
}

type Props = OwnProps;

const ListCategory: FunctionComponent<Props> = (props) => {
  const router = useRouter();

  const { transparentMode = false, data } = props;
  const handleNavigate = (slug: string) => {
    router.push(Routes.listByCategory(slug));
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="hidden lg:block focus-visible:outline-none">
        <div
          className={cn(
            "flex gap-2 items-center cursor-pointer",
            transparentMode && "text-white",
          )}
        >
          <div>Sách điện tử</div>
          <ArrowDown2 size={16} color={transparentMode ? "#FFFFFF" : "#000"} />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={20}
        alignOffset={-10}
        className="grid grid-cols-3 grid-rows-3 bg-white border-none"
      >
        {data.map((route) => (
          <DropdownMenuItem className="block" key={route.id}>
            <Button
              variant="ghost"
              className="block w-full text-left text-normal text-text-primary font-normal hover:text-text-primary"
              onClick={() => handleNavigate(route.slug)}
            >
              {route.name}
            </Button>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ListCategory;
