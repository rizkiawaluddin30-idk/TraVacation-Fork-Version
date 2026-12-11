import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Send } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

interface ChatMessage {
  id: number;
  sender: 'user' | 'bot';
  text: string;
}

function generateBotResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('halo') || lower.includes('hai')) {
    return 'Halo! Ada yang bisa saya bantu?';
  }
  if (lower.includes('terima kasih') || lower.includes('makasih')) {
    return 'Sama-sama! Semoga liburannya menyenangkan 😊';
  }
  if (lower.includes('kalkulator') || lower.includes('bensin')) {
    return 'Kamu bisa menggunakan menu Kalkulator Wisata di navigasi atas untuk menghitung estimasi biaya bensin.';
  }
  if (lower.includes('peta') || lower.includes('lokasi')) {
    return 'Buka menu Peta untuk mencari lokasi wisata, hotel, dan restoran di seluruh Indonesia.';
  }
  return 'Maaf, sekarang bukan sedang jam operasional kami. Tapi jangan sungkan untuk meninggalkan pertanyaan di sini ya! Admin akan membalas setelah jam operasional.';
}

export function HelpCenterPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'Halo! Selamat datang di Help Center TraVacation. Ada yang bisa kami bantu?',
    },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: Date.now(),
      sender: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: generateBotResponse(trimmed),
        },
      ]);
    }, 600);
  };

  return (
    <>
      <Navbar />
      <main className="page-main container" style={{ maxWidth: 460 }}>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            marginBottom: 14,
            color: '#cbd5e1',
          }}
        >
          <ArrowLeft size={16} /> Kembali ke Beranda
        </Link>

        <div
          style={{
            borderRadius: 12,
            overflow: 'hidden',
            backgroundColor: '#ffffff',
            color: '#0d1c34',
            boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
            display: 'flex',
            flexDirection: 'column',
            height: 520,
          }}
        >
          <div
            style={{
              backgroundColor: '#070e1a',
              color: '#ffffff',
              padding: '14px 18px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontWeight: 700,
            }}
          >
            <span>Help Center</span>
            <MessageCircle size={20} />
          </div>

          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            {messages.map((m) => (
              <div
                key={m.id}
                style={{
                  display: 'flex',
                  justifyContent:
                    m.sender === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    maxWidth: '78%',
                    padding: '10px 14px',
                    borderRadius: 12,
                    fontSize: 14,
                    backgroundColor:
                      m.sender === 'user' ? '#0d1c34' : '#f1f5f9',
                    color: m.sender === 'user' ? '#ffffff' : '#1e293b',
                  }}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              padding: 10,
              gap: 8,
              borderTop: '1px solid #e2e8f0',
              backgroundColor: '#f8fafc',
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Tulis pesan..."
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: 999,
                border: '1px solid #cbd5e1',
                outline: 'none',
                fontSize: 14,
              }}
            />
            <button
              type="button"
              onClick={sendMessage}
              aria-label="Kirim"
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                border: 'none',
                backgroundColor: '#0d1c34',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
