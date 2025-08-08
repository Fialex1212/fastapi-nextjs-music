"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { name: "Overview", href: "/library" },
  { name: "Likes", href: "/library/likes" },
  { name: "Playlists", href: "/library/playlists" },
  { name: "Following", href: "/library/following" },
];

export default function LibraryTabs() {
  const pathname = usePathname();

  return (
    <div className="container">
      <ul className="flex gap-[12px] font-bold text-[24px] my-[24px]">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;

          return (
            <li key={tab.name}>
              <Link
                key={tab.href}
                href={tab.href}
                className={`p-[8px] ${
                  isActive
                    ? "border-b-2 border-white text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {tab.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
