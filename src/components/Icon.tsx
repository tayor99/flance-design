import React, { lazy, Suspense } from "react";

// Use Vite's `?react` import query properly
const icons = import.meta.glob("../assets/icons/solid/*.svg", {
  query: "?react",
  import: "default",
});

// Cache for lazy-loaded components to prevent re-renders
const iconCache: Record<
  string,
  React.LazyExoticComponent<React.FC<React.SVGProps<SVGSVGElement>>>
> = {};

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: string;
}

export const Icon = ({ name, className = "", ...props }: IconProps) => {
  const iconPath = `../assets/icons/solid/${name}.svg`;
  const importFn = icons[iconPath] as
    | (() => Promise<React.FC<React.SVGProps<SVGSVGElement>>>)
    | undefined;

  if (!importFn) {
    console.warn(`Icon "${name}" not found in assets/icons/solid`);
    return (
      <span
        className={`inline-block w-5 h-5 bg-brg-black-100 rounded animate-pulse ${className}`}
      />
    );
  }

  if (!iconCache[name]) {
    iconCache[name] = lazy(async () => {
      const cmp = await importFn();
      return { default: cmp };
    });
  }

  const SvgIcon = iconCache[name];

  return (
    <Suspense
      fallback={
        <span
          className={`inline-block w-5 h-5 bg-brg-black-100 rounded animate-pulse ${className}`}
        />
      }
    >
      <SvgIcon className={className} {...props} />
    </Suspense>
  );
};
