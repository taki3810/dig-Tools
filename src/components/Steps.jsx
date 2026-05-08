import { PackageOpen, Rocket, UserRound } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Create Account",
    text: "Sign up for free in seconds. No credit card required to get started.",
    icon: UserRound,
  },
  {
    number: "02",
    title: "Choose Products",
    text: "Browse our catalog and select the tools that fit your needs.",
    icon: PackageOpen,
  },
  {
    number: "03",
    title: "Start Creating",
    text: "Download and start using your premium tools immediately.",
    icon: Rocket,
  },
];

export default function Steps() {
  return (
    <section id="features" className="bg-gray-50 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-4xl font-black text-gray-900">Get Started In 3 Steps</h2>
          <p className="mt-4 text-sm text-gray-500">Start using premium digital tools in minutes, not hours.</p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
                <span className="absolute right-5 top-5 rounded-full bg-purple-600 px-2 py-1 text-xs font-bold text-white">
                  {step.number}
                </span>
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                  <Icon size={34} />
                </div>
                <h3 className="mt-6 text-lg font-black">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-500">{step.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
