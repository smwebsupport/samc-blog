type ArrowIconProps = {
  direction?: "left" | "right" | "up-right";
  className?: string;
};

const paths = {
  left: "M19 12H5m7 7-7-7 7-7",
  right: "M5 12h14m-7-7 7 7-7 7",
  "up-right": "M7 17 17 7M8 7h9v9",
};

export default function ArrowIcon({
  direction = "right",
  className,
}: ArrowIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className ? `arrow-icon ${className}` : "arrow-icon"}
      fill="none"
      focusable="false"
      height="16"
      viewBox="0 0 24 24"
      width="16"
    >
      <path
        d={paths[direction]}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}
