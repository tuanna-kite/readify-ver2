import React from "react";
import Image, { ImageProps } from "next/image";

export default function GoogleIcon({
  width = 20,
  height = 20,
  className,
}: Partial<ImageProps>) {
  return (
    <Image
      width={width}
      height={height}
      src="/google-icon.svg"
      alt="google-icon"
      className={className}
    />
  );
}
