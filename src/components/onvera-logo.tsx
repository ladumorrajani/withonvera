export function OnveraLogo({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Rounded square background */}
      <rect width="32" height="32" rx="8" fill="url(#onvera-grad)" />

      {/* Letter O */}
      <path
        d="M16 7C11.03 7 7 11.03 7 16C7 20.97 11.03 25 16 25C20.97 25 25 20.97 25 16C25 11.03 20.97 7 16 7ZM16 22C12.69 22 10 19.31 10 16C10 12.69 12.69 10 16 10C19.31 10 22 12.69 22 16C22 19.31 19.31 22 16 22Z"
        fill="white"
        fillOpacity="0.95"
      />

      {/* Small checkmark/verification badge at bottom-right of O */}
      <circle cx="22" cy="22" r="5" fill="white" />
      <circle cx="22" cy="22" r="4" fill="url(#onvera-grad)" />
      <path
        d="M20 22L21.2 23.2L24 20.4"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <defs>
        <linearGradient id="onvera-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366F1" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function OnveraLogoMark({ size = 28, className = "" }: { size?: number; className?: string }) {
  const scale = size / 28;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="28" height="28" rx="7" fill="url(#onvera-mark-grad)" />

      {/* Letter O */}
      <path
        d="M14 6C9.58 6 6 9.58 6 14C6 18.42 9.58 22 14 22C18.42 22 22 18.42 22 14C22 9.58 18.42 6 14 6ZM14 19.5C10.97 19.5 8.5 17.03 8.5 14C8.5 10.97 10.97 8.5 14 8.5C17.03 8.5 19.5 10.97 19.5 14C19.5 17.03 17.03 19.5 14 19.5Z"
        fill="white"
        fillOpacity="0.95"
      />

      {/* Verification check badge */}
      <circle cx="19.5" cy="19.5" r="4.5" fill="white" />
      <circle cx="19.5" cy="19.5" r="3.5" fill="url(#onvera-mark-grad)" />
      <path
        d="M17.8 19.5L19 20.7L21.2 18.3"
        stroke="white"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <defs>
        <linearGradient id="onvera-mark-grad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366F1" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
    </svg>
  );
}
