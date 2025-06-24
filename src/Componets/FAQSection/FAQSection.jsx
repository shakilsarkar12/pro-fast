import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How does this posture corrector work?",
    answer:
      "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
  },
  {
    question: "Is it suitable for all ages and body types?",
    answer:
      "Yes, posture correctors are designed to be adjustable and comfortable for different age groups and body types.",
  },
  {
    question: "Does it really help with back pain and posture improvement?",
    answer:
      "Many users experience relief from back pain and improved posture with consistent use of posture correctors.",
  },
  {
    question: "Does it have smart features like vibration alerts?",
    answer:
      "Some models include smart features like vibration alerts to notify you when you slouch.",
  },
  {
    question: "How will I be notified when the product is back in stock?",
    answer:
      "You can sign up for restock alerts via email or SMS on the product page.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-5xl mx-auto my-20">
      <h2 className="text-xl md:text-2xl font-bold text-center mb-2">
        Frequently Asked Question (FAQ)
      </h2>
      <p className="text-center text-gray-600 mb-6">
        Enhance posture, mobility, and well-being effortlessly with Posture Pro.
        Achieve proper alignment, reduce pain, and strengthen your body with
        ease!
      </p>

      <div
        data-aos="fade-up"
        data-aos-easing="ease-out-cubic"
        data-aos-duration="1000"
        className="space-y-3"
      >
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`rounded-xl py-4 border ${
              openIndex === index ? "bg-teal-50 border-[#067A87]" : "bg-white"
            }`}
          >
            <button
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center px-4 py-3 font-medium"
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              />
            </button>
            {openIndex === index && (
              <div className="border-t-2 border-dashed border-gray-200  mx-4 py-4 text-sm text-gray-700">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="text-center mt-6">
        <button className="inline-flex items-center gap-2 px-6 py-3 bg-lime-400 text-black font-semibold rounded-md hover:bg-lime-500 transition">
          See More FAQ's
          <span className="bg-black p-1 rounded-full text-white">
            <ChevronDown className="-rotate-45 w-4 h-4" />
          </span>
        </button>
      </div>
    </div>
  );
};

export default FAQSection;
