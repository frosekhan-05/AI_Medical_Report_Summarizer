import React, { useState, useEffect } from 'react';
import { ChevronDown, ThumbsUp, ThumbsDown, MessageSquare, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const highlightText = (text, highlight) => {
  if (!highlight.trim()) {
    return <span>{text}</span>;
  }
  const regex = new RegExp(`(${highlight})`, 'gi');
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <mark key={i} className="bg-warning text-dark px-1 rounded-1">{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
};

const FAQItem = ({ faq, isActive, toggleAccordion, searchTerm, relatedFaqs, onRelatedClick }) => {
  const navigate = useNavigate();
  const [feedbackGiven, setFeedbackGiven] = useState(false);
  const [needsMoreHelp, setNeedsMoreHelp] = useState(false);

  // Track view count when expanded
  useEffect(() => {
    if (isActive) {
      const viewCounts = JSON.parse(localStorage.getItem('faq_views') || '{}');
      viewCounts[faq.id] = (viewCounts[faq.id] || 0) + 1;
      localStorage.setItem('faq_views', JSON.stringify(viewCounts));
    }
  }, [isActive, faq.id]);

  const handleFeedback = (e, isHelpful) => {
    e.stopPropagation();
    setFeedbackGiven(true);
    if (!isHelpful) {
      setNeedsMoreHelp(true);
    }
  };

  return (
    <div className="mb-3 border border-secondary rounded-3 overflow-hidden bg-opacity-10 bg-white shadow-sm">
      <button 
        className="w-100 d-flex justify-content-between align-items-center p-4 bg-transparent border-0 text-light text-start"
        onClick={() => toggleAccordion(faq.id)}
        style={{ cursor: 'pointer' }}
      >
        <span className="fw-semibold fs-5 text-white">{highlightText(faq.question, searchTerm)}</span>
        <ChevronDown 
          size={20} 
          className="text-info flex-shrink-0 ms-3"
          style={{ 
            transform: isActive ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.3s ease'
          }} 
        />
      </button>
      
      <div 
        className="px-4"
        style={{
          maxHeight: isActive ? '1000px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.4s ease, padding 0.4s ease',
          paddingBottom: isActive ? '1.5rem' : '0',
          opacity: isActive ? 1 : 0
        }}
      >
        <div className="mb-4 lh-lg" style={{ fontSize: '1.05rem', color: '#F1F1F1' }}>
          {highlightText(faq.answer, searchTerm)}
        </div>
        
        {/* Related Questions */}
        {relatedFaqs && relatedFaqs.length > 0 && (
          <div className="mb-4 p-3 rounded" style={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}>
            <p className="fw-bold mb-2 small text-uppercase" style={{ letterSpacing: '0.5px', color: '#FFFFFF' }}>
              You may also like:
            </p>
            <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
              {relatedFaqs.map((rel) => (
                <li key={rel.id}>
                  <button 
                    className="btn btn-link p-0 text-decoration-none d-flex align-items-center gap-2"
                    style={{ color: '#22D3EE' }}
                    onClick={() => onRelatedClick(rel.id)}
                  >
                    <ArrowRight size={14} />
                    <span className="text-start">{rel.question}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Feedback Section */}
        <div className="d-flex flex-wrap align-items-center justify-content-between border-top border-secondary pt-3 mt-2 gap-3">
          {!feedbackGiven ? (
            <div className="d-flex align-items-center gap-3">
              <span className="small" style={{ color: '#D1D5DB' }}>Did this answer your question?</span>
              <div className="d-flex gap-2">
                <button 
                  className="btn btn-sm d-flex align-items-center gap-1"
                  style={{ border: '1px solid #22C55E', color: '#22C55E', backgroundColor: 'transparent' }}
                  onClick={(e) => handleFeedback(e, true)}
                >
                  <ThumbsUp size={14} /> Yes
                </button>
                <button 
                  className="btn btn-sm d-flex align-items-center gap-1"
                  style={{ border: '1px solid #EF4444', color: '#EF4444', backgroundColor: 'transparent' }}
                  onClick={(e) => handleFeedback(e, false)}
                >
                  <ThumbsDown size={14} /> No
                </button>
              </div>
            </div>
          ) : (
            <div className="text-success small fw-semibold">
              ✓ Thank you for your feedback!
            </div>
          )}
          
          {needsMoreHelp && (
            <button 
              className="btn btn-sm btn-primary d-flex align-items-center gap-2 animate__animated animate__fadeIn"
              onClick={() => navigate('/chat')}
            >
              <MessageSquare size={14} /> Ask AI Chatbot
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FAQItem;
