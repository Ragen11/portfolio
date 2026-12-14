import type { ReactNode } from "react";

interface MetricItem {
  label: string;
  value: string;
}

export function MetricGrid({ items = [] }: { items?: MetricItem[] }) {
  if (!items.length) return null;
  return (
    <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-zinc-200 bg-zinc-50 p-4"
        >
          <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            {item.label}
          </div>
          <div className="mt-1 text-lg font-bold text-zinc-900">
            {item.value}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Callout({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="my-6 rounded-xl border border-zinc-300 bg-zinc-100/80 p-5">
      <div className="mb-1.5 text-sm font-bold text-zinc-900">{title}</div>
      <div className="text-sm leading-relaxed text-zinc-700">{children}</div>
    </div>
  );
}

export function ImageFrame({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
      <img src={src} alt={alt} className="w-full object-cover" />
      {caption ? (
        <figcaption className="border-t border-zinc-100 bg-zinc-50 px-4 py-2.5 text-xs text-zinc-500">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
