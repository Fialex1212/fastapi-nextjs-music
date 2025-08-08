"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface SearchResult {
  id: string;
  name: string;
}

const Header = () => {
  const [query, setQuery] = useState<string>("");
  const [result, setResult] = useState<SearchResult[]>([]);

  const pathname = usePathname();
  const firstSegment = pathname.split("/")[1] || "";

  useEffect(() => {}, []);

  const navLinks = [
    { name: "Home", href: "" },
    { name: "Feed", href: "feed" },
    { name: "Library", href: "library" },
  ];

  return (
    <div className="container h-[50px] flex justify-between items-center font-bold">
      <h2 className="logo">Logo</h2>
      <nav className="navbar">
        <ul className="header-list flex gap-[20px]">
          {navLinks.map((link) => {
            const isActive = firstSegment === link.href;
            return (
              <li key={link.name} className="list-item">
                <Link
                  href={`/${link.href}`}
                  className={`p-[8px] ${
                    isActive
                      ? "text-white border-b-2 border-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="bg-[#303030] text-[] p-[8px] px-[14px] rounded-[5px] w-[380px]"
        />
        {result.length > 0 && (
          <ul>
            {result.map((item) => (
              <li key={item.id}>{item.name}</li>
            ))}
          </ul>
        )}
      </div>
      <Link href={"/subscription"} className="text-[#ff5500]">
        Try pro
      </Link>
      <div className="user-menu flex justify-center items-center gap-[10px]">
        <div className="user rounded-[100%] w-[30px] h-[30px] bg-amber-300"></div>
        <div className="w-[22px] h-[22px]">
          <svg
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M20.5303 9.53033L12 18.0607L3.46967 9.53033L4.53033 8.46967L12 15.9393L19.4697 8.46967L20.5303 9.53033Z"
              fill="currentColor"
            ></path>
          </svg>
        </div>
      </div>
      <ul className="menu flex gap-[20px]">
        <li>
          <Link
            href={"/notifications"}
            className="text-[#666] hover:text-white"
          >
            <div className="w-[22px] h-[22px]">
              <svg
                viewBox="0 0 32 32"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M19.681 7h.069v-.875c0-2.111-1.65-3.875-3.75-3.875s-3.75 1.764-3.75 3.875V7h.069a9.39 9.39 0 00-5.68 7.919l-.272 3.533a2.693 2.693 0 01-1.003 1.896c-1.824 1.46-.792 4.402 1.544 4.402h4.357v.043c-.023 2.686 2.056 4.934 4.708 4.957 2.651.022 4.768-2.19 4.791-4.876l.001-.124h4.327c2.336 0 3.368-2.942 1.544-4.402a2.694 2.694 0 01-1.003-1.896l-.272-3.533A9.39 9.39 0 0019.681 7zm-1.431-.478A9.402 9.402 0 0016 6.25c-.774 0-1.528.094-2.25.272v-.397c0-1.34 1.036-2.375 2.25-2.375s2.25 1.034 2.25 2.375v.397zM16 7.75a7.89 7.89 0 017.866 7.284l.272 3.533a4.193 4.193 0 001.561 2.953c.717.573.311 1.73-.607 1.73H6.908c-.918 0-1.324-1.157-.607-1.73a4.193 4.193 0 001.561-2.953l.272-3.533A7.889 7.889 0 0116 7.75zm-3.235 17h6.5v.11c-.017 1.917-1.513 3.405-3.28 3.39-1.766-.015-3.237-1.528-3.22-3.444v-.056z"
                  fill="currentColor"
                ></path>
              </svg>
            </div>
          </Link>
        </li>
        <li>
          <Link href={"/messages"} className="text-[#666] hover:text-white">
            <div className="w-[22px] h-[22px]">
              <svg
                viewBox="0 0 32 32"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M2 10C2 7.79086 3.79086 6 6 6H26C28.2091 6 30 7.79086 30 10V22C30 24.2091 28.2091 26 26 26H6C3.79086 26 2 24.2091 2 22V10ZM6 7.5C4.80376 7.5 3.80375 8.34018 3.55789 9.46263L16 17.1193L28.4421 9.46264C28.1963 8.34018 27.1962 7.5 26 7.5H6ZM3.5 11.1883V22C3.5 23.3807 4.61929 24.5 6 24.5H26C27.3807 24.5 28.5 23.3807 28.5 22V11.1883L16 18.8806L3.5 11.1883Z"
                  fill="currentColor"
                ></path>
              </svg>
            </div>
          </Link>
        </li>
        <li>
          <Link href={"/Other"} className="text-[#666] hover:text-white"  >
            <div className="w-[22px] h-[22px]">
              <svg
                viewBox="0 0 16 16"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M4 8c0-.832-.67-1.5-1.511-1.5C1.67 6.5 1 7.168 1 8s.67 1.5 1.489 1.5C3.33 9.5 4 8.832 4 8zm5.5 0c0-.832-.67-1.5-1.504-1.5C7.17 6.5 6.5 7.168 6.5 8s.67 1.5 1.496 1.5C8.831 9.5 9.5 8.832 9.5 8zM15 8c0-.832-.664-1.5-1.493-1.5C12.664 6.5 12 7.168 12 8s.664 1.5 1.507 1.5C14.336 9.5 15 8.832 15 8z"
                  fill="currentColor"
                ></path>
              </svg>
            </div>
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Header;
