import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

export function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      setError('Password minimal 6 karakter.');
      return;
    }
    const res = signup({ firstName, lastName, email, password });
    if (!res.ok) {
      setError(res.error ?? 'Pendaftaran gagal.');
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
          maxWidth: 420,
          display: 'flex',
          alignItems: 'center',
          minHeight: '100vh',
        }}
      >
        <div
          className="content-card"
          style={{ width: '100%', backgroundColor: '#070e1a' }}
        >
          <h2 style={{ textAlign: 'center', marginTop: 0 }}>Signup</h2>

          {error && (
            <p style={{ color: '#ff6b7a', fontSize: 14, textAlign: 'center' }}>
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', marginBottom: 6 }}>
                Nama Depan
              </label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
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

            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', marginBottom: 6 }}>
                Nama Belakang
              </label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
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

            <div style={{ marginBottom: 12 }}>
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
              Daftar
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: 14, marginTop: 16 }}>
            Sudah punya akun?{' '}
            <Link to="/login" style={{ color: '#60a5fa' }}>
              Login di sini
            </Link>
          </p>
        </div>
      </main>
    </>
  );
}
