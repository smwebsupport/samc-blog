"use client";

import { useState } from "react";

type FAQ = {
    question: string;
    answer: string;
};

export default function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    if (!faqs || faqs.length === 0) {
        return null;
    }

    return (
        <section className="mt-12 border-t pt-10">
            <h2 className="mb-6 text-3xl font-bold">
                Frequently Asked Questions
            </h2>

            <div className="space-y-3">
                {faqs.map((faq, index) => {
                    const isOpen = openIndex === index;

                    return (
                        <div
                            key={index}
                            className="rounded-lg border"
                        >
                            <button
                                type="button"
                                onClick={() =>
                                    setOpenIndex(isOpen ? null : index)
                                }
                                aria-expanded={isOpen}
                                aria-controls={`faq-answer-${index}`}
                                className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold"
                            >
                                <span>{faq.question}</span>

                                <span
                                    aria-hidden="true"
                                    className="ml-4 text-xl"
                                >
                                    {isOpen ? "−" : "+"}
                                </span>
                            </button>

                            {isOpen && (
                                <div
                                    id={`faq-answer-${index}`}
                                    className="border-t px-5 py-4 text-gray-600"
                                >
                                    <p>{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}