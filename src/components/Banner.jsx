import { Play, Sparkles } from "lucide-react";
import heroImage from "../assets/hero-digital.svg";

export default function Banner({ setActiveSection }) {
  return (
    <header id="home" className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-sm font-bold text-purple-700">
            <Sparkles size={15} /> New: AI-Powered Tools Available
          </span>

          <h2 className="mt-6 text-5xl font-black leading-tight tracking-tight text-gray-900 md:text-6xl">
            Supercharge Your Digital Workflow
          </h2>

          <p className="mt-5 max-w-lg text-base leading-7 text-gray-500">
            Access premium AI tools, design assets, templates, and productivity software — all in one place. Start creating faster today.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => setActiveSection("products")}
              className="rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-6 py-3 text-sm font-bold text-white transition hover:scale-105"
            >
              Explore Products
            </button>
            <button className="inline-flex items-center gap-2 rounded-full border border-purple-400 px-6 py-3 text-sm font-bold text-purple-700 transition hover:bg-purple-50">
              <Play size={15} /> Watch Demo
            </button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md overflow-hidden rounded-xl bg-gray-100 shadow-soft">
          <img className="h-[420px] w-full object-cover" src={heroImage} alt="Digital workflow dashboard preview" />
        </div>
      </div>
    </header>
  );
}
