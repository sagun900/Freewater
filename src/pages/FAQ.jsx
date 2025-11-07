import React, { useState, useRef, useEffect } from "react";
import Breadcrumb from "../components/BreadCrumb.jsx";

const faqData = [
  {
    category: "General",
    qas: [
      { question: "How is FreeWater free?", answer: "FreeWater is funded entirely through the ads printed on the bottles and cartons, which cover production, distribution, and donations." },
      { question: "Will you ship FreeWater to me?", answer: "We primarily work with distributors and local partners. Individual shipping may vary depending on your location." },
      { question: "Why aluminum bottles and paper cartons?", answer: "Aluminum and paper are sustainable materials that minimize environmental impact while maintaining product quality." },
      { question: "Why BPA free?", answer: "All bottles are BPA-free to ensure the water is safe for consumption." },
      { question: "What charities do you donate to?", answer: "We donate a portion of proceeds to global clean water initiatives and local charities." },
      { question: "How can I help FreeWater?", answer: "Please help us to spread the word by sharing our project on social media and with your friends and family." },
    ]
  },
  {
    category: "Distribution",
    qas: [
      { question: "How do I distribute FreeWater?", answer: "You can contact us directly to become a distributor." },
      { question: "What are the minimum requirements to be a distributor?", answer: "Requirements include a local business license and a plan for distribution in your area." },
      { question: "Do distributers have to advertise?", answer: "Yes, advertising is part of our model to fund free water." }
    ]
  },
  {
    category: "Advertising",
    qas: [
      { question: "How much does it cost to advertise?", answer: "Costs vary depending on the campaign size and reach." },
      { question: "How long does it take to place an advertising order?", answer: "Typically, orders take 1-2 weeks to process and deploy." },
      { question: "How does FreeWater compare to other advertising mediums?", answer: "FreeWater offers high visibility and engagement by putting your brand directly into consumers’ hands." },
      { question: "How do I advertise?", answer: "Contact our sales team or fill out the inquiry form to get started." },
      { question: "How do I advertise with FreeWater?", answer: "Simply reach out via email or our website, and we will guide you through the process." }
    ]
  },
  {
    category: "Other",
    qas: [
      { question: "Can I use FreeWater as a fundraising tool?", answer: "Yes! FreeWater can be incorporated into fundraising campaigns." },
      { question: "Will you offer other free products in the future?", answer: "We plan to expand our line of free products based on demand." },
      { question: "How do I invest?", answer: "Investment opportunities can be discussed by contacting our team directly." }
    ]
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const refs = useRef({});

  useEffect(() => {
    // Initialize refs for each question
    faqData.forEach((section, secIdx) => {
      section.qas.forEach((_, idx) => {
        refs.current[`${secIdx}-${idx}`] = React.createRef();
      });
    });
  }, []);

  const toggleIndex = (index) => setOpenIndex(openIndex === index ? null : index);

  return (
    <>
      <Breadcrumb path={"FAQ"} />
      <section className="max-w-4xl mx-auto py-16 px-6">
        <h1 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h1>

        {faqData.map((section, secIdx) => (
          <div key={secIdx} className="mb-12">
            <h2 className="text-3xl text-center mb-6 text-gray-800">{section.category}</h2>

            <div className="space-y-4">
              {section.qas.map((item, idx) => {
                const index = `${secIdx}-${idx}`;
                const isOpen = openIndex === index;
                const ref = refs.current[index];

                return (
                  <div key={index} className="border-b-1 border-blue-500">
                    {/* Question */}
                    <button
                      onClick={() => toggleIndex(index)}
                      className="w-full flex justify-between items-center px-6 py-4 focus:outline-none"
                    >
                      <span className="text-gray-800 text-xl">{item.question}</span>
                      <span className="text-black text-xl font-bold transition-all cursor-pointer">
                        {isOpen ? "-" : "+"}
                      </span>
                    </button>

                    {/* Answer with smooth height transition */}
                    <div
                      ref={ref}
                      className="overflow-hidden transition-all duration-500 ease-in-out px-6"
                      style={{ maxHeight: isOpen && ref?.current ? `${ref.current.scrollHeight}px` : "0" }}
                    >
                      <p className="text-gray-700 mt-2">{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </>
  );
};

export default FAQ;
