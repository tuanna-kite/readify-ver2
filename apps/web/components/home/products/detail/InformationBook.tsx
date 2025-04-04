import React from 'react';

export const InformationBook = () => {
  const information = [
    { label: "Tác giả", value: "Cao Mai Vân" },
    { label: "Thể loại", value: "Thơ - Tản văn" },
    { label: "Nhà xuất bản", value: "NXB Văn học" },
    { label: "Số tập", value: "24 tập" },
  ];

  return (
    <div className="pb-4 border-b border-zinc-200 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {information.map((item) => (
        <div className="">
          <div className="text-base text-text-secondary">
            {item.label}
          </div>
          <div className="text-base">{item.value}</div>
        </div>
      ))}
    </div>
  )
}
