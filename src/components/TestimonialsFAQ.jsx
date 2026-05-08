const testimonials = [
  {
    name: "Ayesha Rahman",
    role: "Content Creator",
    feedback: "DigiTools helped me prepare content faster and keep my brand materials organized in one place.",
  },
  {
    name: "Tanvir Ahmed",
    role: "Freelance Designer",
    feedback: "The design templates and stock assets are useful for quick client work and social media projects.",
  },
];

const faqs = [
  {
    question: "Can I remove products from the cart?",
    answer: "Yes. Every selected product includes a remove button inside the cart section.",
  },
  {
    question: "What happens after checkout?",
    answer: "The checkout button clears all selected products and resets the navbar cart count to zero.",
  },
];

export default function TestimonialsFAQ() {
  return (
    <section className="bg-gray-50 px-5 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <div id="testimonials">
          <h2 className="text-3xl font-black text-gray-900">What Users Say</h2>
          <div className="mt-6 space-y-4">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <p className="text-sm leading-6 text-gray-600">“{item.feedback}”</p>
                <h3 className="mt-4 font-black text-gray-900">{item.name}</h3>
                <p className="text-sm text-purple-600">{item.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="faq">
          <h2 className="text-3xl font-black text-gray-900">Frequently Asked Questions</h2>
          <div className="mt-6 space-y-4">
            {faqs.map((item) => (
              <div key={item.question} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <h3 className="font-black text-gray-900">{item.question}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
