import React from 'react';
import { Search, X } from 'lucide-react';

const FAQSearch = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="row justify-content-center mb-5">
      <div className="col-md-8 col-lg-6">
        <div className="position-relative">
          <Search 
            className="position-absolute text-muted" 
            style={{ top: '50%', left: '18px', transform: 'translateY(-50%)' }} 
            size={20} 
          />
          <input 
            type="text" 
            className="form-control form-control-lg bg-dark border-secondary text-light shadow-none" 
            placeholder="Search FAQs (e.g., 'privacy', 'upload', 'AI summary')"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '50px', paddingRight: '50px', borderRadius: '50rem' }}
          />
          {searchTerm && (
            <button 
              className="position-absolute bg-transparent border-0 text-muted p-0 d-flex align-items-center justify-content-center"
              style={{ top: '50%', right: '18px', transform: 'translateY(-50%)', cursor: 'pointer' }}
              onClick={() => setSearchTerm('')}
              title="Clear search"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FAQSearch;
