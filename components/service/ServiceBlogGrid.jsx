'use client';

import { useTranslations, useLocale } from 'next-intl';
import { klasaH2 } from '@/lib/klasaH1';
import Image from 'next/image';
import { Reveal, RevealStagger, RevealItem } from '@/components/ScrollReveal';

export default function ServiceBlogGrid({ tag, title, subtitle, heroItem, items }) {
  const lang = useLocale();

  return (
    <section className="w-szklo-otoczenie" style={{ padding: '5.625rem 0', backgroundColor: 'var(--w-papier-2)' }}>
      <div className="container" style={{ maxWidth: 'var(--container-width)', margin: '0 auto' }}>
        <Reveal>
          <div className="section-tag" style={{ color: 'var(--color-primary)', marginBottom: '1rem', display: 'inline-flex' }}>
            <span className="asterisk" style={{ color: 'var(--color-primary)' }}>✳</span> {tag}
          </div>
          <h2 className={klasaH2(title)} style={{ 
            fontSize: 'var(--w-h2)', 
            fontWeight: 700, 
            color: 'var(--w-tusz)', 
            marginBottom: '1rem',
            letterSpacing: '-0.04em',
            lineHeight: 1.15
          }}>
            {title}
          </h2>
          {subtitle && (
            <p style={{ fontSize: 'var(--t-tekst)', color: 'var(--w-tusz-2)', marginBottom: '2.5rem', fontWeight: 500, maxWidth: '40.625rem' }}>
              {subtitle}
            </p>
          )}
        </Reveal>

        {/* Featured Hero Card (Same as Blog page) */}
        {heroItem && (
          <Reveal delay={0.1}>
            <div className="w-tafla-szklo" style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(20rem, 100%), 1fr))', 
              borderRadius: '1.75rem', 
              overflow: 'hidden',
              marginBottom: '2rem',
            }}>
              <div style={{ height: '21.25rem', width: '100%', position: 'relative' }}>
                <Image 
                  src={heroItem.image} 
                  alt={heroItem.title} 
                  fill
                  style={{ objectFit: 'cover' }} 
                />
              </div>
              <div style={{ padding: '3rem 2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ fontSize: 'var(--t-przypis)', fontWeight: 700, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                  {heroItem.category}
                </div>
                <h3 style={{ fontSize: 'var(--t-h3)', fontWeight: 700, color: 'var(--w-tusz)', lineHeight: 1.25, letterSpacing: '-0.02em', marginBottom: '1rem' }}>
                  {heroItem.title}
                </h3>
                <p style={{ color: 'var(--w-tusz-2)', fontSize: 'var(--t-tekst)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  {heroItem.description}
                </p>
                <div style={{ fontSize: 'var(--t-przypis)', color: 'var(--w-tusz-2)', fontWeight: 500 }}>
                  {heroItem.date}
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* 3 Bento Cards Grid (Same as Blog page) */}
        <RevealStagger style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 18.75rem), 1fr))', gap: '1.5rem' }}>
          {items.map((item, idx) => (
            <RevealItem key={idx}>
              <div className="w-tafla-szklo" style={{ 
                borderRadius: '1.75rem', 
                overflow: 'hidden', 
                height: '100%',
                display: 'flex', 
                flexDirection: 'column',
              }}>
                <div style={{ height: '13.125rem', width: '100%', position: 'relative' }}>
                  <Image 
                    src={item.image} 
                    alt={item.title} 
                    fill
                    style={{ objectFit: 'cover' }} 
                  />
                </div>
                <div style={{ padding: '2rem 1.75rem', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: 'var(--t-przypis)', fontWeight: 700, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.6rem' }}>
                      {item.category}
                    </div>
                    <h3 style={{ fontSize: 'var(--t-wstep)', fontWeight: 700, color: 'var(--w-tusz)', lineHeight: 1.3, letterSpacing: '-0.01em', marginBottom: '0.75rem' }}>
                      {item.title}
                    </h3>
                    <p style={{ color: 'var(--w-tusz-2)', fontSize: 'var(--t-tekst)', lineHeight: 1.55, margin: 0 }}>
                      {item.description}
                    </p>
                  </div>
                  <div style={{ fontSize: 'var(--t-przypis)', color: 'var(--w-tusz-2)', fontWeight: 500, marginTop: '1.5rem' }}>
                    {item.date}
                  </div>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
