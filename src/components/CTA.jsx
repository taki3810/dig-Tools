export default function CTA() {
  return (
    <section className="bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-20 text-center text-white">
      <h2 className="text-3xl font-black md:text-4xl">Ready To Transform Your Workflow?</h2>
      <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/80">
        Join thousands of professionals who are already using DigiTools to work smarter. Start your free trial today.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a href="#products" className="rounded-full bg-white px-6 py-3 text-sm font-bold text-purple-700">
          Explore Products
        </a>
        <a href="#pricing" className="rounded-full border border-white px-6 py-3 text-sm font-bold text-white">
          View Pricing
        </a>
      </div>
      <p className="mt-5 text-xs text-white/70">14-day free trial • No credit card required • Cancel anytime</p>
    </section>
  );
}
