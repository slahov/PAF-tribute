// src/app/components/WindowFrame.tsx
import { Download } from "lucide-react";
import { downloadFile } from "../utils/download";

interface WindowFrameProps {
    personSlug: string;
    futureImage: string;
    isDark: boolean;
    className?: string;
}

export function WindowFrame({ personSlug, futureImage, isDark, className = "" }: WindowFrameProps) {
    return (
        <div className={className}>
            <div
                className="rounded-lg border-2 border-current overflow-hidden transition-all duration-300 mb-4 flex flex-col"
                style={{
                    // transform: "rotate(-1.5deg)",
                    boxShadow: "4px 4px 0px currentColor",
                }}
            >
                {/* Window Top Bar */}
                <div className="bg-current bg-opacity-10 border-b-2 border-current px-4 py-3 flex items-center gap-3 flex-shrink-0">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#FF5F57] dark:bg-opacity-60" />
                        <div className="w-3 h-3 rounded-full bg-[#FEBC2E] dark:bg-opacity-60" />
                        <div className="w-3 h-3 rounded-full bg-[#28C840] dark:bg-opacity-60" />
                    </div>
                    <div className="flex-1 text-center">
                        <div className="inline-block px-4 py-1 rounded bg-transparent">
              <span className="opacity-60" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem" }}>
                future.paf.sk/{personSlug}
              </span>
                        </div>
                    </div>
                </div>

                {/* Image */}
                <div className="aspect-video bg-current bg-opacity-5 flex-shrink-0"
                     style={{ height: 'min(70vh, 950px)' }}>
                    <img
                        src={futureImage}
                        alt="Future vision"
                        className="w-full h-full object-cover object-center block"
                    />
                </div>
            </div>

            {/* Download Button */}
            <button
                onClick={() => downloadFile(futureImage, `future-${personSlug}.jpg`)}
                className="w-full md:w-full px-6 py-3 rounded-lg border-2 flex items-center justify-center gap-2 mx-auto transition-all hover:-translate-y-1 cursor-pointer"
                style={{
                    borderColor: isDark ? "#FAF7F2" : "#1A1A1A",
                    color: isDark ? "#FAF7F2" : "#1A1A1A",
                    boxShadow: isDark
                        ? "3px 3px 0px #FAF7F2"
                        : "3px 3px 0px #1A1A1A",
                }}
            >
                <Download className="w-5 h-5" />
                <span>Stiahnuť fotku</span>
            </button>
        </div>
    );
}