import React from "react";
import { SearchNormal } from "iconsax-react";

function SearchPopup() {
  return (
    <div className="hidden lg:block flex bg-zinc-600/4 items-center h-10 px-2 rounded-md space-x-2">
      <div>
        <SearchNormal size={16} color="#71717B" />
      </div>
      <span className="p-1 bg-white text-sm rounded shadow">⌘K</span>
    </div>
  );
}

export default SearchPopup;
