interface BackgroundDecorationsProps {
  accentColor: string;
  accentColorSecondary: string;
  isDark: boolean;
}

// Convert hex to slightly muted version for dark theme
function getPastelColor(hex: string, isDark: boolean): string {
  if (!isDark) return hex;

  // Convert hex to RGB
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  // Make it slightly lighter but keep it very vibrant
  const mixFactor = 0.1; // Reduced to 0.1 for more vibrant colors
  const newR = Math.round(r + (200 - r) * mixFactor);
  const newG = Math.round(g + (200 - g) * mixFactor);
  const newB = Math.round(b + (200 - b) * mixFactor);

  // Convert back to hex
  return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
}

function VinylRecord({ color, size = 200, isDark }: { color: string; size?: number; isDark: boolean }) {
  const labelColor = getPastelColor(color, isDark);
  const vinylBodyColor = isDark ? "#3A3A3A" : "#2A2A2A";
  const grooveColor = isDark ? "#555555" : "#555555";
  const grooveOpacity = isDark ? 0.4 : 0.6;
  const strokeColor = isDark ? "#666666" : "#000000";

  return (
    <svg width={size} height={size} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      {/* Outer circle - vinyl body */}
      <circle cx="100" cy="100" r="95" fill={vinylBodyColor} stroke={strokeColor} strokeWidth="4" />

      {/* Grooves */}
      <circle cx="100" cy="100" r="85" fill="none" stroke={grooveColor} strokeWidth="1.5" opacity={grooveOpacity} />
      <circle cx="100" cy="100" r="75" fill="none" stroke={grooveColor} strokeWidth="1.5" opacity={grooveOpacity} />
      <circle cx="100" cy="100" r="65" fill="none" stroke={grooveColor} strokeWidth="1.5" opacity={grooveOpacity} />
      <circle cx="100" cy="100" r="55" fill="none" stroke={grooveColor} strokeWidth="1.5" opacity={grooveOpacity} />
      <circle cx="100" cy="100" r="45" fill="none" stroke={grooveColor} strokeWidth="1.5" opacity={grooveOpacity} />

      {/* Label area - colorful center */}
      <circle cx="100" cy="100" r="35" fill={labelColor} stroke={strokeColor} strokeWidth="3" />

      {/* Center hole */}
      <circle cx="100" cy="100" r="8" fill={isDark ? "#1A1A1A" : "#FAF7F2"} stroke={strokeColor} strokeWidth="2" />
    </svg>
  );
}

export function BackgroundDecorations({ accentColor, accentColorSecondary, isDark }: BackgroundDecorationsProps) {
  const borderColor = isDark ? "#666666" : "#000000";
  const borderStyle = `4px solid ${borderColor}`;
  const svgStrokeWidth = "2";
  const pastelAccent = getPastelColor(accentColor, isDark);
  const pastelAccentSecondary = getPastelColor(accentColorSecondary, isDark);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden hidden 2xl:block" style={{ zIndex: 0 }}>
      {/* LEFT SIDE - Neo Brutalism Shapes */}

      {/* Large Circle - Top Left */}
      <div
        className="absolute top-32 -left-32 w-[280px] h-[280px] rounded-full"
        style={{
          backgroundColor: pastelAccent,
          border: borderStyle,
        }}
      />

      {/* Star - Left Side Upper Middle */}
      <svg
        className="absolute top-[35%] -left-20"
        width="220"
        height="220"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M50 10 L58 42 L92 42 L65 60 L73 92 L50 74 L27 92 L35 60 L8 42 L42 42 Z"
          fill={pastelAccentSecondary}
          stroke={borderColor}
          strokeWidth={svgStrokeWidth}
          strokeLinejoin="miter"
        />
      </svg>

      {/* Rectangle - Left Side Lower */}
      <div
        className="absolute bottom-48 -left-24 w-[320px] h-[200px]"
        style={{
          backgroundColor: pastelAccent,
          border: borderStyle,
          transform: "rotate(-8deg)",
        }}
      />

      {/* Triangle - Bottom Left */}
      <svg
        className="absolute -bottom-16 left-12"
        width="240"
        height="240"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polygon
          points="50,10 90,85 10,85"
          fill={pastelAccentSecondary}
          stroke={borderColor}
          strokeWidth={svgStrokeWidth}
          strokeLinejoin="miter"
        />
      </svg>

      {/* RIGHT SIDE - Neo Brutalism Shapes */}

      {/* Starburst - Top Right */}
      <svg
        className="absolute top-24 -right-24"
        width="260"
        height="260"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M50,20 L55,45 L80,50 L55,55 L50,80 L45,55 L20,50 L45,45 Z M50,10 L52,25 L50,20 Z M90,50 L75,52 L80,50 Z M50,90 L48,75 L50,80 Z M10,50 L25,48 L20,50 Z M70,70 L60,65 L65,60 Z M70,30 L65,40 L60,35 Z M30,30 L35,40 L40,35 Z M30,70 L40,65 L35,60 Z"
          fill={pastelAccent}
          stroke={borderColor}
          strokeWidth={svgStrokeWidth}
          strokeLinejoin="miter"
        />
      </svg>

      {/* Square - Right Side Middle */}
      <div
        className="absolute top-[40%] -right-28 w-[280px] h-[280px]"
        style={{
          backgroundColor: pastelAccentSecondary,
          border: borderStyle,
          transform: "rotate(15deg)",
        }}
      />

      {/* Large Circle - Right Side Lower */}
      <div
        className="absolute bottom-64 -right-36 w-[320px] h-[320px] rounded-full"
        style={{
          backgroundColor: pastelAccent,
          border: borderStyle,
        }}
      />

      {/* Rectangle Horizontal - Bottom Right */}
      <div
        className="absolute -bottom-12 right-16 w-[280px] h-[180px]"
        style={{
          backgroundColor: pastelAccentSecondary,
          border: borderStyle,
          transform: "rotate(12deg)",
        }}
      />

      {/* Small Star - Middle Right */}
      <svg
        className="absolute top-[65%] right-8"
        width="160"
        height="160"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M50 10 L58 42 L92 42 L65 60 L73 92 L50 74 L27 92 L35 60 L8 42 L42 42 Z"
          fill={pastelAccent}
          stroke={borderColor}
          strokeWidth={svgStrokeWidth}
          strokeLinejoin="miter"
        />
      </svg>

      {/* VINYL RECORDS */}

      {/* Vinyl - Top Left */}
      <div className="absolute top-48 left-20" style={{ transform: "rotate(-15deg)" }}>
        <VinylRecord color={accentColor} size={240} isDark={isDark} />
      </div>

      {/* Vinyl - Middle Right */}
      <div className="absolute top-[50%] right-24" style={{ transform: "rotate(25deg)" }}>
        <VinylRecord color={accentColorSecondary} size={200} isDark={isDark} />
      </div>

      {/* Vinyl - Bottom Left */}
      <div className="absolute bottom-[25%] left-16" style={{ transform: "rotate(40deg)" }}>
        <VinylRecord color={accentColorSecondary} size={180} isDark={isDark} />
      </div>

      {/* Vinyl - Top Right Corner */}
      <div className="absolute top-[15%] right-12" style={{ transform: "rotate(-20deg)" }}>
        <VinylRecord color={accentColor} size={160} isDark={isDark} />
      </div>
    </div>
  );
}
