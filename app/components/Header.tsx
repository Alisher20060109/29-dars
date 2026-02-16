"use client";

import Link from "next/link";
import { CiHeart, CiSearch } from "react-icons/ci";
import { PiSuitcaseSimpleBold } from "react-icons/pi";
const Header = () => {
  const totalQty = 0;

  return (
    <header className="w-full border-b border-neutral-200">
      <div className="bg-white">
        <div className="mx-auto flex h-14 w-full max-w-290 items-center gap-4 px-5">
          <Link
            href="/"
            className="flex items-baseline gap-1 whitespace-nowrap text-[18px] font-bold tracking-[0.5px] text-black"
          >
            DOLCE <span className="font-semibold tracking-normal">&amp;</span>{" "}
            GABBANA
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-6 md:flex">
            <Link href="/" className="text-[13px] text-neutral-800 hover:underline">
              New &amp; Featured
            </Link>

            <Link href="/filters" className="text-[13px] text-neutral-800 hover:underline">
              Filter
            </Link>

            <Link href="/cart" className="flex gap-1 text-[13px] text-neutral-800 hover:underline">
              Cart <span>{totalQty}</span>
            </Link>

            <Link href="/sale" className="text-[13px] text-neutral-800 hover:underline">
              Sale
            </Link>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div className="relative hidden w-55 sm:block md:w-50">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-neutral-500">
                <CiSearch />
              </span>
              <input
                type="search"
                placeholder="Search"
                className="h-8.5 w-full rounded-full border border-neutral-200 bg-neutral-100 pl-10 pr-3 text-[13px] text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-neutral-300 focus:bg-white"
              />
            </div>

            <button
              aria-label="Favorites"
              className="grid h-8.5 w-8.5 place-items-center rounded-xl text-neutral-800 hover:bg-neutral-100"
            >
              <CiHeart />
            </button>

            <button
              aria-label="Bag"
              className="grid h-8.5 w-8.5 place-items-center rounded-xl text-neutral-800 hover:bg-neutral-100"
            >
              <PiSuitcaseSimpleBold />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
