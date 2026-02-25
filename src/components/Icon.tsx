import React, { lazy, Suspense } from "react";

const icons = import.meta.glob("../assets/icons/solid/*.svg", {
  query: "?react",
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
    | (() => Promise<{ default: React.FC<React.SVGProps<SVGSVGElement>> }>)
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
    iconCache[name] = lazy(importFn);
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
