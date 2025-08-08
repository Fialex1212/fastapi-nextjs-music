"use client";

import { useState } from "react";

const LibraryLikes = () => {
  const [query, setQuery] = useState<string>("");
  const [direction, setDirection] = useState("Badges");

  return (
    <div className="container">
      <div className="flex items-center justify-between">
        <h3 className="font-bold">Hear the tracks you’ve liked:</h3>
        <div className="filter flex items-center">
          <p className="text-[#909090] mr-[8px]">View</p>
          <button
            className="bg-[#303030] p-[12px_6px] mr-[8px] rounded w-[40px] h-[32px] flex justify-center items-center cursor-pointer"
            title="Badges"
            onClick={() => setDirection("Badges")}
          >
            <div className="w-[16px] h-[16px]">
              <svg
                viewBox="0 0 16 16"
                fill={direction === "Badges" ? "#ff5500" : "white"}
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M1.5 1C1.22386 1 1 1.22386 1 1.5V6.5C1 6.77614 1.22386 7 1.5 7H6.5C6.77614 7 7 6.77614 7 6.5V1.5C7 1.22386 6.77614 1 6.5 1H1.5Z"></path>
                <path d="M9.5 1C9.22386 1 9 1.22386 9 1.5V6.5C9 6.77614 9.22386 7 9.5 7H14.5C14.7761 7 15 6.77614 15 6.5V1.5C15 1.22386 14.7761 1 14.5 1H9.5Z"></path>
                <path d="M9 9.5C9 9.22386 9.22386 9 9.5 9H14.5C14.7761 9 15 9.22386 15 9.5V14.5C15 14.7761 14.7761 15 14.5 15H9.5C9.22386 15 9 14.7761 9 14.5V9.5Z"></path>
                <path d="M1.5 9C1.22386 9 1 9.22386 1 9.5V14.5C1 14.7761 1.22386 15 1.5 15H6.5C6.77614 15 7 14.7761 7 14.5V9.5C7 9.22386 6.77614 9 6.5 9H1.5Z"></path>
              </svg>
            </div>
          </button>
          <button
            className="bg-[#303030] p-[12px_6px] mr-[8px] rounded w-[40px] h-[32px] flex justify-center items-center cursor-pointer"
            title="List"
            onClick={() => setDirection("List")}
          >
            <div className="w-[16px] h-[16px]">
              <svg
                viewBox="0 0 14 12"
                fill={direction === "List" ? "#ff5500" : "white"}
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M14 1.5H5V0H14V1.5Z"></path>
                <path d="M5 6.74997L14 6.74997V5.24997L5 5.24997V6.74997Z"></path>
                <path d="M0 6.75L3 6.75V5.25L0 5.25V6.75Z"></path>
                <path d="M14 11.9999H5V10.4999H14V11.9999Z"></path>
                <path d="M0 12H3L3 10.5H0V12Z"></path>
                <path d="M0 1.5H3L3 0H0V1.5Z"></path>
              </svg>
            </div>
          </button>
          <input
            type="text"
            name="Filter"
            placeholder="Filter"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-[#303030] text-[] p-[6px] px-[14px] rounded-[5px] w-[380px]"
          />
        </div>
      </div>
    </div>
  );
};

export default LibraryLikes;
