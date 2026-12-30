export function NileWaveDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center py-2 ${className}`}
      aria-hidden="true"
    >
      <svg
        width="160"
        height="16"
        viewBox="0 0 160 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-gold/65"
      >
        <path
          d="M2 10C34 10 46 3 80 8C114 13 126 6 158 6"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="80" cy="8" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}
