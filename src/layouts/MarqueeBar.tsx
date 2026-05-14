"use client";

import Marquee from "react-fast-marquee";
import Link from "next/link";

interface MarqueeItem {
  text: string;
  link: string;
  linkLabel: string;
}

export default function MarqueeBar({ items }: { items: MarqueeItem[] }) {
  return (
    <header className="hidden px-2 py-1 text-center text-white bg-secondary sm:py-2 lg:flex">
      <div className="w-full mx-auto text-sm 2xl:text-base utils-container">
        <Marquee gradient pauseOnHover gradientColor="#8E1616" gradientWidth={40} speed={40}>
          {items.map((item, index) => (
            <div key={index} className="flex items-center mx-4 text-xs whitespace-nowrap 2xl:text-base">
              <span>{item.text}</span>
              {item.linkLabel && (
                <Link
                  className="ml-2 font-semibold text-white transition-colors border-b border-white hover:text-gray-200"
                  href={item.link}
                >
                  {item.linkLabel}
                </Link>
              )}
            </div>
          ))}
        </Marquee>
      </div>
    </header>
  );
}
