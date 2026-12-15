export function BrandLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="#1E4D40" />
      <rect
        x="2.5"
        y="2.5"
        width="35"
        height="35"
        rx="8.5"
        stroke="#FAF8F5"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      <path
        d="M9 27V13.5L14.5 21.5L20 13.5V27"
        stroke="#FAF8F5"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.5 27L27 13.5L31.5 27"
        stroke="#FAF8F5"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.2 22.5H29.8"
        stroke="#FAF8F5"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
