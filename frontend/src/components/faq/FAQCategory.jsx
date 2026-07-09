import React from 'react';

const FAQCategory = ({ title, icon, children }) => {
  if (!children || (Array.isArray(children) && children.length === 0)) {
    return null;
  }

  return (
    <div className="mb-5 animate__animated animate__fadeIn">
      <div className="d-flex align-items-center gap-3 mb-4 border-bottom border-secondary pb-3">
        <div className="bg-primary bg-opacity-25 text-primary p-2 rounded d-flex align-items-center justify-content-center">
          {icon}
        </div>
        <h3 className="mb-0 text-light fw-bold">{title}</h3>
      </div>
      <div className="accordion-custom">
        {children}
      </div>
    </div>
  );
};

export default FAQCategory;
