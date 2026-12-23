interface QLogoProps {
  size?: number;
  className?: string;
}

export function QLogo({ size = 28, className = '' }: QLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="qbits-q-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#qbits-q-grad)" />
      <path
        d="M16 8.2C11.692 8.2 8.2 11.692 8.2 16C8.2 20.308 11.692 23.8 16 23.8C17.61 23.8 19.105 23.312 20.346 22.476L22.65 24.78L24.58 22.85L22.255 20.525C23.226 19.266 23.8 17.699 23.8 16C23.8 11.692 20.308 8.2 16 8.2ZM16 20.9C13.294 20.9 11.1 18.706 11.1 16C11.1 13.294 13.294 11.1 16 11.1C18.706 11.1 20.9 13.294 20.9 16C20.9 17.07 20.557 18.06 19.974 18.867L18.12 17.013L16.19 18.943L17.99 20.743C17.367 20.846 16.697 20.9 16 20.9Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
