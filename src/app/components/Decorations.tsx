export function WavyDivider({ color }: { color: string }) {
  return (
    <svg
      width="100%"
      height="20"
      viewBox="0 0 400 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <path
        d="M0 10 Q 50 0, 100 10 T 200 10 T 300 10 T 400 10"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}

export function DottedDivider({ color }: { color: string }) {
  return (
    <div className="flex items-center gap-3 my-8 justify-center">
      <div className="h-0.5 w-16 opacity-30" style={{ backgroundColor: color }} />
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="opacity-40">
        <circle cx="10" cy="10" r="3" fill={color} />
        <circle cx="10" cy="10" r="6" stroke={color} strokeWidth="1.5" />
      </svg>
      <div className="h-0.5 flex-1 max-w-[200px] opacity-30" style={{ backgroundColor: color }} />
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="opacity-50">
        <path d="M8 2L9 6L13 7L9 8L8 12L7 8L3 7L7 6Z" fill={color} />
      </svg>
      <div className="h-0.5 flex-1 max-w-[200px] opacity-30" style={{ backgroundColor: color }} />
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="opacity-40">
        <circle cx="10" cy="10" r="3" fill={color} />
        <circle cx="10" cy="10" r="6" stroke={color} strokeWidth="1.5" />
      </svg>
      <div className="h-0.5 w-16 opacity-30" style={{ backgroundColor: color }} />
    </div>
  );
}

export function StarDoodle({ className = "", color }: { className?: string; color: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M12 2 L13.5 9 L21 10 L14.5 14 L16 22 L12 18 L8 22 L9.5 14 L3 10 L10.5 9 Z"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}

export function CircleDoodle({ className = "", color }: { className?: string; color: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="10" cy="10" r="8" stroke={color} strokeWidth="2" />
    </svg>
  );
}

export function ArrowDoodle({ className = "", color }: { className?: string; color: string }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M8 24 L24 8 M24 8 L24 18 M24 8 L14 8"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CrystalBallIcon({ className = "", color }: { className?: string; color: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="12" cy="11" r="6" stroke={color} strokeWidth="2" />
      <path d="M7 17 L17 17" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M9 17 L9 19 L15 19 L15 17" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="10" r="1.5" fill={color} />
    </svg>
  );
}

export function CassetteIcon({ className = "", color }: { className?: string; color: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect x="4" y="6" width="16" height="12" rx="1" stroke={color} strokeWidth="2" />
      <circle cx="9" cy="11" r="2" stroke={color} strokeWidth="1.5" />
      <circle cx="15" cy="11" r="2" stroke={color} strokeWidth="1.5" />
      <path d="M9 13 L15 13" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

export function SpeechBubbleIcon({ className = "", color }: { className?: string; color: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect x="4" y="4" width="16" height="12" rx="2" stroke={color} strokeWidth="2" />
      <path d="M8 16 L10 20 L12 16" stroke={color} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
