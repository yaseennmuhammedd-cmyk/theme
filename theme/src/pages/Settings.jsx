import { useState } from "react";
import {
  Palette,
  Sun,
  Moon,
  Sparkles,
  Check,
  RotateCcw,
  UserRound,
  Mail,
  ShieldCheck,
  Save,
  Settings as SettingsIcon,
} from "lucide-react";
import { useUser } from "../context/UserContext";

const themes = [
  {
    id: "light",
    name: "Daylight",
    description: "Clean ivory and champagne",
    icon: Sun,
    preview: "bg-[#F7F3EB]",
    accent: "bg-[#B99A65]",
    border: "border-[#D8C6A3]",
  },
  {
    id: "dark",
    name: "Midnight",
    description: "Deep navy and elegant gold",
    icon: Moon,
    preview: "bg-[#111827]",
    accent: "bg-[#D6B36A]",
    border: "border-[#D6B36A]",
  },
  {
    id: "purple",
    name: "Royal Purple",
    description: "Deep violet and lavender",
    icon: Sparkles,
    preview: "bg-[#211832]",
    accent: "bg-[#B99AE8]",
    border: "border-[#B99AE8]",
  },
  {
    id: "rose",
    name: "Rose Gold",
    description: "Soft blush and rose",
    icon: Palette,
    preview: "bg-[#F8E9E9]",
    accent: "bg-[#C47D85]",
    border: "border-[#C47D85]",
  },
];

const styles = {
  light: {
    page: "bg-[#F7F3EB] text-[#29251F]",
    muted: "text-[#898071]",
    card: "bg-white border-[#EAE2D4]",
    soft: "bg-[#F8F5EF]",
    input: "bg-[#FBF9F5] border-[#E7DFD1] text-[#29251F] placeholder:text-[#A69C8C]",
    accent: "text-[#A9854E]",
    button: "bg-[#29251F] text-white hover:bg-[#484035]",
    secondary: "border-[#DED5C6] text-[#62594D] hover:bg-[#F4EFE6]",
    line: "border-[#EAE2D4]",
    selected: "border-[#B99A65] bg-[#FBF7EF]",
    icon: "bg-[#F4EBDD] text-[#A9854E]",
  },
  dark: {
    page: "bg-[#0D1421] text-[#F4F0E8]",
    muted: "text-[#9CA8B8]",
    card: "bg-[#151F30] border-[#29364A]",
    soft: "bg-[#1B293C]",
    input: "bg-[#101A29] border-[#344258] text-white placeholder:text-[#7D899B]",
    accent: "text-[#D6B36A]",
    button: "bg-[#D6B36A] text-[#172033] hover:bg-[#E6C77F]",
    secondary: "border-[#344258] text-[#D7DFEA] hover:bg-[#253248]",
    line: "border-[#29364A]",
    selected: "border-[#D6B36A] bg-[#202B3C]",
    icon: "bg-[#29364A] text-[#D6B36A]",
  },
  purple: {
    page: "bg-[#171124] text-[#F5F0FF]",
    muted: "text-[#B0A2C9]",
    card: "bg-[#241B35] border-[#403253]",
    soft: "bg-[#302342]",
    input: "bg-[#1D162B] border-[#49395D] text-white placeholder:text-[#9887B1]",
    accent: "text-[#C5A9F3]",
    button: "bg-[#B99AE8] text-[#211832] hover:bg-[#D0B9F5]",
    secondary: "border-[#49395D] text-[#E2D6F5] hover:bg-[#352747]",
    line: "border-[#403253]",
    selected: "border-[#B99AE8] bg-[#302342]",
    icon: "bg-[#392A4D] text-[#C5A9F3]",
  },
  rose: {
    page: "bg-[#F8E9E9] text-[#38252A]",
    muted: "text-[#987B80]",
    card: "bg-[#FFF9F8] border-[#EED5D6]",
    soft: "bg-[#FCEFEF]",
    input: "bg-white border-[#EBD5D6] text-[#38252A] placeholder:text-[#B69A9E]",
    accent: "text-[#B96F79]",
    button: "bg-[#B96F79] text-white hover:bg-[#A95C67]",
    secondary: "border-[#E7CBCD] text-[#87545C] hover:bg-[#FCEFEF]",
    line: "border-[#EED5D6]",
    selected: "border-[#C47D85] bg-[#FCEFEF]",
    icon: "bg-[#F8E1E2] text-[#B96F79]",
  },
};

export default function Settings() {
  const {
    theme,
    setTheme,
    user,
    updateUser,
    resetPreferences,
  } = useUser();

  const currentTheme = styles[theme] || styles.light;

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
    setSaved(false);
  };

  const handleSave = (event) => {
    event.preventDefault();
    updateUser(form);
    setSaved(true);
  };

  const handleReset = () => {
    resetPreferences();

    setForm({
      name: "Alex Morgan",
      email: "alexmorgan@gmail.com",
    });

    setSaved(false);
  };

  return (
    <div className={`min-h-screen ${currentTheme.page} transition-colors duration-300`}>
      <div className="mx-auto max-w-6xl space-y-8">

        {/* Header */}
        <section>
          <div className="mb-3 flex items-center gap-2">
            <SettingsIcon size={16} className={currentTheme.accent} />
            <span className={`text-xs font-semibold uppercase tracking-[0.25em] ${currentTheme.muted}`}>
              Personalization
            </span>
          </div>

          <h1 className="font-serif text-4xl font-medium md:text-5xl">
            Settings<span className={currentTheme.accent}>.</span>
          </h1>

          <p className={`mt-3 max-w-xl text-sm leading-7 ${currentTheme.muted}`}>
            Customize your ROUGE experience. Manage your appearance,
            personal information and application preferences.
          </p>
        </section>

        {/* Appearance */}
        <section className={`rounded-[28px] border p-6 md:p-8 ${currentTheme.card}`}>
          <div className="mb-7 flex items-center gap-4">
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${currentTheme.icon}`}>
              <Palette size={22} />
            </div>

            <div>
              <h2 className="text-xl font-semibold">Appearance</h2>
              <p className={`mt-1 text-sm ${currentTheme.muted}`}>
                Choose the atmosphere of your workspace.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {themes.map((item) => {
              const Icon = item.icon;
              const isSelected = theme === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTheme(item.id);
                    setSaved(false);
                  }}
                  className={`rounded-2xl border-2 p-3 text-left transition-all duration-200 hover:-translate-y-1 ${
                    isSelected
                      ? currentTheme.selected
                      : `${currentTheme.card} hover:border-[#B99A65]`
                  }`}
                >
                  <div className={`relative mb-4 h-24 overflow-hidden rounded-xl ${item.preview}`}>
                    <div className="absolute left-4 top-4 h-3 w-16 rounded-full bg-white/40" />
                    <div className="absolute left-4 top-10 h-2 w-24 rounded-full bg-white/25" />
                    <div className={`absolute bottom-4 right-4 h-9 w-9 rounded-xl ${item.accent}`} />

                    {isSelected && (
                      <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#29251F]">
                        <Check size={16} />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Icon size={17} className={currentTheme.accent} />
                    <span className="font-semibold">{item.name}</span>
                  </div>

                  <p className={`mt-2 text-xs ${currentTheme.muted}`}>
                    {item.description}
                  </p>

                  <div className={`mt-4 text-xs font-semibold ${currentTheme.accent}`}>
                    {isSelected ? "CURRENT THEME" : "SELECT THEME"}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Account information */}
        <section className={`rounded-[28px] border p-6 md:p-8 ${currentTheme.card}`}>
          <div className="mb-7 flex items-center gap-4">
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${currentTheme.icon}`}>
              <UserRound size={22} />
            </div>

            <div>
              <h2 className="text-xl font-semibold">Account Information</h2>
              <p className={`mt-1 text-sm ${currentTheme.muted}`}>
                Manage your personal account details.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            <div>
              <label className={`mb-2 block text-sm font-medium ${currentTheme.muted}`}>
                Full Name
              </label>

              <div className="relative">
                <UserRound
                  size={18}
                  className={`absolute left-4 top-1/2 -translate-y-1/2 ${currentTheme.muted}`}
                />

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className={`w-full rounded-xl border py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#B99A65] ${currentTheme.input}`}
                  placeholder="Enter your name"
                />
              </div>
            </div>

            <div>
              <label className={`mb-2 block text-sm font-medium ${currentTheme.muted}`}>
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className={`absolute left-4 top-1/2 -translate-y-1/2 ${currentTheme.muted}`}
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className={`w-full rounded-xl border py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#B99A65] ${currentTheme.input}`}
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition ${currentTheme.button}`}
              >
                <Save size={17} />
                Save Changes
              </button>

              {saved && (
                <span className={`flex items-center gap-2 text-sm font-medium ${currentTheme.accent}`}>
                  <Check size={17} />
                  Changes saved successfully
                </span>
              )}
            </div>
          </form>
        </section>

        {/* Privacy */}
        <section className={`flex flex-col gap-5 rounded-[28px] border p-6 md:flex-row md:items-center md:justify-between md:p-8 ${currentTheme.card}`}>
          <div className="flex items-center gap-4">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${currentTheme.icon}`}>
              <ShieldCheck size={23} />
            </div>

            <div>
              <h2 className="font-semibold">Privacy & Security</h2>
              <p className={`mt-1 text-sm ${currentTheme.muted}`}>
                Your preferences are managed within this application.
              </p>
            </div>
          </div>

          <span className={`w-fit rounded-full px-4 py-2 text-xs font-semibold ${currentTheme.soft} ${currentTheme.accent}`}>
            PERSONAL ACCOUNT
          </span>
        </section>

        {/* Reset */}
        <section className={`flex flex-col gap-5 rounded-[28px] border p-6 md:flex-row md:items-center md:justify-between md:p-8 ${currentTheme.card}`}>
          <div>
            <h2 className="font-semibold">Reset Preferences</h2>
            <p className={`mt-2 text-sm ${currentTheme.muted}`}>
              Restore the default theme and account information.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className={`inline-flex w-fit items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition ${currentTheme.secondary}`}
          >
            <RotateCcw size={16} />
            Reset All Preferences
          </button>
        </section>

        <div className={`border-t pt-6 text-center text-xs ${currentTheme.line} ${currentTheme.muted}`}>
          ROUGE PRIVATE EDITION · PERSONALIZATION SETTINGS
        </div>

      </div>
    </div>
  );
}