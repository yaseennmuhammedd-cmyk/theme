import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  Settings,
  CircleHelp,
  Gem,
  LogOut,
  Sparkles,
} from "lucide-react";
import { useUser } from "../context/UserContext";

const themeStyles = {
  light: {
    sidebar: "bg-[#FFFCF7] border-[#EAE2D4]",
    text: "text-[#29251F]",
    muted: "text-[#958A78]",
    active: "bg-[#F1E8D8] text-[#947343]",
    hover: "hover:bg-[#F7F3EB]",
    card: "bg-[#F7F1E7] border-[#EAE2D4]",
    accent: "text-[#A9854E]",
    avatar: "bg-[#E8D9BF] text-[#80633B]",
  },
  dark: {
    sidebar: "bg-[#111B2B] border-[#29364A]",
    text: "text-[#F4F0E8]",
    muted: "text-[#9CA8B8]",
    active: "bg-[#29364A] text-[#D6B36A]",
    hover: "hover:bg-[#1B293C]",
    card: "bg-[#1B293C] border-[#344258]",
    accent: "text-[#D6B36A]",
    avatar: "bg-[#D6B36A] text-[#172033]",
  },
  purple: {
    sidebar: "bg-[#211832] border-[#403253]",
    text: "text-[#F5F0FF]",
    muted: "text-[#B0A2C9]",
    active: "bg-[#392A4D] text-[#C5A9F3]",
    hover: "hover:bg-[#302342]",
    card: "bg-[#302342] border-[#49395D]",
    accent: "text-[#C5A9F3]",
    avatar: "bg-[#B99AE8] text-[#211832]",
  },
  rose: {
    sidebar: "bg-[#FFF8F7] border-[#EED5D6]",
    text: "text-[#38252A]",
    muted: "text-[#987B80]",
    active: "bg-[#F8E1E2] text-[#B96F79]",
    hover: "hover:bg-[#FCEFEF]",
    card: "bg-[#FCEFEF] border-[#EBD5D6]",
    accent: "text-[#B96F79]",
    avatar: "bg-[#C47D85] text-white",
  },
};

const navigation = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Profile",
    path: "/profile",
    icon: UserRound,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const { theme, user } = useUser();

  const current = themeStyles[theme] || themeStyles.light;

  return (
    <aside
      className={`fixed left-0 top-0 z-50 hidden h-screen w-[260px] flex-col border-r px-5 py-7 transition-colors duration-300 md:flex ${current.sidebar}`}
    >
      {/* Brand */}
      <NavLink to="/" className="mb-12 flex items-center gap-3 px-2">
        <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${current.avatar}`}>
          <Gem size={23} />
        </div>

        <div>
          <h1 className={`font-serif text-2xl font-bold tracking-[0.12em] ${current.text}`}>
            ROUGE
          </h1>
          <p className={`mt-0.5 text-[9px] font-semibold tracking-[0.3em] ${current.muted}`}>
            PRIVATE EDITION
          </p>
        </div>
      </NavLink>

      {/* Navigation */}
      <div className="mb-4 px-3">
        <p className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${current.muted}`}>
          Workspace
        </p>
      </div>

      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? current.active
                    : `${current.text} ${current.hover}`
                }`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="mt-auto space-y-5">
        {/* Help card */}
        <div className={`rounded-2xl border p-4 ${current.card}`}>
          <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl ${current.active}`}>
            <CircleHelp size={19} />
          </div>

          <h3 className={`text-sm font-semibold ${current.text}`}>
            Need assistance?
          </h3>

          <p className={`mt-2 text-xs leading-5 ${current.muted}`}>
            We're here to help you make the most of your workspace.
          </p>

          <button
            type="button"
            className={`mt-4 flex items-center gap-2 text-xs font-semibold ${current.accent}`}
          >
            <Sparkles size={14} />
            Help center
          </button>
        </div>

        {/* User profile */}
        <div className={`flex items-center gap-3 border-t pt-5 ${theme === "dark" ? "border-[#29364A]" : theme === "purple" ? "border-[#403253]" : theme === "rose" ? "border-[#EED5D6]" : "border-[#EAE2D4]"}`}>
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${current.avatar}`}>
            {(user?.name || "A").charAt(0).toUpperCase()}
          </div>

          <div className="min-w-0 flex-1">
            <p className={`truncate text-sm font-semibold ${current.text}`}>
              {user?.name || "Alex Morgan"}
            </p>

            <p className={`truncate text-xs ${current.muted}`}>
              {user?.email || "alexmorgan@gmail.com"}
            </p>
          </div>

          <LogOut size={17} className={current.muted} />
        </div>
      </div>
    </aside>
  );
}