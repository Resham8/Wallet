interface LogoProps {
  size?: number | string;
  color?: string;
}

const Logo: React.FC<LogoProps> = ({ size = 24, color = "#000000" }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="12.7835"
        y="2.38351"
        width="6"
        height="10"
        rx="3"
        transform="rotate(33.0385 12.7835 2.38351)"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="7.83558"
        y="6.32284"
        width="6"
        height="10"
        rx="3"
        transform="rotate(33.0385 7.83558 6.32284)"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default Logo;
