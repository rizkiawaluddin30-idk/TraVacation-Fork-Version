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

const QUICK_REPLIES = [
  'Kode promo aktif?',
  'Cara pesan paket',
  'Info meeting point',
  'Cara batalkan pesanan',
];

function generateBotResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('promo') || lower.includes('diskon')) {
    return 'Kamu bisa pakai kode SIGMA10 (diskon 10%) atau LIBURAN20 (diskon 20%) di halaman detail paket wisata!';
  }
  if (lower.includes('pesan') || lower.includes('booking')) {
    return 'Pilih paket wisata di menu Paket Wisata, tentukan tanggal & jumlah peserta, lalu klik "Pesan Sekarang". E-Ticket langsung tersimpan di menu Pesanan Saya.';
  }
  if (lower.includes('meeting') || lower.includes('kumpul')) {
    return 'Setiap halaman detail paket memiliki bagian "Akses Menuju Meeting Point" lengkap dengan panduan transportasi menuju titik kumpul.';
  }
  if (lower.includes('batal') || lower.includes('cancel')) {
    return 'Untuk membatalkan pesanan, buka menu Profil → Pesanan Saya lalu klik tombol "Batalkan".';
  }
  if (lower.includes('halo') || lower.includes('hai')) {
    return 'Halo! Ada yang bisa saya bantu untuk rencana liburanmu?';
  }
  if (lower.includes('terima kasih') || lower.includes('makasih')) {
    return 'Sama-sama! Semoga liburannya menyenangkan 😊';
  }
  return 'Terima kasih atas pertanyaannya! Saat ini admin sedang offline, namun kamu bisa cek FAQ atau tinggalkan pesan di sini.';
}

export function HelpCenterPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'Halo! Selamat datang di Help Center TraVacation. Pilih topik cepat di bawah atau tulis pertanyaanmu.',
    },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (textOverride?: string) => {
    const trimmed = (textOverride ?? input).trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: Date.now(),
      sender: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!textOverride) setInput('');

    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: generateBotResponse(trimmed),
        },
      ]);
    }, 500);
  };

  return (
    <>
      <Navbar />
      <main className="page-main container" style={{ maxWidth: 520 }}>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            marginBottom: 14,
            color: '#94a3b8',
            fontSize: 14,
          }}
        >
          <ArrowLeft size={16} /> Kembali ke Beranda
        </Link>

        <div
          className="content-card"
          style={{
            padding: 0,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            height: 560,
          }}
        >
          <div
            style={{
              backgroundColor: '#0b1628',
              padding: '16px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontWeight: 700,
              borderBottom: '1px solid rgba(148,163,184,0.16)',
            }}
          >
            <span>Help Center TraVacation</span>
            <MessageCircle size={20} color="#38bdf8" />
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
                    maxWidth: '80%',
                    padding: '10px 14px',
                    borderRadius: 12,
                    fontSize: 14,
                    background:
                      m.sender === 'user'
                        ? 'linear-gradient(135deg, #0ea5e9, #2563eb)'
                        : '#0b1628',
                    color: '#ffffff',
                    border:
                      m.sender === 'bot'
                        ? '1px solid rgba(148,163,184,0.16)'
                        : 'none',
                  }}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              padding: '8px 14px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: 6,
              borderTop: '1px solid rgba(148,163,184,0.12)',
              backgroundColor: '#0b1628',
            }}
          >
            {QUICK_REPLIES.map((chip) => (
              <button
                key={chip}
                type="button"
                className="city-tab"
                style={{ padding: '5px 10px', fontSize: 12 }}
                onClick={() => sendMessage(chip)}
              >
                {chip}
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              padding: 12,
              gap: 8,
              backgroundColor: '#0b1628',
              borderTop: '1px solid rgba(148,163,184,0.16)',
            }}
          >
            <input
              type="text"
              className="input-field"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Tulis pesan..."
            />
            <button
              type="button"
              className="btn-primary"
              onClick={() => sendMessage()}
              aria-label="Kirim"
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
