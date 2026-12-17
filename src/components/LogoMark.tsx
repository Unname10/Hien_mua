interface LogoMarkProps {
  light?: boolean;
  className?: string;
}

export function LogoMark({ light = false, className = "h-7 w-7" }: LogoMarkProps) {
  const strokeColor = light ? "#F9FCF7" : "#1F3529";
  const dropColor = light ? "#E8997F" : "#C1543A";

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Mái hiên */}
      <path
        d="M4 16L16 7L28 16"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 13.5V17.5"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M24 13.5V17.5"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Giọt mưa dưới hiên */}
      <circle cx="11.5" cy="21.5" r="1.4" fill={dropColor} />
      <circle cx="16" cy="24" r="1.4" fill={dropColor} />
      <circle cx="20.5" cy="21.5" r="1.4" fill={dropColor} />
    </svg>
  );
}
