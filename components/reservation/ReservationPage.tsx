'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './ReservationPage.module.css';

interface ReservationPageProps {
  restaurantId: string;
}

export default function ReservationPage({ restaurantId }: ReservationPageProps) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    specialRequests: '',
  });
  const [confirmed, setConfirmed] = useState(false);

  function handleChange(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setConfirmed(true);
    setTimeout(() => {
      router.push('/');
    }, 3000);
  }

  if (confirmed) {
    return (
      <div className={styles.successPage}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>✅</div>
          <h2>Reservation Confirmed!</h2>
          <p>Your table has been reserved. We look forward to seeing you!</p>
          <p className={styles.redirectNote}>Redirecting to home...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.headerIcon}>🍽️</span>
          <span className={styles.headerText}>Reserve a Table</span>
          <span className={styles.restaurantId}>Restaurant #{restaurantId}</span>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Personal Details</h3>
            <div className={styles.fieldGroup}>
              <div className={styles.field}>
                <label className={styles.label}>Full Name</label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  required
                />
              </div>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label}>Phone Number</label>
                  <input
                    type="tel"
                    className={styles.input}
                    placeholder="+92 300 0000000"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Email Address</label>
                  <input
                    type="email"
                    className={styles.input}
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>
          </div>
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Reservation Details</h3>
            <div className={styles.fieldGroup}>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label className={styles.label}>Date</label>
                  <input
                    type="date"
                    className={styles.input}
                    value={form.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Time</label>
                  <input
                    type="time"
                    className={styles.input}
                    value={form.time}
                    onChange={(e) => handleChange('time', e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Number of Guests</label>
                <select
                  className={styles.input}
                  value={form.guests}
                  onChange={(e) => handleChange('guests', e.target.value)}
                >
                  {[1,2,3,4,5,6,7,8].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Special Requests (optional)</label>
                <textarea
                  className={styles.input}
                  placeholder="Any dietary requirements or special requests..."
                  value={form.specialRequests}
                  onChange={(e) => handleChange('specialRequests', e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          </div>
          <button type="submit" className={styles.submitBtn}>
            Confirm Reservation
          </button>
        </form>
      </div>
    </div>
  );
}
