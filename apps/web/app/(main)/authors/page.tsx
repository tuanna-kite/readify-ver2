"use client"

import ListAuthor from "@/components/home/author/ListAuthor"
import TitlePage from '@/components/home/products/TitlePage';
import { Connect } from '@/components/home/Connect';

export default function AuthorPage() {
  return (
    <>
      <TitlePage title="Tác giả" description="Non sit tincidunt viverra praesent accumsan non consequat.."/>
      <div className="md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl mx-auto px-6">
        <ListAuthor />
        <Connect />
      </div>
    </>
  )
}
