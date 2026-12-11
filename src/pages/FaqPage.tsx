import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { faqItems } from '../data/faq';

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <Navbar />
      <main className="page-main container" style={{ maxWidth: 800 }}>
        <div className="content-card">
          <h1 style={{ textAlign: 'center', marginTop: 0 }}>
            FAQ — Pertanyaan Umum
          </h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      backgroundColor: '#0d1c34',
                      color: '#ffffff',
                      padding: '14px 16px',
                      border: 'none',
                      borderRadius: 8,
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: 15,
                      fontWeight: 500,
                      fontFamily: 'inherit',
                    }}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s',
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        marginTop: 6,
                        padding: 14,
                        backgroundColor: '#293a5b',
                        borderRadius: 8,
                        fontSize: 14,
                      }}
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
