// components/landing/FAQ/FAQ.js
import React from 'react';
import FAQItem from './FAQItem';
import useFAQ from '../../../hooks/useFAQ';  // ← FIXED PATH (changed from ../../ to ../../../)
import './FAQ.css';

function FAQ() {
  const { expandedFaq, toggleFaq } = useFAQ();

  // FAQ data
  const faqData = [
    {
      question: "Is TimeBack a counseling or therapy service?",
      answer: "No. TimeBack offers friendly companionship, not professional therapy or medical advice."
    },
    {
      question: "Who can become a companion on TimeBack?",
      answer: "Anyone aged 18+ with empathy, good communication skills, and a desire to help others can apply to become a companion after our screening process."
    },
    {
      question: "How are matches made between users and companions?",
      answer: "We use a combination of shared interests, personality compatibility, availability, and communication preferences to create meaningful matches between users and companions."
    },
    {
      question: "Can I choose how I want to connect—chat, call, or video?",
      answer: "Yes! You can choose your preferred communication method - text chat, voice calls, or video calls - based on your comfort level and what works best for you."
    }
  ];

  return (
    <section className="faq-section">
      <div className="faq-container">
        <div className="faq-header">
          <p className="faq-subtitle">Some questions you might have</p>
          <h2 className="faq-title">Frequently Asked Questions</h2>
        </div>

        <div className="faq-list">
          {faqData.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isExpanded={expandedFaq === index}
              onToggle={() => toggleFaq(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;