import type { SVGProps } from "react";

export function UetPeshawarLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      {...props}
      fill="currentColor"
    >
      <path d="M50,1a49,49,0,1,0,49,49A49.055,49.055,0,0,0,50,1Zm0,94A45,45,0,1,1,95,50,45.051,45.051,0,0,1,50,95Z" />
      <path d="M50,34.5a3.5,3.5,0,0,0-3.5,3.5v9.542a15.492,15.492,0,1,1-12.01-12.01H44a3.5,3.5,0,0,0,0-7H34.458a19.49,19.49,0,1,0,31.084,31.084V38A3.5,3.5,0,0,0,62,34.5Z" />
      <path d="M50,22a3.5,3.5,0,1,0,3.5,3.5A3.5,3.5,0,0,0,50,22Z" />
    </svg>
  );
}

// Keeping the old logo just in case, but it's not used.
export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 12h16" />
      <path d="M10 6H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h4" />
      <path d="m18 18 2-2-2-2" />
      <path d="m14 6-2 2 2 2" />
    </svg>
  );
}
