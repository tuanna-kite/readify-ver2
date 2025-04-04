import Image from 'next/image';

export const Connect = () => {
  return (
    <div className="md:py-16 py-8">
      <div className="relative">
        <Image className="w-full h-[500px] object-cover object-left rounded-3xl" src="/images/connect.jpeg" alt="connect" height={500} width={1232} />
        <div className="absolute bottom-[32px] left-[32px] text-3xl md:text-5xl font-semibold text-white lg:max-w-3/4">
          Tiếp cận tri thức trở nên dễ dàng hơn với thư viện sách của chúng tôi
        </div>
        <div className="absolute top-[32px] right-[32px] bg-white rounded-2xl p-4">
          <div className="text-base font-semibold">Tham gia cùng chúng tôi</div>
          <div className="text-base text-text-secondary">1 Triệu+ Người dùng</div>
          <div className="flex justify-between pt-6">
            <Image src="/images/people.png" alt="people" height={85} width={218} className="h-10 w-[104px]" />
            <div className="p-2 rounded-full bg-primary">
              <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 13.417H6C5.59 13.417 5.25 13.077 5.25 12.667C5.25 12.257 5.59 11.917 6 11.917H18C18.41 11.917 18.75 12.257 18.75 12.667C18.75 13.077 18.41 13.417 18 13.417Z" fill="white"/>
                <path d="M12 19.417C11.59 19.417 11.25 19.077 11.25 18.667V6.66699C11.25 6.25699 11.59 5.91699 12 5.91699C12.41 5.91699 12.75 6.25699 12.75 6.66699V18.667C12.75 19.077 12.41 19.417 12 19.417Z" fill="white"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}