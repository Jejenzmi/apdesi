"use client";

import {
  BlocksRenderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";
import Image from "next/image";
import Link from "next/link";

export const RendererTentang = ({ content }: { content: BlocksContent }) => {
  return (
    <BlocksRenderer
      blocks={{
        paragraph: ({ children }) => (
          <p className="text-highlight text-lg leading-relaxed text-center text-black md:text-xl lg:text-2xl lg:text-left">
            {children}
          </p>
        ),
        heading: ({ children, level }) => {
          switch (level) {
            case 1:
              return <h1 className="text-4xl font-bold">{children}</h1>;
            case 2:
              return <h2 className="text-3xl font-semibold">{children}</h2>;
            case 3:
              return <h3 className="text-2xl font-medium">{children}</h3>;
            case 4:
              return <h4 className="text-xl font-medium">{children}</h4>;
            case 5:
              return <h5 className="text-lg font-normal">{children}</h5>;
            case 6:
              return <h6 className="text-base font-normal">{children}</h6>;
            default:
              return <h1 className="text-4xl font-bold">{children}</h1>;
          }
        },
        image: ({ image }) => {
          return (
            <div className="my-5 md:my-10">
              <Image
                alt={image.alternativeText || ""}
                height={image.height}
                src={image.url}
                width={image.width}
              />
              <p className="mt-2 text-sm text-green-700">
                {image.caption || ""}
              </p>
            </div>
          );
        },
        link: ({ children, url }) => (
          <Link className="text-blue-500" href={url}>
            {children}
          </Link>
        ),
        list: ({ children, format }) => {
          return format === "ordered" ? (
            <ol className="ml-6 list-decimal">{children}</ol>
          ) : (
            <ul className="ml-6 list-disc">{children}</ul>
          );
        },
        "list-item": ({ children }) => <li className="mb-1">{children}</li>,
        quote: ({ children }) => (
          <blockquote className="pl-4 italic text-gray-700 border-l-4 border-gray-500">
            {children}
          </blockquote>
        ),
      }}
      content={content}
      modifiers={{
        bold: ({ children }) => <strong>{children}</strong>,
        italic: ({ children }) => <span className="italic">{children}</span>,
      }}
    />
  );
};
