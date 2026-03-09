export const HamburgerMenuIcon = ({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) => (
  <svg
    onClick={onClick}
    className={className}
    width="17"
    height="13"
    viewBox="0 0 17 13"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="0.128418"
      y="5.88281"
      width="16.2298"
      height="1.41489"
      rx="0.707447"
      fill="white"
    />
    <rect
      x="0.128662"
      y="0.933594"
      width="16.2298"
      height="1.41489"
      rx="0.707447"
      fill="white"
    />
    <rect
      x="0.128662"
      y="10.8359"
      width="16.2298"
      height="1.41489"
      rx="0.707447"
      fill="white"
    />
  </svg>
);
