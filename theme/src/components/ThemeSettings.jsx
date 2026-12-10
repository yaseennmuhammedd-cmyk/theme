import { Sun, Moon, Check } from "lucide-react";
import { useUser } from "../context/UserContext";

export default function ThemeSettings() {
  const { theme, setTheme } = useUser();

  const isDark = theme === "dark";

  const themes = [
    {
      id: "light",
      title: "Daylight",
      description: "A clean and bright experience.",
      icon: Sun,
      preview: "bg-[#F8F5F2]",
      card: "bg-white",
      text: "text-[#252525]",
    },
    {
      id: "dark",
      title: "After Dark",
      description: "A comfortable dark experience.",
      icon: Moon,
      preview: "bg-[#151515]",
      card: "bg-[#292929]",
      text: "text-white",
    },
  ];

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[3px] text-[#D71920]">
          Appearance
        </p>

        <h2 className="mt-2 text-2xl font-black">
          Choose your theme
        </h2>

        <p className="mt-2 text-sm opacity-50">
          Personalize how ROUGE looks on your screen.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {themes.map((item) => {
          const Icon = item.icon;
          const active = theme === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTheme(item.id)}
              className={`overflow-hidden border-2 text-left transition hover:-translate-y-1 ${
                active
                  ? "border-[#D71920] shadow-lg shadow-red-500/10"
                  : "border-transparent"
              }`}
            >
              <div className={`${item.preview} p-6`}>
                <div className={`${item.card} space-y-4 p-5 shadow-sm`}>
                  <div className="flex items-center justify-between">
                    <div className="h-3 w-1/3 bg-[#D71920]" />
                    <div className="h-7 w-7 rounded-full bg-[#D71920]/15" />
                  </div>

                  <div className="h-2 w-2/3 rounded bg-gray-300" />

                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-14 bg-gray-300/40" />
                    <div className="h-14 bg-gray-300/40" />
                    <div className="h-14 bg-gray-300/40" />
                  </div>

                  <div className="h-2 w-1/2 rounded bg-gray-300" />
                </div>
              </div>

              <div className={`flex items-center justify-between p-5 ${item.card} ${item.text}`}>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center bg-[#FCE4E5] text-[#D71920]">
                    <Icon size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-1 text-xs opacity-50">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full ${
                    active
                      ? "bg-[#D71920] text-white"
                      : "border border-gray-400"
                  }`}
                >
                  {active && <Check size={15} />}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3 border border-[#D71920]/20 bg-[#FCE4E5]/40 p-4 text-[#252525]">
        {isDark ? (
          <Moon size={20} className="text-[#D71920]" />
        ) : (
          <Sun size={20} className="text-[#D71920]" />
        )}

        <p className="text-sm">
          Current theme:{" "}
          <span className="font-bold">
            {isDark ? "After Dark" : "Daylight"}
          </span>
        </p>
      </div>
    </section>
  );
}