// hooks/useFAQ.js
import { useState } from 'react';

function useFAQ() {
  // Keep track of which FAQ is open - start with the first one expanded
  const [expandedFaq, setExpandedFaq] = useState(0);

  // Toggle FAQ sections open/closed
  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? -1 : index);
  };

  return {
    expandedFaq,
    toggleFaq
  };
}

export default useFAQ;