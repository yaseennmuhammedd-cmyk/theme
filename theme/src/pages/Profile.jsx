import { useState, useEffect } from "react";
import {
  UserRound,
  Mail,
  ShieldCheck,
  Edit3,
  Save,
  ArrowLeft,
  Sparkles,
  Camera,
  Check,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext";

const themeStyles = {
  light: {
    page: "bg-[#F7F3EB] text-[#29251F]",
    muted: "text-[#958A78]",
    card: "bg-white border-[#EAE2D4]",
    soft: "bg-[#F8F5EF]",
    input: "bg-[#FBF9F5] border-[#E7DFD1] text-[#29251F] placeholder:text-[#A69C8C]",
    accent: "text-[#A9854E]",
    button: "bg-[#29251F] text-white hover:bg-[#484035]",
    secondary: "border-[#DED5C6] hover:bg-[#F4EFE6]",
    avatar: "bg-[#E8D9BF] text-[#80633B]",
  },
  dark: {
    page: "bg-[#0D1421] text-[#F4F0E8]",
    muted: "text-[#9CA8B8]",
    card: "bg-[#151F30] border-[#29364A]",
    soft: "bg-[#1B293C]",
    input: "bg-[#101A29] border-[#344258] text-white placeholder:text-[#7D899B]",
    accent: "text-[#D6B36A]",
    button: "bg-[#D6B36A] text-[#172033] hover:bg-[#E6C77F]",
    secondary: "border-[#344258] hover:bg-[#253248]",
    avatar: "bg-[#D6B36A] text-[#172033]",
  },
  purple: {
    page: "bg-[#171124] text-[#F5F0FF]",
    muted: "text-[#B0A2C9]",
    card: "bg-[#241B35] border-[#403253]",
    soft: "bg-[#302342]",
    input: "bg-[#1D162B] border-[#49395D] text-white placeholder:text-[#9887B1]",
    accent: "text-[#C5A9F3]",
    button: "bg-[#B99AE8] text-[#211832] hover:bg-[#D0B9F5]",
    secondary: "border-[#49395D] hover:bg-[#352747]",
    avatar: "bg-[#B99AE8] text-[#211832]",
  },
  rose: {
    page: "bg-[#F8E9E9] text-[#38252A]",
    muted: "text-[#987B80]",
    card: "bg-[#FFF9F8] border-[#EED5D6]",
    soft: "bg-[#FCEFEF]",
    input: "bg-white border-[#EBD5D6] text-[#38252A] placeholder:text-[#B69A9E]",
    accent: "text-[#B96F79]",
    button: "bg-[#B96F79] text-white hover:bg-[#A95C67]",
    secondary: "border-[#E7CBCD] hover:bg-[#FCEFEF]",
    avatar: "bg-[#C47D85] text-white",
  },
};

export default function Profile() {
  const { user, updateUser, theme } = useUser();

  const current = themeStyles[theme] || themeStyles.light;

  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    about: user?.about || "",
  });

  useEffect(() => {
    setForm({
      name: user?.name || "",
      email: user?.email || "",
      about: user?.about || "",
    });
  }, [user]);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });

    setSaved(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    updateUser(form);
    setEditing(false);
    setSaved(true);
  };

  const cancelEditing = () => {
    setForm({
      name: user?.name || "",
      email: user?.email || "",
      about: user?.about || "",
    });

    setEditing(false);
    setSaved(false);
  };

  const initials = (user?.name || "Alex Morgan")
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={`min-h-screen space-y-8 transition-colors duration-300 ${current.page}`}>

      {/* Header */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className={`text-xs font-semibold uppercase tracking-[0.25em] ${current.accent}`}>
            Account Management
          </p>

          <h1 className="mt-3 font-serif text-4xl md:text-5xl">
            My Profile<span className={current.accent}>.</span>
          </h1>

          <p className={`mt-3 text-sm ${current.muted}`}>
            Your identity, your information, your space.
          </p>
        </div>

        <Link
          to="/"
          className={`flex w-fit items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition ${current.secondary}`}
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </Link>
      </section>

      {/* Profile Hero */}
      <section className={`overflow-hidden rounded-[28px] border ${current.card}`}>
        <div className={`h-32 ${current.soft}`} />

        <div className="px-6 pb-8 md:px-9">
          <div className="-mt-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className={`flex h-28 w-28 items-center justify-center rounded-[28px] border-4 text-3xl font-semibold shadow-lg ${current.avatar} ${current.card}`}>
              {initials}
            </div>

            {!editing && (
              <button
                type="button"
                onClick={() => {
                  setEditing(true);
                  setSaved(false);
                }}
                className={`flex w-fit items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${current.button}`}
              >
                <Edit3 size={16} />
                Edit Profile
              </button>
            )}
          </div>

          <div className="mt-5">
            <h2 className="font-serif text-3xl">
              {user?.name || "Alex Morgan"}
            </h2>

            <p className={`mt-2 text-sm ${current.muted}`}>
              {user?.email || "alexmorgan@gmail.com"}
            </p>

            <div className={`mt-4 flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold ${current.soft} ${current.accent}`}>
              <ShieldCheck size={15} />
              Verified Personal Account
            </div>
          </div>
        </div>
      </section>

      {/* Profile Details */}
      <section className={`rounded-[28px] border p-6 md:p-8 ${current.card}`}>
        <div className="mb-8 flex items-center gap-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${current.soft} ${current.accent}`}>
            <UserRound size={23} />
          </div>

          <div>
            <h2 className="text-xl font-semibold">Personal Information</h2>
            <p className={`mt-1 text-sm ${current.muted}`}>
              Update your personal details.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className={`mb-2 block text-sm font-medium ${current.muted}`}>
                Full Name
              </label>

              <div className="relative">
                <UserRound
                  size={18}
                  className={`absolute left-4 top-1/2 -translate-y-1/2 ${current.muted}`}
                />

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  disabled={!editing}
                  required
                  className={`w-full rounded-xl border py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#B99A65] disabled:opacity-80 ${current.input}`}
                />
              </div>
            </div>

            <div>
              <label className={`mb-2 block text-sm font-medium ${current.muted}`}>
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className={`absolute left-4 top-1/2 -translate-y-1/2 ${current.muted}`}
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  disabled={!editing}
                  required
                  className={`w-full rounded-xl border py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#B99A65] disabled:opacity-80 ${current.input}`}
                />
              </div>
            </div>
          </div>

          <div>
            <label className={`mb-2 block text-sm font-medium ${current.muted}`}>
              About Me
            </label>

            <textarea
              name="about"
              value={form.about}
              onChange={handleChange}
              disabled={!editing}
              rows={4}
              placeholder="Tell us something about yourself..."
              className={`w-full resize-none rounded-xl border p-4 text-sm leading-7 outline-none transition focus:border-[#B99A65] disabled:opacity-80 ${current.input}`}
            />
          </div>

          {editing && (
            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition ${current.button}`}
              >
                <Save size={17} />
                Save Changes
              </button>

              <button
                type="button"
                onClick={cancelEditing}
                className={`rounded-xl border px-6 py-3 text-sm font-semibold transition ${current.secondary}`}
              >
                Cancel
              </button>
            </div>
          )}

          {saved && (
            <p className={`flex items-center gap-2 text-sm font-medium ${current.accent}`}>
              <Check size={17} />
              Profile updated successfully.
            </p>
          )}
        </form>
      </section>

      {/* Account Overview */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className={`rounded-[24px] border p-6 ${current.card}`}>
          <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${current.soft} ${current.accent}`}>
            <ShieldCheck size={21} />
          </div>

          <h3 className="font-semibold">Account Security</h3>

          <p className={`mt-2 text-sm leading-6 ${current.muted}`}>
            Your personal profile information is stored in your application preferences.
          </p>

          <span className={`mt-5 inline-flex items-center gap-2 text-xs font-semibold ${current.accent}`}>
            <Check size={15} />
            Account Active
          </span>
        </div>

        <div className={`rounded-[24px] border p-6 ${current.card}`}>
          <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${current.soft} ${current.accent}`}>
            <Sparkles size={21} />
          </div>

          <h3 className="font-semibold">Personal Workspace</h3>

          <p className={`mt-2 text-sm leading-6 ${current.muted}`}>
            Your workspace adapts to your selected theme and personal preferences.
          </p>

          <Link
            to="/settings"
            className={`mt-5 inline-flex items-center gap-2 text-xs font-semibold ${current.accent}`}
          >
            Customize Workspace
            <ArrowLeft size={14} className="rotate-180" />
          </Link>
        </div>
      </section>

      <footer className={`border-t pt-6 text-center text-xs tracking-wider ${current.muted}`}>
        ROUGE PRIVATE EDITION · YOUR IDENTITY
      </footer>
    </div>
  );
}