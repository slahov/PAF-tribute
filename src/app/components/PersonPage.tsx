import { useState, useEffect } from "react";
import { useParams, Navigate, Link } from "react-router";
import { Sun, Moon, Home } from "lucide-react";
import { AudioPlayer } from "./AudioPlayer";
import { WindowFrame } from "./WindowFrame";
import { BackgroundDecorations } from "./BackgroundDecorations";
import {
  WavyDivider,
  DottedDivider,
  StarDoodle,
  CircleDoodle,
  ArrowDoodle,
  CrystalBallIcon,
  CassetteIcon,
  SpeechBubbleIcon,
} from "./Decorations";

interface Person {
  id: number;
  name: string;
  title: string;
  slug: string;
  accentColor: string;
  accentColorSecondary: string;
  audio1Title: string;
  audio2Title: string;
  profilePhoto: string;
  futureImage: string;
  audio1Src: string;
  audio2Src: string;
}

const people: Person[] = [
  {
    id: 1,
    name: "Simona Peložatová",
    title: "Ľudová Diva",
    slug: "sima",
    accentColor: "#E8714A",
    accentColorSecondary: "#F5C842",
    audio1Title: "Moja cesta PAFkom",
    audio2Title: "Pozdravy od kolegov",
    profilePhoto:
        "/sima/images/avatar.webp",
    futureImage:
        "/sima/images/future-self.webp",
    audio1Src:
        "/sima/audio/my-journey.mp3",
    audio2Src:
        "/common/audio/colleagues-messages.mp3",
  },
  {
    id: 2,
    name: "Paulína Podobová",
    title: "Moderátorka Detí",
    slug: "paula",
    accentColor: "#F5C842",
    accentColorSecondary: "#8DBF8B",
    audio1Title: "Moje rozhlasové príbehy",
    audio2Title: "Odkazy od tímu",
    profilePhoto:
        "/paula/images/avatar.webp",
    futureImage:
        "/paula/images/future-self.webp",
    audio1Src:
        "/paula/audio/my-journey.mp3",
    audio2Src:
        "/common/audio/colleagues-messages.mp3",
  },
  {
    id: 3,
    name: "Matúš Dráb",
    title: "Inžinier Káblov",
    slug: "matus",
    accentColor: "#8DBF8B",
    accentColorSecondary: "#6EA8C8",
    audio1Title: "Ako som začal v rádiu",
    audio2Title: "Spomienky kolegov",
    profilePhoto:
        "/matus/images/avatar.webp",
    futureImage:
        "/matus/images/future-self.webp",
    audio1Src:
        "/matus/audio/my-journey.mp3",
    audio2Src:
        "/common/audio/colleagues-messages.mp3",
  },
  {
    id: 4,
    name: "Tomáš Marek",
    title: "Najráčkujúcejší Moderátor",
    slug: "tomas",
    accentColor: "#6EA8C8",
    accentColorSecondary: "#E8714A",
    audio1Title: "Päť rokov v PAF Rádiu",
    audio2Title: "Rozlúčkové pozdravy",
    profilePhoto:
        "/tomas/images/avatar.webp",
    futureImage:
        "/tomas/images/future-self.webp",
    audio1Src:
        "/tomas/audio/my-journey.mp3",
    audio2Src:
        "/common/audio/colleagues-messages.mp3",
  },
  {
    id: 5,
    name: "Viktória Nováková",
    title: "Kráľovná Instagramu",
    slug: "viki",
    accentColor: "#D98FB0",
    accentColorSecondary: "#F5C842",
    audio1Title: "Od prvého dňa po dnes",
    audio2Title: "Poďakovanie a priania",
    profilePhoto:
        "/viki/images/avatar.webp",
    futureImage:
        "/viki/images/future-self.webp",
    audio1Src:
        "/viki/audio/my-journey.mp3",
    audio2Src:
        "/common/audio/colleagues-messages.mp3",
  },
  {
    id: 6,
    name: "Laura Čečehovská",
    title: "Miss Rádia",
    slug: "laura",
    accentColor: "#C17B5E",
    accentColorSecondary: "#8DBF8B",
    audio1Title: "Čo mi rádio dalo",
    audio2Title: "Slová na rozlúčku",
    profilePhoto:
        "/laura/images/avatar.webp",
    futureImage:
        "/laura/images/future-self.webp",
    audio1Src:
        "/laura/audio/my-journey.mp3",
    audio2Src:
        "/common/audio/colleagues-messages.mp3",
  },
];

export function PersonPage() {
  const { slug } = useParams();
  const [isDark, setIsDark] = useState(false);
  const [currentPlayingId, setCurrentPlayingId] = useState<string | null>(null);

  // @ts-ignore
  const person = people.find((p) => p.slug === slug);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  // Reset audio when slug changes
  useEffect(() => {
    setCurrentPlayingId(null);
  }, [slug]);

  const handleAudioPlay = (playerId: string) => {
    setCurrentPlayingId(playerId);
  };

  if (!person) {
    return <Navigate to="/" replace />;
  }

  return (
    <div
      className="min-h-screen transition-colors duration-300 relative"
      style={{
        backgroundColor: isDark ? "#1A1A1A" : "#FAF7F2",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Background Decorations */}
      <BackgroundDecorations
        accentColor={person.accentColor}
        accentColorSecondary={person.accentColorSecondary}
        isDark={isDark}
      />

      {/* Theme Toggle & Home Button */}
      <div className="fixed top-6 right-6 z-50 flex flex-col sm:flex-row items-end sm:items-center gap-3">

        {/* Home Button */}
        <Link
            to="/"
            className="w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all hover:-translate-y-1 no-underline"
            style={{
              borderColor: isDark ? "#FAF7F2" : "#1A1A1A",
              backgroundColor: isDark ? "#252525" : "#FFFFFF",
              color: isDark ? "#FAF7F2" : "#1A1A1A",
              boxShadow: isDark ? "3px 3px 0px #FAF7F2" : "3px 3px 0px #1A1A1A",
            }}
            aria-label="Back to home"
        >
          <Home className="w-5 h-5" />
        </Link>

        {/* Theme Toggle */}
        <button
          onClick={() => setIsDark(!isDark)}
          className="w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all hover:-translate-y-1"
          style={{
            borderColor: isDark ? "#FAF7F2" : "#1A1A1A",
            backgroundColor: isDark ? "#252525" : "#FFFFFF",
            color: isDark ? "#FAF7F2" : "#1A1A1A",
            boxShadow: isDark ? "3px 3px 0px #FAF7F2" : "3px 3px 0px #1A1A1A",
          }}
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-4 py-12 md:py-16 relative z-10">
        {/* Hero Section */}
        <div className="mb-16">
          <div className="mb-8">
            <h1
              className="uppercase tracking-wide opacity-90"
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "1.25rem",
                color: isDark ? "#FAF7F2" : "#1A1A1A",
              }}
            >
              Radio PAF
            </h1>
          </div>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-8 relative">
            {/* Decorative elements */}
            <StarDoodle
              className="absolute -top-4 -right-4 opacity-40"
              color={person.accentColor}
            />
            <CircleDoodle
              className="absolute -bottom-2 -left-2 opacity-30"
              color={person.accentColorSecondary}
            />

            {/* Profile Photo */}
            <div
              className="relative rounded-full border-4 overflow-hidden flex-shrink-0"
              style={{
                width: "160px",
                height: "160px",
                borderColor: isDark ? "#FAF7F2" : "#1A1A1A",
                boxShadow: isDark
                  ? "4px 4px 0px #FAF7F2"
                  : "4px 4px 0px #1A1A1A",
              }}
            >
              <img
                src={person.profilePhoto}
                alt={person.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Name and Title */}
            <div className="flex-1 text-center md:text-left">
              <h2
                className="mb-4"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  color: isDark ? "#FAF7F2" : "#1A1A1A",
                  lineHeight: 1.1,
                }}
              >
                {person.name}
              </h2>
              <div
                className="inline-block px-5 py-2.5 rounded-full border-2 italic transition-all hover:-translate-y-0.5"
                style={{
                  borderColor: person.accentColor,
                  backgroundColor: `${person.accentColor}20`,
                  color: isDark ? "#FAF7F2" : "#1A1A1A",
                  fontWeight: 500,
                  boxShadow: `2px 2px 0px ${person.accentColor}`,
                }}
              >
                {person.title}
              </div>
            </div>

            <ArrowDoodle
              className="absolute -bottom-8 right-12 opacity-30 hidden md:block"
              color={person.accentColor}
            />
          </div>
        </div>

        {/* Wavy Divider */}
        <div className="mb-16">
          <WavyDivider color={person.accentColor} />
        </div>

        {/* Section 1 - Ty o 10 rokov */}
        <section className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <h3
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "2rem",
                color: isDark ? "#FAF7F2" : "#1A1A1A",
              }}
            >
              Ty o 10 rokov
            </h3>
            <CrystalBallIcon color={person.accentColor} />
          </div>

          <WindowFrame
            personSlug={person.slug}
            futureImage={person.futureImage}
            isDark={isDark}
          />
        </section>

        {/* Dotted Divider */}
        <DottedDivider color={person.accentColorSecondary} />

        {/* Section 2 - Tvoja cesta PAFkom */}
        <section
          className="mb-16"
          style={{ color: isDark ? "#FAF7F2" : "#1A1A1A" }}
        >
          <div className="flex items-center gap-3 mb-6">
            <h3
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "2rem",
                color: isDark ? "#FAF7F2" : "#1A1A1A",
              }}
            >
              Tvoja cesta PAFkom
            </h3>
            <CassetteIcon color={person.accentColor} />
          </div>

          <AudioPlayer
            title={person.audio1Title}
            accentColor={person.accentColor}
            audioSrc={person.audio1Src}
            playerId={`person${person.id}-audio1`}
            currentPlayingId={currentPlayingId}
            onPlay={handleAudioPlay}
          />
        </section>

        {/* Section 3 - Odkazy & pozdravy */}
        <section
          className="mb-16"
          style={{ color: isDark ? "#FAF7F2" : "#1A1A1A" }}
        >
          <div className="flex items-center gap-3 mb-6">
            <h3
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "2rem",
                color: isDark ? "#FAF7F2" : "#1A1A1A",
              }}
            >
              Odkazy & pozdravy od kolegov
            </h3>
            <SpeechBubbleIcon color={person.accentColorSecondary} />
          </div>

          <AudioPlayer
            title={person.audio2Title}
            accentColor={person.accentColorSecondary}
            audioSrc={person.audio2Src}
            playerId={`person${person.id}-audio2`}
            currentPlayingId={currentPlayingId}
            onPlay={handleAudioPlay}
          />
        </section>

        {/* Footer */}
        <footer
          className="text-center pt-12 border-t-2"
          style={{ borderColor: isDark ? "#FAF7F230" : "#1A1A1A30" }}
        >
          <div className="flex items-center justify-center gap-2 mb-4 flex-wrap">
            <StarDoodle className="opacity-40" color={person.accentColor} />
            <CircleDoodle
              className="opacity-30"
              color={person.accentColorSecondary}
            />
          </div>
          <p
            className="opacity-60"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 600,
              color: isDark ? "#FAF7F2" : "#1A1A1A",
            }}
          >
            PAF Radio • Promocie 2025
          </p>
        </footer>
      </div>
    </div>
  );
}
