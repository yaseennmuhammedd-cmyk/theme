import { useState } from "react";
import {
  UserRound,
  Mail,
  Save,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";

import { useUser } from "../context/UserContext";

export default function GeneralSettings() {
  const { user, updateUser, resetPreferences, theme } = useUser();

  const isDark = theme === "dark";

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [message, setMessage] = useState("");

  const cardClass = isDark
    ? "border border-white/10 bg-[#202020] text-white"
    : "border border-black/5 bg-white text-[#252525]";

  const inputClass = `mt-2 w-full border px-4 py-3 text-sm outline-none transition focus:border-[#D71920] ${
    isDark
      ? "border-white/10 bg-[#292929] text-white"
      : "border-gray-200 bg-[#F8F5F2] text-[#252525]"
  }`;

  const handleSave = (event) => {
    event.preventDefault();

    updateUser({ name, email });
    setMessage("Your preferences have been saved successfully.");

    setTimeout(() => setMessage(""), 3000);
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all preferences?"
    );

    if (confirmed) {
      resetPreferences();
      setName("Alex Morgan");
      setEmail("alexmorgan@gmail.com");
      setMessage("Your preferences have been reset.");

      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[3px] text-[#D71920]">
          Account preferences
        </p>

        <h2 className="mt-2 text-2xl font-black">
          General Settings
        </h2>

        <p className="mt-2 text-sm opacity-50">
          Manage your account information and preferences.
        </p>
      </div>

      <div className={`${cardClass} p-6 md:p-8`}>
        <div className="mb-7 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center bg-[#FCE4E5] text-[#D71920]">
            <UserRound size={23} />
          </div>

          <div>
            <h3 className="font-bold">Personal Information</h3>
            <p className="mt-1 text-xs opacity-50">
              Update your account details.
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="flex items-center gap-2 text-sm font-bold">
              <UserRound size={16} className="text-[#D71920]" />
              Full Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-bold">
              <Mail size={16} className="text-[#D71920]" />
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#D71920] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#B9151C]"
          >
            <Save size={17} />
            Save Preferences
          </button>
        </form>
      </div>

      <div className={`${cardClass} p-6 md:p-8`}>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#FCE4E5] text-[#D71920]">
              <RotateCcw size={22} />
            </div>

            <div>
              <h3 className="font-bold">Reset Preferences</h3>
              <p className="mt-2 max-w-md text-sm leading-6 opacity-50">
                Restore your account information and appearance settings
                to their default values.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex shrink-0 items-center justify-center gap-2 border border-[#D71920] px-5 py-3 text-sm font-bold text-[#D71920] transition hover:bg-[#D71920] hover:text-white"
          >
            <RotateCcw size={16} />
            Reset All
          </button>
        </div>
      </div>

      {message && (
        <div className="flex items-center gap-3 border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-600">
          <ShieldCheck size={19} />
          {message}
        </div>
      )}

      <div className="flex items-start gap-3 bg-[#FCE4E5] p-5 text-[#252525]">
        <AlertTriangle size={20} className="mt-0.5 shrink-0 text-[#D71920]" />

        <div>
          <h4 className="text-sm font-bold">Important</h4>
          <p className="mt-1 text-xs leading-5 text-gray-600">
            Resetting preferences restores the default theme and
            account information.
          </p>
        </div>
      </div>
    </section>
  );
}