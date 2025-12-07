import type { SVGProps } from "react";

export function AppLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22c-2 0-3-1-3-3V8c0-2-1-3-3-3" />
      <path d="M12 13c0-2-1-3-3-3" />
      <path d="M12 2a4.5 4.5 0 0 1 4.5 4.5c0 2.49-2.01 4.5-4.5 4.5S7.5 8.99 7.5 6.5A4.5 4.5 0 0 1 12 2z" />
    </svg>
  );
}
