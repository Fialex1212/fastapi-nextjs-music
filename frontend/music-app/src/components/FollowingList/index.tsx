import React from "react";
import { users } from "@/utils/constans";
import Image from "next/image";
import Link from "next/link";

const FollowingList = () => {
  const list = users.slice(0, 6);

  return (
    <div className="flex flex-col">
      <h2 className="mb-[20px] font-bold">
        <Link href={"/you/following"}>Following</Link>
      </h2>
      <ul className="flex flex-row gap-4">
        {list.map((user, index) => {
          const isLast = index === list.length - 1;

          if (isLast) {
            return (
              <Link
                href="/you/following"
                key="all-following-link"
                className="flex flex-col items-center gap-2 group relative no-underline text-inherit group"
              >
                <div className="w-[180px] h-[180px] rounded-full overflow-hidden relative ">
                  <div className="absolute inset-0  flex items-center justify-center rounded-full">
                    <h3 className="text-white text-lg font-bold select-none group-hover:text-gray-400">
                      View all
                    </h3>
                  </div>

                  <Image
                    src={user.avatar}
                    alt={user.username}
                    width={180}
                    height={180}
                    className="w-full h-full object-cover"
                  />
                </div>

                <p className="font-bold">{user.username}</p>
                <p>{user.followersCount} followers</p>
              </Link>
            );
          }

          // Обычный пользователь
          return (
            <li
              className="flex flex-col items-center gap-2 group relative"
              key={user.id}
            >
              <div className="w-[180px] h-[180px] rounded-full overflow-hidden">
                <Image
                  src={user.avatar}
                  alt={user.username}
                  width={180}
                  height={180}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-bold hover:text-gray-400">
                <Link href={`/${user.username}`}>{user.username}</Link>
              </p>
              <p className="hover:text-gray-400">
                <Link href={`/${user.username}/followers`}>
                  {user.followersCount} followers
                </Link>
              </p>
              <button className="bottom-[-40px] bg-red-400 text-white px-4 py-2 rounded-md text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-100 font-bold cursor-pointer hover:text-gray-300">
                Unfollow
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default FollowingList;
