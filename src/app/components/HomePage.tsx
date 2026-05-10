import { Link } from "react-router";
import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

const people = [
  { id: 1, name: "Simona Peložatová", slug: "sima", accentColor: "#E8714A" },
  { id: 2, name: "Paulína Podobová", slug: "paula", accentColor: "#F5C842" },
  { id: 3, name: "Matúš Dráb", slug: "matus", accentColor: "#8DBF8B" },
  { id: 4, name: "Tomáš Marek", slug: "tomas", accentColor: "#6EA8C8" },
  { id: 5, name: "Viktória Nováková", slug: "viki", accentColor: "#D98FB0" },
  { id: 6, name: "Laura Čečehovská", slug: "laura", accentColor: "#C17B5E" },
];

export function HomePage() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: isDark ? "#1A1A1A" : "#FAF7F2",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Theme Toggle */}
      <button
        onClick={() => setIsDark(!isDark)}
        className="fixed top-6 right-6 z-50 w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all hover:-translate-y-1"
        style={{
          borderColor: isDark ? "#FAF7F2" : "#1A1A1A",
          backgroundColor: isDark ? "#252525" : "#FFFFFF",
          color: isDark ? "#FAF7F2" : "#1A1A1A",
          boxShadow: isDark ? "3px 3px 0px #FAF7F2" : "3px 3px 0px #1A1A1A",
        }}
      >
        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1
            className="mb-4"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              color: isDark ? "#FAF7F2" : "#1A1A1A",
            }}
          >
            PAF Radio
          </h1>
          <p
            className="text-xl opacity-80"
            style={{
              color: isDark ? "#FAF7F2" : "#1A1A1A",
            }}
          >
            Promocie 2025
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {people.map((person) => (
            <Link
              key={person.id}
              to={`/${person.slug}`}
              className="group block p-6 rounded-xl border-2 transition-all hover:-translate-y-2 no-underline"
              style={{
                borderColor: isDark ? "#FAF7F2" : "#1A1A1A",
                backgroundColor: isDark ? "#252525" : "#FFFFFF",
                boxShadow: isDark
                  ? "4px 4px 0px #FAF7F2"
                  : "4px 4px 0px #1A1A1A",
              }}
            >
              <div
                className="w-12 h-12 rounded-full mb-4 transition-transform group-hover:scale-110"
                style={{
                  backgroundColor: person.accentColor,
                  border: `2px solid ${isDark ? "#FAF7F2" : "#1A1A1A"}`,
                }}
              />
              <h3
                className="mb-2"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.25rem",
                  color: isDark ? "#FAF7F2" : "#1A1A1A",
                }}
              >
                {person.name}
              </h3>
              <p
                className="opacity-60"
                style={{
                  color: isDark ? "#FAF7F2" : "#1A1A1A",
                }}
              >
                Pozri profil →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
