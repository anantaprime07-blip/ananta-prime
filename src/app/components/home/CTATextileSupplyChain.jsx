// components/CTAWhiteBackground.jsx

import React from 'react';

// Define your custom colors
const TEXT_COLOR = '#0B0E3C';    // Deep Indigo/Navy for main text
const CTA_COLOR = '#C99A2E';      // Bold Gold/Mustard for the button

const CTAWhiteBackground = () => {
  return (
    // Section Container:
    // Explicitly set to a clean white background
    <section 
      className="py-24 sm:py-32 bg-white" 
      aria-labelledby="cta-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Content Box: Centers all content */}
        <div className="flex flex-col items-center text-center">
          
          {/* CTA Headline:
            - Uses the deep Indigo/Navy color for the primary message
          */}
          <h2 
            id="cta-heading" 
            style={{ color: TEXT_COLOR }} // Apply Deep Indigo color
            className="text-4xl font-bold tracking-tight sm:text-4xl md:text-6xl"
          >
            Ready to transform your textile supply chain?
          </h2>

          {/* Subtext (using a slightly lighter shade of the main text color) */}
          <p 
            className="mt-4 text-lg leading-8 max-w-2xl"
            style={{ color: TEXT_COLOR, opacity: 0.75 }} // Slightly muted Deep Indigo for secondary text
          >
            Partner with us to achieve greater efficiency, sustainability, and transparency across your operations.
          </p>

          {/* Button Container/Action Area */}
          <div className="mt-10">
            <a
              href="/contact" 
              style={{ 
                backgroundColor: CTA_COLOR, // Set background to Gold/Mustard
                color: TEXT_COLOR           // Set text color to Deep Indigo/Navy for high contrast
              }}
              className={`
                inline-flex items-center justify-center 
                px-10 py-4 border border-transparent 
                text-lg font-bold rounded-full shadow-lg 
                transition duration-300 ease-in-out 
                focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-white focus:ring-[#C99A2E]
                transform hover:scale-105 // Subtle hover animation for UX
              `}
              aria-label="Contact Us Today to transform your supply chain"
            >
              Contact Us Today
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTAWhiteBackground;