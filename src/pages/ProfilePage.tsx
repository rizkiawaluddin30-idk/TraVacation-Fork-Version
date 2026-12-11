import { ChangeEvent, FormEvent, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

export function ProfilePage() {
  const { user, updateProfile, deleteAccount } = useAuth();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState(user?.firstName ?? '');
  const [lastName, setLastName] = useState(user?.lastName ?? '');
  const [password, setPassword] = useState('');
  const [avatar, setAvatar] = useState(user?.avatar ?? '');
  const [savedMsg, setSavedMsg] = useState('');

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateProfile({
      firstName,
      lastName,
      password: password || undefined,
      avatar,
    });
    setPassword('');
    setSavedMsg('Data profil berhasil diperbarui!');
  };

  const handleDelete = () => {
    if (
      window.confirm(
        'Apakah Anda yakin ingin menghapus akun Anda? Tindakan ini tidak dapat dibatalkan.'
      )
    ) {
      deleteAccount();
      navigate('/');
    }
  };

  return (
    <>
      <Navbar />
      <main className="page-main container" style={{ maxWidth: 420 }}>
        <div className="content-card" style={{ backgroundColor: '#070e1a' }}>
          <h2 style={{ textAlign: 'center', marginTop: 0 }}>
            Edit Profil Pengguna
          </h2>

          {savedMsg && (
            <p
              style={{
                color: '#34d399',
                fontSize: 14,
                textAlign: 'center',
              }}
            >
              {savedMsg}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ textAlign: 'center', marginBottom: 16 }}>
              <img
                src={avatar}
                alt="Foto Profil"
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: '50%',
                  objectFit: 'cover',
                  margin: '0 auto 10px',
                }}
              />
              <input type="file" accept="image/*" onChange={handleFileChange} />
            </div>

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

            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', marginBottom: 6 }}>
                Password Baru (opsional)
              </label>
              <input
                type="password"
                value={password}
                placeholder="********"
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
              style={{ width: '100%', marginBottom: 10 }}
            >
              Simpan Perubahan
            </button>
            <button
              type="button"
              className="btn-primary btn-danger"
              style={{ width: '100%' }}
              onClick={handleDelete}
            >
              Hapus Akun
            </button>
          </form>
        </div>
      </main>
    </>
  );
}
