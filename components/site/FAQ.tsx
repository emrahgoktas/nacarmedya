"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/site/Reveal";
import { faqItems } from "@/lib/content/faq";

export function FAQ() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="section" id="sss">
      <Reveal className="section-head">
        <div>
          <div className="section-eyebrow">SSS</div>
          <div className="section-title">Sık sorulan sorular.</div>
        </div>
      </Reveal>

      <div className="faq-list">
        {faqItems.map((faq, index) => {
          const isOpen = active === index;
          const buttonId = `faq-question-${index}`;
          const panelId = `faq-answer-${index}`;
          return (
            <Reveal className="faq-item" key={faq.question}>
              <button
                type="button"
                className="faq-question"
                onClick={() => setActive(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                id={buttonId}
              >
                <span>{faq.question}</span>
                <span className="faq-icon" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
