import { useState } from "react";
import {
  Search,
  Bell,
  Sun,
  Moon,
  Sparkles,
  Menu,
  Palette,
} from "lucide-react";
import { useUser } from "../context/UserContext";

const themeStyles = {
  light: {
    nav: "bg-[#FFFCF7] border-[#EAE2D4]",
    text: "text-[#29251F]",
    muted: "text-[#958A78]",
    input: "bg-[#F7F3EB] border-[#EAE2D4] text-[#29251F] placeholder:text-[#A69C8C]",
    button: "bg-[#F4EBDD] text-[#A9854E] hover:bg-[#EDE0CA]",
    avatar: "bg-[#E8D9BF] text-[#80633B]",
  },
  dark: {
    nav: "bg-[#111B2B] border-[#29364A]",
    text: "text-[#F4F0E8]",
    muted: "text-[#9CA8B8]",
    input: "bg-[#1B293C] border-[#344258] text-white placeholder:text-[#8491A4]",
    button: "bg-[#29364A] text-[#D6B36A] hover:bg-[#344258]",
    avatar: "bg-[#D6B36A] text-[#172033]",
  },
  purple: {
    nav: "bg-[#211832] border-[#403253]",
    text: "text-[#F5F0FF]",
    muted: "text-[#B0A2C9]",
    input: "bg-[#302342] border-[#49395D] text-white placeholder:text-[#9887B1]",
    button: "bg-[#392A4D] text-[#C5A9F3] hover:bg-[#49365F]",
    avatar: "bg-[#B99AE8] text-[#211832]",
  },
  rose: {
    nav: "bg-[#FFF8F7] border-[#EED5D6]",
    text: "text-[#38252A]",
    muted: "text-[#987B80]",
    input: "bg-[#FCEFEF] border-[#EBD5D6] text-[#38252A] placeholder:text-[#B69A9E]",
    button: "bg-[#F8E1E2] text-[#B96F79] hover:bg-[#F2D5D7]",
    avatar: "bg-[#C47D85] text-white",
  },
};

const themeOrder = ["light", "dark", "purple", "rose"];

const themeIcons = {
  light: Sun,
  dark: Moon,
  purple: Sparkles,
  rose: Palette,
};

export default function Navbar() {
  const { theme, setTheme, user } = useUser();
  const [search, setSearch] = useState("");

  const current = themeStyles[theme] || themeStyles.light;
  const ThemeIcon = themeIcons[theme] || Sun;

  const changeTheme = () => {
    const currentIndex = themeOrder.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themeOrder.length;

    setTheme(themeOrder[nextIndex]);
  };

  return (
    <header
      className={`sticky top-0 z-40 flex h-[85px] items-center justify-between gap-4 border-b px-5 transition-colors duration-300 md:px-8 lg:px-10 ${current.nav}`}
    >
      {/* Mobile menu icon */}
      <button
        type="button"
        className={`rounded-xl p-2 transition hover:opacity-70 md:hidden ${current.text}`}
        aria-label="Menu"
      >
        <Menu size={22} />
      </button>

      {/* Page title */}
      <div className="hidden min-w-[150px] md:block">
        <p className={`text-[10px] font-semibold uppercase tracking-[0.25em] ${current.muted}`}>
          ROUGE / PRIVATE EDITION
        </p>
        <p className={`mt-1 text-sm font-medium ${current.text}`}>
          Your personal workspace
        </p>
      </div>

      {/* Search */}
      <div className="relative mx-auto w-full max-w-[360px]">
        <Search
          size={18}
          className={`absolute left-4 top-1/2 -translate-y-1/2 ${current.muted}`}
        />

        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search anything..."
          className={`w-full rounded-xl border py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#B99A65] ${current.input}`}
        />
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={changeTheme}
          title={`Current theme: ${theme}. Click to change theme.`}
          className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${current.button}`}
        >
          <ThemeIcon size={19} />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition ${current.button}`}
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        <div className={`hidden h-10 w-px sm:block ${theme === "dark" ? "bg-[#344258]" : theme === "purple" ? "bg-[#49395D]" : theme === "rose" ? "bg-[#EBD5D6]" : "bg-[#EAE2D4]"}`} />

        {/* User */}
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${current.avatar}`}>
            {(user?.name || "A").charAt(0).toUpperCase()}
          </div>

          <div className="hidden lg:block">
            <p className={`text-sm font-semibold ${current.text}`}>
              {user?.name || "Alex Morgan"}
            </p>
            <p className={`mt-0.5 text-xs ${current.muted}`}>
              Premium Member
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}