type Props = {
  imageUrl: string;
};

export const BookCover = ({ imageUrl }: Props) => {
  return (
    <div
      className={`w-full h-full max-w-[284px] aspect-[2/3] rounded-lg bg-cover bg-center bg-no-repeat`}
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(2, 0, 36, 0.16) 0%, rgba(0, 0, 0, 0.20) 1.8%, rgba(255, 255, 255, 0.14) 3.2%, rgba(0, 0, 0, 0.13) 5%, rgba(247, 254, 255, 0.11) 10%, rgba(255, 255, 255, 0.00) 50%), url("${imageUrl}")`,
      }}
    />
  );
};
