import React from "react";
import Image, { ImageProps } from "next/image";

export default function MailIcon({
  width = 20,
  height = 20,
  className,
}: Partial<ImageProps>) {
  return (
    <Image
      width={width}
      height={height}
      src="icons/mail.svg"
      alt="mail"
      className={className}
    />
  );
}
