import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { formatRupiah } from '../data/packages';

type VehicleType = 'motor' | 'mobil';
type CalcTab = 'bbm' | 'budget';

export function CalculatorPage() {
  const [tab, setTab] = useState<CalcTab>('bbm');

  // BBM state
  const [vehicle, setVehicle] = useState<VehicleType>(() =>
    localStorage.getItem('vehicle') === 'mobil' ? 'mobil' : 'motor'
  );
  const [distance, setDistance] = useState<number>(80);
  const [fuelPrice, setFuelPrice] = useState<number>(13500);

  // Budget state
  const [days, setDays] = useState<number>(3);
  const [travelers, setTravelers] = useState<number>(2);
  const [hotelPerNight, setHotelPerNight] = useState<number>(450000);
  const [foodPerDay, setFoodPerDay] = useState<number>(150000);
  const [ticketBudget, setTicketBudget] = useState<number>(300000);

  const kmPerLiter = vehicle === 'motor' ? 30 : 10;
  const fuelNeeded = distance > 0 ? distance / kmPerLiter : 0;
  const fuelCost = Math.round(fuelNeeded * fuelPrice);

  const totalHotel = Math.max(0, days - 1) * hotelPerNight;
  const totalFood = days * travelers * foodPerDay;
  const totalTickets = travelers * ticketBudget;
  const grandTotal = totalHotel + totalFood + totalTickets + fuelCost;
  const perPerson = travelers > 0 ? Math.round(grandTotal / travelers) : grandTotal;

  const handleSelectVehicle = (next: VehicleType) => {
    setVehicle(next);
    localStorage.setItem('vehicle', next);
  };

  return (
    <>
      <Navbar />
      <main className="page-main container" style={{ maxWidth: 680 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <h1 style={{ marginBottom: 6 }}>Kalkulator Wisata</h1>
          <p style={{ color: '#94a3b8', margin: 0 }}>
            Hitung estimasi BBM perjalanan atau total budget liburanmu secara
            instan.
          </p>
        </div>

        <div className="city-tabs" style={{ justifyContent: 'center' }}>
          <button
            type="button"
            className={`city-tab ${tab === 'bbm' ? 'active' : ''}`}
            onClick={() => setTab('bbm')}
          >
            ⛽ Estimasi BBM
          </button>
          <button
            type="button"
            className={`city-tab ${tab === 'budget' ? 'active' : ''}`}
            onClick={() => setTab('budget')}
          >
            💰 Budget Liburan Lengkap
          </button>
        </div>

        {tab === 'bbm' ? (
          <div className="content-card">
            <div style={{ fontSize: 48, textAlign: 'center', marginBottom: 12 }}>
              {vehicle === 'motor' ? '🏍️' : '🚗'}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
                marginBottom: 20,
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

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', marginBottom: 6, fontSize: 14 }}>
                Jarak Perjalanan: <strong>{distance} km</strong>
              </label>
              <input
                type="number"
                min={0}
                className="input-field"
                value={distance}
                onChange={(e) => setDistance(Number(e.target.value))}
                style={{ marginBottom: 8 }}
              />
              <input
                type="range"
                min={0}
                max={500}
                value={Math.min(500, Math.max(0, distance))}
                onChange={(e) => setDistance(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', marginBottom: 6, fontSize: 14 }}>
                Pilih Jenis BBM / Harga per Liter:
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                {[
                  { label: 'Pertalite (10rb)', price: 10000 },
                  { label: 'Pertamax (13.5rb)', price: 13500 },
                  { label: 'Turbo (15rb)', price: 15000 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    className={`city-tab ${
                      fuelPrice === preset.price ? 'active' : ''
                    }`}
                    style={{ padding: '6px 12px', fontSize: 12.5 }}
                    onClick={() => setFuelPrice(preset.price)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <input
                type="number"
                min={1000}
                step={500}
                className="input-field"
                value={fuelPrice}
                onChange={(e) => setFuelPrice(Number(e.target.value))}
              />
            </div>

            <div
              style={{
                backgroundColor: '#0b1628',
                borderRadius: 12,
                padding: 18,
                border: '1px solid rgba(56,189,248,0.3)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 13, color: '#94a3b8' }}>
                Estimasi Kebutuhan & Biaya BBM
              </div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: '#38bdf8',
                  margin: '4px 0',
                }}
              >
                {formatRupiah(fuelCost)}
              </div>
              <div style={{ fontSize: 14, color: '#cbd5e1' }}>
                Sekitar <strong>{fuelNeeded.toFixed(1)} liter</strong> bensin
              </div>
            </div>
          </div>
        ) : (
          <div className="content-card">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: 14,
                marginBottom: 22,
              }}
            >
              <div>
                <label style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>
                  Durasi (Hari)
                </label>
                <input
                  type="number"
                  min={1}
                  className="input-field"
                  value={days}
                  onChange={(e) => setDays(Math.max(1, Number(e.target.value)))}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>
                  Jumlah Traveler
                </label>
                <input
                  type="number"
                  min={1}
                  className="input-field"
                  value={travelers}
                  onChange={(e) =>
                    setTravelers(Math.max(1, Number(e.target.value)))
                  }
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>
                  Hotel / Malam (Rp)
                </label>
                <input
                  type="number"
                  min={0}
                  step={50000}
                  className="input-field"
                  value={hotelPerNight}
                  onChange={(e) => setHotelPerNight(Number(e.target.value))}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>
                  Makan / Orang / Hari (Rp)
                </label>
                <input
                  type="number"
                  min={0}
                  step={25000}
                  className="input-field"
                  value={foodPerDay}
                  onChange={(e) => setFoodPerDay(Number(e.target.value))}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: 13, marginBottom: 6 }}>
                  Tiket & Aktivitas / Orang (Rp)
                </label>
                <input
                  type="number"
                  min={0}
                  step={50000}
                  className="input-field"
                  value={ticketBudget}
                  onChange={(e) => setTicketBudget(Number(e.target.value))}
                />
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#0b1628',
                borderRadius: 12,
                padding: 18,
                border: '1px solid rgba(56,189,248,0.3)',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                fontSize: 14,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#94a3b8' }}>
                  Penginapan ({Math.max(0, days - 1)} malam)
                </span>
                <span>{formatRupiah(totalHotel)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#94a3b8' }}>Makan & Minum</span>
                <span>{formatRupiah(totalFood)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#94a3b8' }}>Tiket Wisata & Aktivitas</span>
                <span>{formatRupiah(totalTickets)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#94a3b8' }}>BBM ({distance} km)</span>
                <span>{formatRupiah(fuelCost)}</span>
              </div>
              <hr
                style={{
                  border: 'none',
                  borderTop: '1px solid rgba(148,163,184,0.2)',
                  margin: '4px 0',
                }}
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 18,
                  fontWeight: 800,
                }}
              >
                <span>Total Estimasi</span>
                <span style={{ color: '#38bdf8' }}>
                  {formatRupiah(grandTotal)}
                </span>
              </div>
              <div style={{ textAlign: 'right', fontSize: 13, color: '#10b981' }}>
                ~ {formatRupiah(perPerson)} / orang
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
