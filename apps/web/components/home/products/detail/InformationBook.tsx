import React, { useMemo } from 'react';
import { IProduct } from '@/hooks/useProduct';
import _ from "lodash";

interface IInformationProps {
  content?: IProduct
}

export const InformationBook = ({content}: IInformationProps) => {
  const information = useMemo<{label: string; value?: string}[]>(() => [
    {
      label: "Tác giả",
      value: _.get(content, 'author.name')
    },
    {
      label: "Thể loại",
      value: _.get(content, 'categories.name')
    },
    {
      label: "Nhà xuất bản",
      value: _.get(content, 'publisher')
    },
    {
      label: "Số trang",
      value: _.get(content, 'numberOfPages')
    },
  ], [content]);

  return (
    <div className="pb-4 border-b border-zinc-200 grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-4">
      {information.map((item, index) => (
        <div key={index}>
          <div className="text-base text-text-secondary">
            {item.label}
          </div>
          <div className="text-base font-medium">{item.value || 'Đang cập nhật'}</div>
        </div>
      ))}
    </div>
  )
}
