export const BlackCrossCircle = ({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) => (
  <svg
    className={className}
    onClick={onClick}
    width="20"
    height="20"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      cx="16"
      cy="16"
      r="15"
      fill="currentColor"
      stroke="#191919"
      strokeWidth="2"
    />
    <line
      x1="1"
      y1="-1"
      x2="16.7881"
      y2="-1"
      transform="matrix(0.682563 0.730827 -0.682563 0.730827 10 10)"
      stroke="#191919"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <line
      x1="1"
      y1="-1"
      x2="16.7881"
      y2="-1"
      transform="matrix(0.682563 -0.730827 0.682563 0.730827 10.8584 23)"
      stroke="#191919"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);
