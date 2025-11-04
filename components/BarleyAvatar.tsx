export default function BarleyAvatar() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="white"
      stroke="black"
      strokeWidth="1.5"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="16" cy="16" r="15" />
      <circle cx="11" cy="13" r="1.5" fill="black" stroke="none" />
      <circle cx="21" cy="13" r="1.5" fill="black" stroke="none" />
      <path
        d="M 11 20 Q 16 23 21 20"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

