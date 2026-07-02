export function Logo({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="24" cy="24" r="22" stroke="url(#logoGradient)" strokeWidth="2" />
      <circle cx="24" cy="24" r="16" stroke="url(#logoGradient)" strokeWidth="2" />
      <circle cx="24" cy="24" r="6" fill="url(#logoGradient)" />
      <circle
        cx="24"
        cy="24"
        r="11"
        stroke="url(#logoGradient)"
        strokeWidth="2"
        strokeDasharray="4 4"
        className="rotate-wave"
        style={{ transformOrigin: "center" }}
      />
      <defs>
        <linearGradient
          id="logoGradient"
          x1="0"
          y1="0"
          x2="48"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#00f0ff" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
    </svg>
  );
}
