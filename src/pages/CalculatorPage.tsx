import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { formatRupiah } from '../data/packages';

type VehicleType = 'motor' | 'mobil';

export function CalculatorPage() {
  const [vehicle, setVehicle] = useState<VehicleType>(() => {
    const saved = localStorage.getItem('vehicle');
    return saved === 'mobil' ? 'mobil' : 'motor';
  });
  const [distance, setDistance] = useState<number>(50);
  const [fuelPrice, setFuelPrice] = useState<number>(15000);
  const [resultText, setResultText] = useState<string | null>(null);

  const handleSelectVehicle = (next: VehicleType) => {
    setVehicle(next);
    localStorage.setItem('vehicle', next);
  };

  const handleCalculate = () => {
    if (!distance || distance <= 0) {
      setResultText('Mohon masukkan jarak yang valid (lebih dari 0 km).');
      return;
    }
    const kmPerLiter = vehicle === 'motor' ? 30 : 10;
    const fuelNeeded = distance / kmPerLiter;
    const totalCost = Math.round(fuelNeeded * fuelPrice);
    setResultText(
      `Kamu membutuhkan ${fuelNeeded.toFixed(
        1
      )} liter bensin, dengan estimasi biaya ${formatRupiah(
        totalCost
      )}. Pastikan bawa uang lebih!`
    );
  };

  return (
    <>
      <Navbar />
      <main className="page-main container" style={{ maxWidth: 520 }}>
        <div
          className="content-card"
          style={{ backgroundColor: '#070e1a', padding: 32 }}
        >
          <h1 style={{ textAlign: 'center', marginTop: 0 }}>
            Kalkulator Biaya Perjalanan
          </h1>

          <div style={{ fontSize: 56, textAlign: 'center', margin: '12px 0' }}>
            {vehicle === 'motor' ? '🏍️' : '🚗'}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 10,
              marginBottom: 22,
            }}
          >
            <button
              type="button"
              className={`city-tab ${vehicle === 'motor' ? 'active' : ''}`}
              onClick={() => handleSelectVehicle('motor')}
            >
              Motor (30 km/L)
            </button>
            <button
              type="button"
              className={`city-tab ${vehicle === 'mobil' ? 'active' : ''}`}
              onClick={() => handleSelectVehicle('mobil')}
            >
              Mobil (10 km/L)
            </button>
          </div>

          <div style={{ marginBottom: 18 }}>
            <label
              htmlFor="distance"
              style={{ display: 'block', marginBottom: 6 }}
            >
              Jarak (km):
            </label>
            <input
              id="distance"
              type="number"
              min={0}
              value={distance}
              onChange={(e) => setDistance(Number(e.target.value))}
              style={{
                width: '100%',
                padding: 10,
                borderRadius: 8,
                border: '1px solid #44577c',
                backgroundColor: '#0d1c34',
                color: '#ffffff',
                fontSize: 15,
              }}
            />
          </div>

          <div style={{ marginBottom: 18 }}>
            <label
              htmlFor="sliderDistance"
              style={{ display: 'block', marginBottom: 6 }}
            >
              Atau gunakan slider: <strong>{distance} km</strong>
            </label>
            <input
              id="sliderDistance"
              type="range"
              min={0}
              max={500}
              value={Math.min(500, Math.max(0, distance))}
              onChange={(e) => setDistance(Number(e.target.value))}
              style={{ width: '100%' }}
            />
          </div>

          <div style={{ marginBottom: 22 }}>
            <label
              htmlFor="fuelPrice"
              style={{ display: 'block', marginBottom: 6 }}
            >
              Harga BBM per Liter (Rp):
            </label>
            <input
              id="fuelPrice"
              type="number"
              min={1000}
              step={500}
              value={fuelPrice}
              onChange={(e) => setFuelPrice(Number(e.target.value))}
              style={{
                width: '100%',
                padding: 10,
                borderRadius: 8,
                border: '1px solid #44577c',
                backgroundColor: '#0d1c34',
                color: '#ffffff',
                fontSize: 15,
              }}
            />
          </div>

          <button
            type="button"
            className="btn-primary"
            style={{ width: '100%' }}
            onClick={handleCalculate}
          >
            Hitung
          </button>
        </div>
      </main>

      {resultText && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2000,
            padding: 16,
          }}
        >
          <div
            className="content-card"
            style={{ maxWidth: 420, textAlign: 'center' }}
          >
            <h2 style={{ marginTop: 0 }}>Estimasi Biaya</h2>
            <p>{resultText}</p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => setResultText(null)}
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
