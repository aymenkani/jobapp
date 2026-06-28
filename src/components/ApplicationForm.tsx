"use client";

import { useState, FC } from 'react';

export const ApplicationForm: FC = () => {
  const [email, setEmail] = useState('');

  return (
    <div className="form-container" style={{ width: '100%', maxWidth: '400px', margin: '0 auto' }}>
      <form 
        action="https://gumroad.com/follow_from_embed_form" 
        method="post" 
        style={{ display: 'flex', gap: '0.75rem', flexDirection: 'column' }}
      >
        <input type="hidden" name="seller_id" value="8461277886488" />
        
        <div style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
          <input 
            type="email" 
            placeholder="Enter your email to apply" 
            name="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              flex: 1,
              padding: '0.875rem 1rem',
              borderRadius: '0.5rem',
              border: '1px solid var(--border-color)',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              color: 'var(--text-primary)',
              fontSize: '1rem',
              fontFamily: 'inherit',
              outline: 'none',
              transition: 'border-color 0.2s',
            }}
            onFocus={(e) => e.currentTarget.style.borderColor = 'var(--accent-primary)'}
            onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
          />
          <button 
            type="submit"
            style={{
              padding: '0.875rem 1.5rem',
              borderRadius: '0.5rem',
              border: 'none',
              backgroundColor: 'var(--accent-primary)',
              color: '#fff',
              fontSize: '1rem',
              fontWeight: 600,
              fontFamily: 'inherit',
              cursor: 'pointer',
              transition: 'background-color 0.2s, transform 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px var(--accent-glow)'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--accent-hover)';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--accent-primary)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Apply Now
          </button>
        </div>
      </form>
    </div>
  );
};
