'use client';

import { useState, CSSProperties } from 'react';
import Button, { PlayIcon } from '../components/ui/Button';
import { FeatureCard, InfoCard, AbstractVisual } from '../components/ui/Card';
import { Divider, HorizontalDivider, VerticalDivider } from '../components/ui/Divider';
import GridWithDividers from '../components/ui/GridWithDividers';
import TestimonialBlock, { SingleTestimonial } from '../components/ui/TestimonialBlock';
import Timeline from '../components/ui/Timeline';
import { Input, Textarea } from '../components/ui/Input';
import Select from '../components/ui/Select';
import Modal from '../components/ui/Modal';
import Badge from '../components/ui/Badge';
import Tabs from '../components/ui/Tabs';
import Accordion from '../components/ui/Accordion';
import Tooltip from '../components/ui/Tooltip';

export default function DesignSystemPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const pageStyles: CSSProperties = {
    minHeight: '100vh',
    background: 'var(--ds-bg)',
    padding: 'clamp(40px, 8vw, 120px) clamp(20px, 5vw, 80px)',
  };

  const containerStyles: CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const heroStyles: CSSProperties = {
    marginBottom: 'var(--ds-space-12)',
  };

  const heroTitleStyles: CSSProperties = {
    fontFamily: 'var(--font-sora)',
    fontWeight: 800,
    fontSize: 'clamp(48px, 8vw, 96px)',
    letterSpacing: '-0.03em',
    color: 'var(--ds-fg-100)',
    margin: 0,
    marginBottom: 'var(--ds-space-3)',
  };

  const heroSubtitleStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: 'clamp(16px, 1.5vw, 20px)',
    color: 'var(--ds-fg-45)',
    margin: 0,
    maxWidth: '600px',
    lineHeight: 1.7,
  };

  const sectionStyles: CSSProperties = {
    marginBottom: 'var(--ds-space-12)',
  };

  const sectionTitleStyles: CSSProperties = {
    fontFamily: 'var(--font-sora)',
    fontWeight: 700,
    fontSize: 'clamp(24px, 3vw, 36px)',
    color: 'var(--ds-fg-100)',
    margin: 0,
    marginBottom: 'var(--ds-space-2)',
  };

  const sectionDescStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: '15px',
    color: 'var(--ds-fg-45)',
    margin: 0,
    marginBottom: 'var(--ds-space-5)',
  };

  const swatchRowStyles: CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 'var(--ds-space-2)',
    marginBottom: 'var(--ds-space-4)',
  };

  const buttonRowStyles: CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 'var(--ds-space-3)',
    marginBottom: 'var(--ds-space-4)',
  };

  const cardGridStyles: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: 'var(--ds-space-6)',
  };

  const spacingDemoStyles: CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 'var(--ds-space-2)',
    alignItems: 'flex-end',
  };

  const formGridStyles: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 'var(--ds-space-4)',
    maxWidth: '600px',
  };

  // Sample data
  const testimonials = [
    {
      quote: 'Working with this team was transformative for our brand.',
      role: 'Creative Director',
      company: 'Acme Studios',
    },
    {
      quote: 'The attention to detail exceeded all expectations.',
      role: 'Product Lead',
      company: 'TechFlow Inc',
    },
    {
      quote: 'A true partner in bringing our vision to life.',
      role: 'Founder',
      company: 'Startup Labs',
    },
  ];

  const timelineItems = [
    { year: '2020', title: 'Founded', company: 'Studio Launch', description: 'Started the journey' },
    { year: '2021', title: 'First Major Project', company: 'Client Work', description: 'Built the foundation' },
    { year: '2022', title: 'Team Growth', company: 'Expansion', description: 'Scaled to 10 people' },
    { year: '2023', title: 'Award Win', company: 'Recognition', description: 'Design excellence' },
    { year: '2024', title: 'Global Reach', company: 'International', description: 'Clients worldwide' },
  ];

  const tabsData = [
    { id: 'overview', label: 'Overview', content: <p style={{ color: 'var(--ds-fg-60)' }}>This is the overview content. It provides a high-level summary.</p> },
    { id: 'details', label: 'Details', content: <p style={{ color: 'var(--ds-fg-60)' }}>Here are the detailed specifications and information.</p> },
    { id: 'specs', label: 'Specs', content: <p style={{ color: 'var(--ds-fg-60)' }}>Technical specifications and requirements listed here.</p> },
  ];

  const accordionItems = [
    { id: '1', title: 'What services do you offer?', content: 'We offer comprehensive design services including brand identity, web design, and digital experiences.' },
    { id: '2', title: 'What is your process?', content: 'Our process includes discovery, strategy, design, and implementation phases with continuous collaboration.' },
    { id: '3', title: 'How long does a project take?', content: 'Project timelines vary based on scope, typically ranging from 4-12 weeks for most engagements.' },
  ];

  const selectOptions = [
    { value: 'option1', label: 'Option One' },
    { value: 'option2', label: 'Option Two' },
    { value: 'option3', label: 'Option Three' },
  ];

  return (
    <div style={pageStyles}>
      <div style={containerStyles}>
        {/* Hero */}
        <section style={heroStyles}>
          <h1 style={heroTitleStyles}>Design System</h1>
          <p style={heroSubtitleStyles}>
            A comprehensive collection of components, tokens, and patterns for building
            consistent, beautiful interfaces.
          </p>
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Colors */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Colors</h2>
          <p style={sectionDescStyles}>Opacity-based foreground colors on pure black background</p>
          <div style={swatchRowStyles}>
            <ColorSwatch label="fg-100" color="var(--ds-fg-100)" />
            <ColorSwatch label="fg-85" color="var(--ds-fg-85)" />
            <ColorSwatch label="fg-60" color="var(--ds-fg-60)" />
            <ColorSwatch label="fg-45" color="var(--ds-fg-45)" />
            <ColorSwatch label="fg-30" color="var(--ds-fg-30)" />
            <ColorSwatch label="fg-15" color="var(--ds-fg-15)" />
            <ColorSwatch label="fg-08" color="var(--ds-fg-08)" />
            <ColorSwatch label="fg-04" color="var(--ds-fg-04)" />
          </div>
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Typography */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Typography</h2>
          <p style={sectionDescStyles}>Sora for headlines, Ubuntu Light for body</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ds-space-4)' }}>
            <TypeSample label="Display" font="Sora 800" size="clamp(48px, 8vw, 96px)" />
            <TypeSample label="H1" font="Sora 700" size="clamp(36px, 5vw, 64px)" />
            <TypeSample label="H2" font="Sora 600" size="clamp(24px, 3vw, 40px)" />
            <TypeSample label="H3" font="Sora 600" size="clamp(18px, 1.5vw, 24px)" />
            <TypeSample label="Body" font="Ubuntu 300" size="clamp(15px, 1.2vw, 18px)" isBody />
            <TypeSample label="Small" font="Ubuntu 300" size="clamp(13px, 1vw, 15px)" isBody />
            <TypeSample label="Caption" font="Ubuntu 300" size="11px" isBody isCaption />
          </div>
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Spacing */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Spacing</h2>
          <p style={sectionDescStyles}>8px base scale with common multiples</p>
          <div style={spacingDemoStyles}>
            <SpacingBlock size={8} label="1" />
            <SpacingBlock size={16} label="2" />
            <SpacingBlock size={24} label="3" />
            <SpacingBlock size={32} label="4" />
            <SpacingBlock size={40} label="5" />
            <SpacingBlock size={48} label="6" />
            <SpacingBlock size={64} label="8" />
            <SpacingBlock size={80} label="10" />
          </div>
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Buttons */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Buttons</h2>
          <p style={sectionDescStyles}>Rounded and straight-edge button variants</p>

          <div style={{ marginBottom: 'var(--ds-space-4)' }}>
            <span style={{ ...sectionDescStyles, fontSize: '13px', marginBottom: 'var(--ds-space-2)', display: 'block' }}>Primary (Pill / Rounded)</span>
            <div style={buttonRowStyles}>
              <Button variant="primary" size="sm">Small</Button>
              <Button variant="primary" size="md">Medium</Button>
              <Button variant="primary" size="lg">Large</Button>
              <Button variant="primary" icon={<PlayIcon />}>Learn more</Button>
            </div>
          </div>

          <div style={{ marginBottom: 'var(--ds-space-4)' }}>
            <span style={{ ...sectionDescStyles, fontSize: '13px', marginBottom: 'var(--ds-space-2)', display: 'block' }}>Secondary (Straight Edge)</span>
            <div style={buttonRowStyles}>
              <Button variant="secondary" size="sm">Small</Button>
              <Button variant="secondary" size="md">Medium</Button>
              <Button variant="secondary" size="lg">Large</Button>
              <Button variant="secondary" icon={<PlayIcon />}>Learn more</Button>
            </div>
          </div>

          <div style={{ marginBottom: 'var(--ds-space-4)' }}>
            <span style={{ ...sectionDescStyles, fontSize: '13px', marginBottom: 'var(--ds-space-2)', display: 'block' }}>Ghost</span>
            <div style={buttonRowStyles}>
              <Button variant="ghost" size="sm">Small</Button>
              <Button variant="ghost" size="md">Medium</Button>
              <Button variant="ghost" size="lg">Large</Button>
            </div>
          </div>

          <div style={{ marginBottom: 'var(--ds-space-4)' }}>
            <span style={{ ...sectionDescStyles, fontSize: '13px', marginBottom: 'var(--ds-space-2)', display: 'block' }}>Icon (Rounded)</span>
            <div style={buttonRowStyles}>
              <Button variant="icon" size="sm"><ArrowIcon /></Button>
              <Button variant="icon" size="md"><ArrowIcon /></Button>
              <Button variant="icon" size="lg"><ArrowIcon /></Button>
            </div>
          </div>

          <div>
            <span style={{ ...sectionDescStyles, fontSize: '13px', marginBottom: 'var(--ds-space-2)', display: 'block' }}>Icon (Square)</span>
            <div style={buttonRowStyles}>
              <Button variant="icon-square" size="sm"><ArrowIcon /></Button>
              <Button variant="icon-square" size="md"><ArrowIcon /></Button>
              <Button variant="icon-square" size="lg"><ArrowIcon /></Button>
            </div>
          </div>
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Cards */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Cards</h2>
          <p style={sectionDescStyles}>Feature cards float on black; info cards have subtle borders</p>

          <div style={{ marginBottom: 'var(--ds-space-6)' }}>
            <span style={{ ...sectionDescStyles, fontSize: '13px', marginBottom: 'var(--ds-space-3)', display: 'block' }}>Feature Card</span>
            <div style={{ maxWidth: '400px' }}>
              <FeatureCard
                visual={<AbstractVisual variant={1} />}
                visualHeight={220}
                title="Project Name"
                subtitle="Brand Identity"
                description="A comprehensive rebrand for a leading tech company."
              />
            </div>
          </div>

          <div>
            <span style={{ ...sectionDescStyles, fontSize: '13px', marginBottom: 'var(--ds-space-3)', display: 'block' }}>Info Cards</span>
            <div style={cardGridStyles}>
              <InfoCard
                icon={<StarIcon />}
                title="Quality First"
                description="We obsess over every detail to deliver exceptional work."
              />
              <InfoCard
                icon={<LightningIcon />}
                title="Fast Delivery"
                description="Efficient processes without compromising quality."
              />
              <InfoCard
                icon={<HeartIcon />}
                title="Client Focused"
                description="Your success is our primary measure of achievement."
              />
            </div>
          </div>
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Dividers */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Dividers</h2>
          <p style={sectionDescStyles}>Horizontal and vertical separators</p>

          <div style={{ marginBottom: 'var(--ds-space-4)' }}>
            <span style={{ ...sectionDescStyles, fontSize: '13px', marginBottom: 'var(--ds-space-2)', display: 'block' }}>Horizontal</span>
            <HorizontalDivider />
          </div>

          <div>
            <span style={{ ...sectionDescStyles, fontSize: '13px', marginBottom: 'var(--ds-space-2)', display: 'block' }}>Vertical (in flex container)</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--ds-space-4)', height: '60px' }}>
              <span style={{ color: 'var(--ds-fg-60)' }}>Item 1</span>
              <VerticalDivider />
              <span style={{ color: 'var(--ds-fg-60)' }}>Item 2</span>
              <VerticalDivider />
              <span style={{ color: 'var(--ds-fg-60)' }}>Item 3</span>
            </div>
          </div>
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Grid with Dividers */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Grid with Dividers</h2>
          <p style={sectionDescStyles}>Columns separated by vertical dividers</p>
          <GridWithDividers columns={3}>
            <div>
              <h4 style={{ fontFamily: 'var(--font-sora)', fontWeight: 600, color: 'var(--ds-fg-100)', margin: 0, marginBottom: 'var(--ds-space-2)' }}>Column One</h4>
              <p style={{ fontFamily: 'var(--font-ubuntu)', fontWeight: 300, color: 'var(--ds-fg-60)', margin: 0, lineHeight: 1.7 }}>Content for the first column goes here with supporting text.</p>
            </div>
            <div>
              <h4 style={{ fontFamily: 'var(--font-sora)', fontWeight: 600, color: 'var(--ds-fg-100)', margin: 0, marginBottom: 'var(--ds-space-2)' }}>Column Two</h4>
              <p style={{ fontFamily: 'var(--font-ubuntu)', fontWeight: 300, color: 'var(--ds-fg-60)', margin: 0, lineHeight: 1.7 }}>Content for the second column goes here with supporting text.</p>
            </div>
            <div>
              <h4 style={{ fontFamily: 'var(--font-sora)', fontWeight: 600, color: 'var(--ds-fg-100)', margin: 0, marginBottom: 'var(--ds-space-2)' }}>Column Three</h4>
              <p style={{ fontFamily: 'var(--font-ubuntu)', fontWeight: 300, color: 'var(--ds-fg-60)', margin: 0, lineHeight: 1.7 }}>Content for the third column goes here with supporting text.</p>
            </div>
          </GridWithDividers>
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Testimonials */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Testimonials</h2>
          <p style={sectionDescStyles}>Clean text columns with vertical dividers</p>
          <TestimonialBlock testimonials={testimonials} />
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Timeline */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Timeline</h2>
          <p style={sectionDescStyles}>Horizontal on desktop, vertical on mobile</p>
          <Timeline items={timelineItems} />
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Form Inputs */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Form Inputs</h2>
          <p style={sectionDescStyles}>Minimal border-bottom style inputs</p>
          <div style={formGridStyles}>
            <Input label="Name" placeholder="Enter your name" />
            <Input label="Email" type="email" placeholder="you@example.com" />
            <Select label="Topic" options={selectOptions} placeholder="Select a topic" />
          </div>
          <div style={{ maxWidth: '600px', marginTop: 'var(--ds-space-4)' }}>
            <Textarea label="Message" placeholder="Tell us about your project..." />
          </div>
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Modal */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Modal</h2>
          <p style={sectionDescStyles}>Dialog overlay with backdrop blur</p>
          <Button variant="primary" onClick={() => setIsModalOpen(true)}>
            Open Modal
          </Button>
          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            title="Modal Title"
          >
            <p>This is the modal content. It can contain any React components or text.</p>
            <p style={{ marginTop: 'var(--ds-space-3)' }}>Press Escape or click outside to close.</p>
          </Modal>
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Badges */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Badges</h2>
          <p style={sectionDescStyles}>Label pills for tags and categories</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--ds-space-2)' }}>
            <Badge>Default</Badge>
            <Badge>Design</Badge>
            <Badge>Development</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="outline">Strategy</Badge>
          </div>
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Tabs */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Tabs</h2>
          <p style={sectionDescStyles}>Tab navigation with underline indicator</p>
          <div style={{ maxWidth: '500px' }}>
            <Tabs tabs={tabsData} />
          </div>
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Accordion */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Accordion</h2>
          <p style={sectionDescStyles}>Expandable sections for FAQs and details</p>
          <div style={{ maxWidth: '600px' }}>
            <Accordion items={accordionItems} />
          </div>
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Tooltip */}
        <section style={sectionStyles}>
          <h2 style={sectionTitleStyles}>Tooltip</h2>
          <p style={sectionDescStyles}>Hover tooltips with position variants</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--ds-space-6)', padding: 'var(--ds-space-6) 0' }}>
            <Tooltip content="Tooltip on top" position="top">
              <Button variant="ghost">Hover (Top)</Button>
            </Tooltip>
            <Tooltip content="Tooltip on bottom" position="bottom">
              <Button variant="ghost">Hover (Bottom)</Button>
            </Tooltip>
            <Tooltip content="Tooltip on left" position="left">
              <Button variant="ghost">Hover (Left)</Button>
            </Tooltip>
            <Tooltip content="Tooltip on right" position="right">
              <Button variant="ghost">Hover (Right)</Button>
            </Tooltip>
          </div>
        </section>

        <HorizontalDivider spacing="var(--ds-space-8)" />

        {/* Footer */}
        <footer style={{ textAlign: 'center', padding: 'var(--ds-space-6) 0' }}>
          <p style={{ fontFamily: 'var(--font-ubuntu)', fontWeight: 300, fontSize: '13px', color: 'var(--ds-fg-30)' }}>
            Design System v1.0
          </p>
        </footer>
      </div>
    </div>
  );
}

// Helper Components for the showcase

function ColorSwatch({ label, color }: { label: string; color: string }) {
  const swatchStyles: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
  };

  const colorBoxStyles: CSSProperties = {
    width: '80px',
    height: '80px',
    borderRadius: 'var(--ds-radius-md)',
    background: color,
    border: '1px solid var(--ds-fg-08)',
  };

  const labelStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: '11px',
    color: 'var(--ds-fg-45)',
  };

  return (
    <div style={swatchStyles}>
      <div style={colorBoxStyles} />
      <span style={labelStyles}>{label}</span>
    </div>
  );
}

function TypeSample({ label, font, size, isBody = false, isCaption = false }: { label: string; font: string; size: string; isBody?: boolean; isCaption?: boolean }) {
  const containerStyles: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  };

  const sampleStyles: CSSProperties = {
    fontFamily: isBody ? 'var(--font-ubuntu)' : 'var(--font-sora)',
    fontWeight: isBody ? 300 : (font.includes('800') ? 800 : font.includes('700') ? 700 : 600),
    fontSize: size,
    letterSpacing: isCaption ? '0.15em' : isBody ? 0 : '-0.02em',
    textTransform: isCaption ? 'uppercase' : 'none',
    color: 'var(--ds-fg-100)',
    margin: 0,
  };

  const metaStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: '11px',
    color: 'var(--ds-fg-30)',
  };

  return (
    <div style={containerStyles}>
      <span style={metaStyles}>{label} — {font} — {size}</span>
      <p style={sampleStyles}>The quick brown fox</p>
    </div>
  );
}

function SpacingBlock({ size, label }: { size: number; label: string }) {
  const blockStyles: CSSProperties = {
    width: `${size}px`,
    height: `${size}px`,
    background: 'var(--ds-fg-15)',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const labelStyles: CSSProperties = {
    fontFamily: 'var(--font-ubuntu)',
    fontWeight: 300,
    fontSize: '10px',
    color: 'var(--ds-fg-60)',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
      <div style={blockStyles}>
        {size >= 32 && <span style={labelStyles}>{size}px</span>}
      </div>
      <span style={{ fontFamily: 'var(--font-ubuntu)', fontWeight: 300, fontSize: '10px', color: 'var(--ds-fg-30)' }}>
        {label}
      </span>
    </div>
  );
}

// Icons
function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 1L12.39 6.26L18 7.27L14 11.14L14.76 17L10 14.27L5.24 17L6 11.14L2 7.27L7.61 6.26L10 1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LightningIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M11 1L3 12H10L9 19L17 8H10L11 1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M17.5 6.5C17.5 4.29 15.71 2.5 13.5 2.5C11.91 2.5 10.53 3.44 10 4.77C9.47 3.44 8.09 2.5 6.5 2.5C4.29 2.5 2.5 4.29 2.5 6.5C2.5 11.5 10 16.5 10 16.5C10 16.5 17.5 11.5 17.5 6.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
