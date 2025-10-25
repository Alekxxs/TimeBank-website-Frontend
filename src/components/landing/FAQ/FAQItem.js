// components/FAQ/FAQItem.js
import React from 'react';

function FAQItem({ question, answer, isExpanded, onToggle }) {
  return (
    <div className={`faq-item ${isExpanded ? 'expanded' : ''}`}>
      <button 
        className="faq-question"
        onClick={onToggle}
      >
        <span>{question}</span>
        <svg 
          className={`faq-icon ${isExpanded ? 'rotated' : ''}`}
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor"
        >
          {isExpanded ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          )}
        </svg>
      </button>
      <div className="faq-answer">
        <p>{answer}</p>
      </div>
    </div>
  );
}

export default FAQItem;