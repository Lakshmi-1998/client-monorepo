export const LoadingText = ({ className }: { className?: string }) => (
  <svg
    className={`${className} m-auto block`}
    xmlns="http://www.w3.org/2000/svg"
    width="268"
    height="85"
    preserveAspectRatio="xMidYMid"
  >
    <g style={{ transformOrigin: '134px 42.5px', transform: 'scale(0.725)' }}>
      <g transform="translate(134,42.5)">
        <g transform="translate(0,0)">
          <g className="fade-animation">
            <path
              d="M32.30-51.99Q22.89-51.99 17.44-45.72Q11.99-39.45 11.99-28.55Q11.99-17.34 17.25-11.23Q22.50-5.12 32.23-5.12Q38.20-5.12 45.86-7.27V-1.45Q39.92 0.78 31.21 0.78Q18.59 0.78 11.74-6.88Q4.88-14.53 4.88-28.63Q4.88-37.46 8.18-44.10Q11.48-50.74 17.71-54.34Q23.95-57.93 32.38-57.93Q41.37-57.93 48.09-54.65L45.27-48.95Q38.79-51.99 32.30-51.99"
              fill="#c29340"
            />
          </g>
          <g className="fade-animation">
            <path
              d="M94.30-21.45Q94.30-10.98 89.02-5.10Q83.75 0.78 74.45 0.78Q68.71 0.78 64.26-1.91Q59.80-4.61 57.38-9.65Q54.96-14.69 54.96-21.45Q54.96-31.91 60.20-37.75Q65.43-43.59 74.73-43.59Q83.71-43.59 89.00-37.62Q94.30-31.64 94.30-21.45z"
              fill="#28292f"
            />
          </g>
        </g>
      </g>
    </g>
    <style>{`
      .fade-animation {
        opacity: 1;
        animation: fade 2.5s linear infinite;
      }
      @keyframes fade {
        0% {
          opacity: 1;
        }
        100% {
          opacity: 0;
        }
      }
    `}</style>
  </svg>
);
