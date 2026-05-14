"use client";

import {
  BlocksRenderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";
import Image from "next/image";
import Link from "next/link";

function extractBlocks(content: any): BlocksContent | null {
  if (!content) return null;
  if (Array.isArray(content)) return content as BlocksContent;
  if (typeof content === "string") {
    return content
      .split("\n")
      .filter(Boolean)
      .map((line) => ({
        type: "paragraph" as const,
        children: [{ type: "text" as const, text: line }],
      }));
  }
  if (typeof content === "object") {
    // { type: "doc", content: [...] } — custom nested format from seed
    if (Array.isArray(content.content)) {
      return content.content.map((block: any) => {
        if (block.type === "paragraph" && Array.isArray(block.children)) {
          return block;
        }
        if (block.type === "paragraph" && Array.isArray(block.content)) {
          return {
            type: "paragraph" as const,
            children: block.content.map((c: any) => ({
              type: "text" as const,
              text: c.text ?? "",
            })),
          };
        }
        return {
          type: "paragraph" as const,
          children: [{ type: "text" as const, text: JSON.stringify(block) }],
        };
      });
    }
    // { type: "doc", text: "..." } — admin form format
    if (typeof content.text === "string") {
      return content.text
        .split("\n")
        .filter(Boolean)
        .map((line: string) => ({
          type: "paragraph" as const,
          children: [{ type: "text" as const, text: line }],
        }));
    }
  }
  return null;
}

export const Renderer = ({ content }: { content: any }) => {
  const blocks = extractBlocks(content);

  if (!blocks || blocks.length === 0) {
    return <p className="text-gray-500 italic">Konten belum tersedia.</p>;
  }

  return (
    <div className="flex flex-col gap-4 leading-relaxed">
      <BlocksRenderer
        blocks={{
          paragraph: ({ children }) => (
            <p className="leading-relaxed text-justify text-gray-700">{children}</p>
          ),
          heading: ({ children, level }) => {
            const cls = ["text-4xl font-bold", "text-3xl font-semibold", "text-2xl font-medium", "text-xl font-medium", "text-lg font-normal", "text-base font-normal"][level - 1] ?? "text-2xl font-medium";
            const Tag = `h${level}` as keyof JSX.IntrinsicElements;
            return <Tag className={cls}>{children}</Tag>;
          },
          image: ({ image }) => (
            <div className="my-4 md:my-6">
              <Image
                alt={image.alternativeText || ""}
                height={image.height}
                src={image.url}
                width={image.width}
                className="rounded-xl"
              />
              {image.caption && (
                <p className="mt-2 text-sm text-gray-500">{image.caption}</p>
              )}
            </div>
          ),
          link: ({ children, url }) => (
            <Link className="text-primary underline hover:opacity-80" href={url}>
              {children}
            </Link>
          ),
          list: ({ children, format }) =>
            format === "ordered" ? (
              <ol className="ml-6 list-decimal space-y-1">{children}</ol>
            ) : (
              <ul className="ml-6 list-disc space-y-1">{children}</ul>
            ),
          "list-item": ({ children }) => <li>{children}</li>,
          quote: ({ children }) => (
            <blockquote className="pl-4 italic text-gray-600 border-l-4 border-primary/40 bg-gray-50 py-2 pr-4 rounded-r-lg">
              {children}
            </blockquote>
          ),
          code: ({ plainText }) => (
            <pre className="bg-gray-900 text-green-400 rounded-xl p-4 overflow-x-auto text-sm font-mono">
              <code>{plainText}</code>
            </pre>
          ),
        }}
        content={blocks}
        modifiers={{
          bold: ({ children }) => <strong className="font-semibold">{children}</strong>,
          italic: ({ children }) => <em>{children}</em>,
          underline: ({ children }) => <span className="underline">{children}</span>,
          strikethrough: ({ children }) => <s>{children}</s>,
          code: ({ children }) => (
            <code className="bg-gray-100 text-primary px-1 py-0.5 rounded text-sm font-mono">{children}</code>
          ),
        }}
      />
    </div>
  );
};
