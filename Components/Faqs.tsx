import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

function Faqs() {
  const faqs = [
    {
      question: "I am not a Parul University Student. Can I attend the event?",
      answer: "Yes, this event is open for all university students.",
    },
    {
      question:
        "Can non-IT students like MBA or BBA attend the event? What about working professionals or recent graduates?",
      answer:
        "Absolutely! The event is open to all whether you’re a student from any field, a working professional, or a recent graduate interested in technology and innovation.",
    },
    {
      question:
        "I am a 1st year Parul University student and don’t have a Parul University email. Can I still book my pass?",
      answer:
        "Yes, you can book your pass using your personal email ID. Just make sure you correctly mention your enrollment number and other required details in the registration form.",
    },
    {
      question: "Do I need to bring any ID proof on the event day?",
      answer:
        "Yes, please carry your valid college or government-issued ID card for verification during entry.",
    },
    {
      question: "Will I receive a participation certificate?",
      answer:
        "Yes! All registered participants who attend the event will receive a digital participation certificate from AWS Cloud Club Parul University and a Credly badge from AWS Cloud Clubs.",
    },
    {
      question: "What if I can’t attend the event after booking my pass?",
      answer: "Once booked, passes are non-refundable or transferable.",
    },
    {
      question: "Will there be meals or refreshments at the venue?",
      answer:
        "Yes, all ticket categories include premium meals, refreshments, and swags as part of the event experience.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faqs"
      className="bg-[#FFFDF8] py-16 px-6 md:px-20 text-[#1C1C1C]"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
        Frequently Asked Questions
      </h2>
      <p className="text-center text-gray-600 mb-12">
        Got questions? We’ve got answers to help you plan your AWS Student
        Community Day experience.
      </p>

      <div className="max-w-4xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-xl bg-white transition-all hover:shadow-md"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center p-5 text-left focus:outline-none"
            >
              <h3 className="font-semibold text-lg text-[#FF9900]">
                Q. {faq.question}
              </h3>
              <span
                className={`text-[#FF9900] text-lg transition-transform duration-300 ${
                  openIndex === index ? "rotate-180" : "rotate-0"
                }`}
              >
                {openIndex === index ? <FaMinus /> : <FaPlus />}
              </span>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === index ? "max-h-40 opacity-100 p-5 pt-0" : "max-h-0 opacity-0"
              }`}
            >
              <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Faqs;
