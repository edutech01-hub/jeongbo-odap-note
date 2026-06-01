interface DoraemonSVGProps {
  size?: number;
}

export default function DoraemonSVG({ size = 80 }: DoraemonSVGProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 110"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 몸통 */}
      <ellipse cx="50" cy="75" rx="35" ry="28" fill="#00a0e9" />

      {/* 배 (흰색 원) */}
      <ellipse cx="50" cy="80" rx="22" ry="18" fill="white" />

      {/* 주머니 */}
      <path d="M35 75 Q50 90 65 75" fill="none" stroke="#555" strokeWidth="1.5" />
      <ellipse cx="50" cy="75" rx="15" ry="8" fill="none" stroke="#555" strokeWidth="1.5" />

      {/* 머리 */}
      <circle cx="50" cy="38" r="32" fill="#00a0e9" />

      {/* 얼굴 흰색 부분 */}
      <ellipse cx="50" cy="44" rx="22" ry="18" fill="white" />

      {/* 눈 */}
      <circle cx="41" cy="30" r="8" fill="white" />
      <circle cx="59" cy="30" r="8" fill="white" />
      <circle cx="43" cy="31" r="4" fill="#333" />
      <circle cx="61" cy="31" r="4" fill="#333" />
      {/* 눈 반짝임 */}
      <circle cx="44" cy="29" r="1.5" fill="white" />
      <circle cx="62" cy="29" r="1.5" fill="white" />

      {/* 코 */}
      <circle cx="50" cy="40" r="4.5" fill="#e60012" />
      <circle cx="51" cy="39" r="1.5" fill="white" opacity="0.6" />

      {/* 수염 왼쪽 */}
      <line x1="10" y1="42" x2="38" y2="44" stroke="#555" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="10" y1="48" x2="38" y2="48" stroke="#555" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="10" y1="54" x2="38" y2="52" stroke="#555" strokeWidth="1.2" strokeLinecap="round" />

      {/* 수염 오른쪽 */}
      <line x1="90" y1="42" x2="62" y2="44" stroke="#555" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="90" y1="48" x2="62" y2="48" stroke="#555" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="90" y1="54" x2="62" y2="52" stroke="#555" strokeWidth="1.2" strokeLinecap="round" />

      {/* 입 */}
      <path d="M38 52 Q50 62 62 52" fill="none" stroke="#333" strokeWidth="1.8" strokeLinecap="round" />

      {/* 목 방울 */}
      <rect x="32" y="66" width="36" height="6" rx="3" fill="#e60012" />
      <circle cx="50" cy="69" r="4" fill="#f5c400" />
      <circle cx="50" cy="69" r="1.5" fill="#c49000" />

      {/* 손 */}
      <circle cx="16" cy="80" r="9" fill="#00a0e9" />
      <circle cx="84" cy="80" r="9" fill="#00a0e9" />

      {/* 발 */}
      <ellipse cx="36" cy="103" rx="14" ry="7" fill="white" />
      <ellipse cx="64" cy="103" rx="14" ry="7" fill="white" />

      {/* 발 테두리 */}
      <ellipse cx="36" cy="103" rx="14" ry="7" fill="none" stroke="#ddd" strokeWidth="1" />
      <ellipse cx="64" cy="103" rx="14" ry="7" fill="none" stroke="#ddd" strokeWidth="1" />
    </svg>
  );
}
