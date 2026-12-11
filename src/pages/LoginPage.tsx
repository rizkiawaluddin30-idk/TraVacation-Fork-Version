import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) {
      setError(res.error ?? 'Login gagal.');
      return;
    }
    navigate('/');
  };

  return (
    <>
      <Navbar />
      <main
        className="page-main container"
        style={{
          maxWidth: 400,
          display: 'flex',
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        <div
          className="content-card"
          style={{ width: '100%', backgroundColor: '#070e1a' }}
        >
          <h2 style={{ textAlign: 'center', marginTop: 0 }}>Login</h2>
          <p
            style={{
              fontSize: 13,
              backgroundColor: '#1a2b4d',
              padding: '8px 12px',
              borderRadius: 8,
              color: '#cbd5e1',
            }}
          >
            Akun demo: <strong>demo@travacation.id</strong> /{' '}
            <strong>demo1234</strong>
          </p>

          {error && (
            <p style={{ color: '#ff6b7a', fontSize: 14, textAlign: 'center' }}>
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', marginBottom: 6 }}>Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: 10,
                  borderRadius: 6,
                  border: '1px solid #44577c',
                  backgroundColor: '#1a2b4d',
                  color: '#fff',
                }}
              />
            </div>

            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', marginBottom: 6 }}>
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: 10,
                  borderRadius: 6,
                  border: '1px solid #44577c',
                  backgroundColor: '#1a2b4d',
                  color: '#fff',
                }}
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%' }}
            >
              Masuk
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: 14, marginTop: 16 }}>
            Belum punya akun?{' '}
            <Link to="/signup" style={{ color: '#60a5fa' }}>
              Daftar di sini
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
