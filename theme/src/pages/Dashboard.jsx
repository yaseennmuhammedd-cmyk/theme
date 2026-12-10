import {
  ArrowUpRight,
  UserRound,
  Palette,
  Settings,
  Gem,
  ShieldCheck,
  Sun,
  Moon,
  Sparkles,
  MoveUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext";

const themeStyles = {
  light: {
    page: "bg-[#F7F3EB] text-[#29251F]",
    muted: "text-[#958A78]",
    card: "bg-white border-[#EAE2D4]",
    soft: "bg-[#F8F5EF]",
    accent: "text-[#A9854E]",
    button: "bg-[#29251F] text-white hover:bg-[#484035]",
    icon: "bg-[#F4EBDD] text-[#A9854E]",
    line: "border-[#EAE2D4]",
  },
  dark: {
    page: "bg-[#0D1421] text-[#F4F0E8]",
    muted: "text-[#9CA8B8]",
    card: "bg-[#151F30] border-[#29364A]",
    soft: "bg-[#1B293C]",
    accent: "text-[#D6B36A]",
    button: "bg-[#D6B36A] text-[#172033] hover:bg-[#E6C77F]",
    icon: "bg-[#29364A] text-[#D6B36A]",
    line: "border-[#29364A]",
  },
  purple: {
    page: "bg-[#171124] text-[#F5F0FF]",
    muted: "text-[#B0A2C9]",
    card: "bg-[#241B35] border-[#403253]",
    soft: "bg-[#302342]",
    accent: "text-[#C5A9F3]",
    button: "bg-[#B99AE8] text-[#211832] hover:bg-[#D0B9F5]",
    icon: "bg-[#392A4D] text-[#C5A9F3]",
    line: "border-[#403253]",
  },
  rose: {
    page: "bg-[#F8E9E9] text-[#38252A]",
    muted: "text-[#987B80]",
    card: "bg-[#FFF9F8] border-[#EED5D6]",
    soft: "bg-[#FCEFEF]",
    accent: "text-[#B96F79]",
    button: "bg-[#B96F79] text-white hover:bg-[#A95C67]",
    icon: "bg-[#F8E1E2] text-[#B96F79]",
    line: "border-[#EED5D6]",
  },
};

const quickLinks = [
  {
    title: "My Profile",
    description: "Manage your personal information",
    icon: UserRound,
    path: "/profile",
  },
  {
    title: "Appearance",
    description: "Personalize your workspace",
    icon: Palette,
    path: "/settings",
  },
  {
    title: "Preferences",
    description: "Manage application settings",
    icon: Settings,
    path: "/settings",
  },
];

export default function Dashboard() {
  const { user, theme, setTheme } = useUser();

  const current = themeStyles[theme] || themeStyles.light;

  const themeNames = {
    light: "Daylight",
    dark: "Midnight",
    purple: "Royal Purple",
    rose: "Rose Gold",
  };

  const nextTheme = () => {
    const themes = ["light", "dark", "purple", "rose"];
    const index = themes.indexOf(theme);
    setTheme(themes[(index + 1) % themes.length]);
  };

  return (
    <div className={`min-h-screen space-y-8 transition-colors duration-300 ${current.page}`}>

      {/* Welcome */}
      <section className={`relative overflow-hidden rounded-[30px] border p-7 md:p-10 lg:p-12 ${current.card}`}>
        <div className="relative z-10 max-w-2xl">
          <span className={`text-xs font-semibold uppercase tracking-[0.3em] ${current.accent}`}>
            Your personal space
          </span>

          <h1 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">
            Welcome back,
            <br />
            {user?.name || "Alex Morgan"}.
          </h1>

          <p className={`mt-5 max-w-lg text-sm leading-7 md:text-base ${current.muted}`}>
            A space designed around you. Personalize your experience,
            manage your preferences and make every detail feel yours.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/profile"
              className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition ${current.button}`}
            >
              Explore Profile
              <ArrowUpRight size={17} />
            </Link>

            <Link
              to="/settings"
              className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition ${current.line}`}
            >
              <Settings size={17} />
              Settings
            </Link>
          </div>
        </div>

        <div className={`absolute -right-12 -top-16 hidden h-80 w-80 items-center justify-center rounded-full border md:flex ${current.line}`}>
          <div className={`flex h-60 w-60 items-center justify-center rounded-full border ${current.line}`}>
            <div className={`flex h-36 w-36 items-center justify-center rounded-full ${current.soft}`}>
              <Gem size={65} strokeWidth={1} className={current.accent} />
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <div className={`rounded-[24px] border p-6 ${current.card}`}>
          <div className="flex items-center justify-between">
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${current.icon}`}>
              <UserRound size={21} />
            </div>
            <ArrowUpRight size={19} className={current.muted} />
          </div>

          <p className={`mt-6 text-sm ${current.muted}`}>Account Status</p>
          <h3 className="mt-2 text-2xl font-semibold">Active</h3>
          <p className={`mt-2 text-xs ${current.accent}`}>Your account is ready</p>
        </div>

        <div className={`rounded-[24px] border p-6 ${current.card}`}>
          <div className="flex items-center justify-between">
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${current.icon}`}>
              <Palette size={21} />
            </div>
            <ArrowUpRight size={19} className={current.muted} />
          </div>

          <p className={`mt-6 text-sm ${current.muted}`}>Current Theme</p>
          <h3 className="mt-2 text-2xl font-semibold">{themeNames[theme]}</h3>
          <p className={`mt-2 text-xs ${current.accent}`}>Personalized appearance</p>
        </div>

        <div className={`rounded-[24px] border p-6 sm:col-span-2 xl:col-span-1 ${current.card}`}>
          <div className="flex items-center justify-between">
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${current.icon}`}>
              <ShieldCheck size={21} />
            </div>
            <ArrowUpRight size={19} className={current.muted} />
          </div>

          <p className={`mt-6 text-sm ${current.muted}`}>Membership</p>
          <h3 className="mt-2 text-2xl font-semibold">Private Edition</h3>
          <p className={`mt-2 text-xs ${current.accent}`}>Your personal workspace</p>
        </div>
      </section>

      {/* Quick Access */}
      <section>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className={`text-xs font-semibold uppercase tracking-[0.25em] ${current.accent}`}>
              Navigate
            </p>
            <h2 className="mt-2 font-serif text-3xl">Quick access</h2>
          </div>

          <span className={`hidden text-xs sm:block ${current.muted}`}>
            Your workspace shortcuts
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {quickLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                key={item.title}
                className={`group rounded-[22px] border p-6 transition-all duration-200 hover:-translate-y-1 ${current.card}`}
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${current.icon}`}>
                    <Icon size={22} />
                  </div>

                  <MoveUpRight
                    size={20}
                    className={`transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 ${current.muted}`}
                  />
                </div>

                <h3 className="mt-6 text-lg font-semibold">{item.title}</h3>
                <p className={`mt-2 text-sm ${current.muted}`}>
                  {item.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Theme */}
      <section className={`rounded-[26px] border p-6 md:p-8 ${current.card}`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles size={18} className={current.accent} />
              <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${current.accent}`}>
                Your atmosphere
              </span>
            </div>

            <h2 className="mt-3 font-serif text-3xl">
              Make it yours.
            </h2>

            <p className={`mt-2 text-sm ${current.muted}`}>
              Change the look and feel of your entire workspace.
            </p>
          </div>

          <button
            type="button"
            onClick={nextTheme}
            className={`inline-flex items-center justify-center gap-3 rounded-xl px-6 py-4 text-sm font-semibold transition ${current.button}`}
          >
            {theme === "dark" ? (
              <Moon size={18} />
            ) : theme === "purple" ? (
              <Sparkles size={18} />
            ) : theme === "rose" ? (
              <Palette size={18} />
            ) : (
              <Sun size={18} />
            )}

            Change Theme
            <ArrowUpRight size={17} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t pt-6 text-center text-xs tracking-wider ${current.line} ${current.muted}`}>
        ROUGE PRIVATE EDITION · YOUR SPACE, YOUR STYLE
      </footer>
    </div>
  );
}