"use client";

import { File, Shield, Upload } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

function SideNav() {
  const menuList = [
    {
      id: 1,
      name: "Upload",
      Icon: Upload,
      path: "/upload",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="shadow-sm border-r h-full">
      <div className="p-5 border-b">
        <Image src="/logo.svg" width={150} height={100} alt="App Logo" />
      </div>

      <div className="flex flex-col mt-4">
        {menuList.map((item, index) => (
          <Link href={item.path} key={item.id}>
            <button
            key={item.id}
              onClick={() => setActiveIndex(index)}
              className={`flex items-center gap-3 p-6 w-full text-left transition-colors 
                ${activeIndex === index? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <item.Icon className="w-5 h-5" />
              <h2 className="text-sm font-medium">{item.name}</h2>
            </button>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default SideNav;

