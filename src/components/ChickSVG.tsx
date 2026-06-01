interface ChickSVGProps {
  size?: number;
}

export default function ChickSVG({ size = 80 }: ChickSVGProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 몸통 */}
      <ellipse cx="50" cy="72" rx="28" ry="26" fill="#FFD700" />
      {/* 몸통 그림자 */}
      <ellipse cx="50" cy="84" rx="20" ry="8" fill="#FFC200" opacity="0.5" />

      {/* 왼쪽 날개 */}
      <ellipse
        cx="24"
        cy="72"
        rx="9"
        ry="16"
        fill="#FFC200"
        transform="rotate(-15 24 72)"
      />
      {/* 오른쪽 날개 */}
      <ellipse
        cx="76"
        cy="72"
        rx="9"
        ry="16"
        fill="#FFC200"
        transform="rotate(15 76 72)"
      />

      {/* 머리 */}
      <circle cx="50" cy="38" r="24" fill="#FFD700" />
      {/* 머리 윗부분 털 */}
      <ellipse cx="44" cy="16" rx="5" ry="8" fill="#FFD700" transform="rotate(-20 44 16)" />
      <ellipse cx="50" cy="14" rx="5" ry="9" fill="#FFD700" />
      <ellipse cx="56" cy="16" rx="5" ry="8" fill="#FFD700" transform="rotate(20 56 16)" />

      {/* 왼쪽 눈 흰자 */}
      <circle cx="41" cy="35" r="7" fill="white" />
      {/* 오른쪽 눈 흰자 */}
      <circle cx="59" cy="35" r="7" fill="white" />
      {/* 왼쪽 눈동자 */}
      <circle cx="43" cy="36" r="4" fill="#1a1a1a" />
      {/* 오른쪽 눈동자 */}
      <circle cx="61" cy="36" r="4" fill="#1a1a1a" />
      {/* 왼쪽 눈 반짝임 */}
      <circle cx="44" cy="34" r="1.5" fill="white" />
      {/* 오른쪽 눈 반짝임 */}
      <circle cx="62" cy="34" r="1.5" fill="white" />

      {/* 부리 */}
      <polygon points="50,43 44,50 56,50" fill="#FF8C00" />
      {/* 부리 아랫입술 */}
      <ellipse cx="50" cy="50" rx="6" ry="3" fill="#FF7000" />

      {/* 볼터치 */}
      <ellipse cx="33" cy="42" rx="5" ry="3" fill="#FFB3B3" opacity="0.6" />
      <ellipse cx="67" cy="42" rx="5" ry="3" fill="#FFB3B3" opacity="0.6" />

      {/* 왼쪽 발 */}
      <line x1="40" y1="96" x2="33" y2="104" stroke="#FF8C00" strokeWidth="3" strokeLinecap="round" />
      <line x1="40" y1="96" x2="40" y2="106" stroke="#FF8C00" strokeWidth="3" strokeLinecap="round" />
      <line x1="40" y1="96" x2="47" y2="104" stroke="#FF8C00" strokeWidth="3" strokeLinecap="round" />

      {/* 오른쪽 발 */}
      <line x1="60" y1="96" x2="53" y2="104" stroke="#FF8C00" strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="96" x2="60" y2="106" stroke="#FF8C00" strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="96" x2="67" y2="104" stroke="#FF8C00" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
