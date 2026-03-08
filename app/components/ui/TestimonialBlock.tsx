'use client';

import { CSSProperties } from 'react';
import { VerticalDivider, HorizontalDivider } from './Divider';

interface Testimonial {
  quote: string;
  role: string;
  company: string;
}

interface TestimonialBlockProps {
  testimonials: Testimonial[];
  className?: string;
}

export function TestimonialBlock({
  testimonials,
  className = '',
}: TestimonialBlockProps) {
  const containerStyles: CSSProperties = {
    display: 'flex',
    gap: 0,
  };

  const columnStyles: CSSProperties = {
    flex: 1,
    padding: '0 var(--ds-space-6)',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--ds-space-4)',
  };

  const firstColumnStyles: CSSProperties = {
    ...columnStyles,
    paddingLeft: 0,
  };

  const lastColumnStyles: CSSProperties = {
    ...columnStyles,
    paddingRight: 0,
  };

  const quoteStyles: CSSProperties = {
    fontFamily: 'var(--font-sora)',
    fontWeight: 400,
    fontSize: 'clamp(16px, 1.8vw, 22px)',
    lineHeight: 1.7,
    color: 'var(--ds-fg-85)',
    fontStyle: 'italic',
    margin: 0,
  };

  const authorContainerStyles: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  };

  const roleStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: '13px',
    color: 'var(--ds-fg-45)',
    margin: 0,
  };

  const companyStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 400,
    fontSize: '14px',
    color: 'var(--ds-fg-85)',
    margin: 0,
  };

  return (
    <>
      {/* Desktop: columns with vertical dividers */}
      <div className={`ds-testimonial-block ds-testimonial-block--desktop ${className}`} style={containerStyles}>
        {testimonials.map((testimonial, index) => {
          const isFirst = index === 0;
          const isLast = index === testimonials.length - 1;
          const style = isFirst
            ? firstColumnStyles
            : isLast
            ? lastColumnStyles
            : columnStyles;

          return (
            <div key={index} style={{ display: 'flex', flex: 1 }}>
              <div style={style}>
                <p style={quoteStyles}>"{testimonial.quote}"</p>
                <div style={authorContainerStyles}>
                  <span style={roleStyles}>{testimonial.role}</span>
                  <span style={companyStyles}>{testimonial.company}</span>
                </div>
              </div>
              {!isLast && <VerticalDivider color="var(--ds-fg-15)" />}
            </div>
          );
        })}
      </div>

      {/* Mobile: stacked with horizontal dividers */}
      <div className={`ds-testimonial-block ds-testimonial-block--mobile ${className}`}>
        {testimonials.map((testimonial, index) => (
          <div key={index}>
            <div style={{ padding: 'var(--ds-space-4) 0' }}>
              <p style={quoteStyles}>"{testimonial.quote}"</p>
              <div style={{ ...authorContainerStyles, marginTop: 'var(--ds-space-3)' }}>
                <span style={roleStyles}>{testimonial.role}</span>
                <span style={companyStyles}>{testimonial.company}</span>
              </div>
            </div>
            {index < testimonials.length - 1 && <HorizontalDivider color="var(--ds-fg-15)" />}
          </div>
        ))}
      </div>
    </>
  );
}

// Single testimonial for simpler use cases
interface SingleTestimonialProps {
  quote: string;
  role: string;
  company: string;
  className?: string;
}

export function SingleTestimonial({
  quote,
  role,
  company,
  className = '',
}: SingleTestimonialProps) {
  const quoteStyles: CSSProperties = {
    fontFamily: 'var(--font-sora)',
    fontWeight: 400,
    fontSize: 'clamp(18px, 2.2vw, 28px)',
    lineHeight: 1.7,
    color: 'var(--ds-fg-85)',
    fontStyle: 'italic',
    margin: 0,
    textAlign: 'center',
  };

  const authorContainerStyles: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    marginTop: 'var(--ds-space-4)',
  };

  const roleStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: '13px',
    color: 'var(--ds-fg-45)',
  };

  const companyStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 400,
    fontSize: '15px',
    color: 'var(--ds-fg-85)',
  };

  return (
    <div className={`ds-single-testimonial ${className}`}>
      <p style={quoteStyles}>"{quote}"</p>
      <div style={authorContainerStyles}>
        <span style={roleStyles}>{role}</span>
        <span style={companyStyles}>{company}</span>
      </div>
    </div>
  );
}

export default TestimonialBlock;
