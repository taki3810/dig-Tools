import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    subtitle: "Perfect for getting started",
    price: "$0",
    highlight: false,
    button: "Get Started Free",
    features: ["Access to 10 free tools", "Basic templates", "Community support", "1 project per month"],
  },
  {
    name: "Pro",
    subtitle: "Best for professionals",
    price: "$29",
    highlight: true,
    button: "Start Pro Trial",
    features: ["Access to all premium tools", "Unlimited templates", "Priority support", "Unlimited projects", "Cloud sync", "Advanced analytics"],
  },
  {
    name: "Enterprise",
    subtitle: "For teams and businesses",
    price: "$99",
    highlight: false,
    button: "Contact Sales",
    features: ["Everything in Pro", "Team collaboration", "Custom integrations", "Dedicated support", "SLA guarantee", "Custom branding"],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-white px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h2 className="text-4xl font-black text-gray-900">Simple, Transparent Pricing</h2>
          <p className="mt-4 text-sm text-gray-500">Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={
                plan.highlight
                  ? "relative rounded-2xl bg-gradient-to-b from-purple-600 to-fuchsia-600 p-7 text-white shadow-2xl shadow-purple-200"
                  : "rounded-2xl border border-gray-200 bg-gray-50 p-7"
              }
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-yellow-300 px-4 py-1 text-xs font-bold text-purple-800">
                  Most Popular
                </span>
              )}
              <h3 className="text-lg font-black">{plan.name}</h3>
              <p className={`mt-2 text-sm ${plan.highlight ? "text-white/80" : "text-gray-500"}`}>{plan.subtitle}</p>
              <p className="mt-6 text-4xl font-black">
                {plan.price}<span className={`text-sm font-normal ${plan.highlight ? "text-white/80" : "text-gray-500"}`}>/Month</span>
              </p>
              <ul className={`mt-6 space-y-2 text-sm ${plan.highlight ? "text-white/90" : "text-gray-600"}`}>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={15} className={`mr-2 inline ${plan.highlight ? "" : "text-green-500"}`} />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={
                  plan.highlight
                    ? "mt-8 w-full rounded-full bg-white py-3 text-sm font-bold text-purple-700"
                    : "mt-8 w-full rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 py-3 text-sm font-bold text-white"
                }
              >
                {plan.button}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
