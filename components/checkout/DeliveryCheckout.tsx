'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './Checkout.module.css';
import { CheckoutForm } from '@/types';

const tipOptions = [0, 50, 100, 150, 200];

const mockCartItems = [
  { name: 'Pepperoni Pizza', qty: 1, price: 1450, emoji: '🍕' },
  { name: 'Caesar Salad', qty: 1, price: 700, emoji: '🥗' },
  { name: 'Fresh Juice', qty: 2, price: 350, emoji: '🧃' },
];

export default function DeliveryCheckout() {
  const router = useRouter();
  const [form, setForm] = useState<CheckoutForm>({
    name: '',
    phone: '',
    email: '',
    address: '',
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvc: '',
    cardholderName: '',
    tip: 0,
    saveInfo: false,
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(field: keyof CheckoutForm, value: string | boolean | number) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      router.push('/');
    }, 3000);
  }

  const subtotal = mockCartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const vat = Math.round(subtotal * 0.17);
  const serviceFee = 200;
  const deliveryFee = 150;
  const total = subtotal + vat + serviceFee + deliveryFee + form.tip;

  if (submitted) {
    return (
      <div className={styles.successPage}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>✅</div>
          <h2>Order Placed!</h2>
          <p>Your delivery order is confirmed. Estimated delivery time: <strong>45 minutes</strong>.</p>
          <p className={styles.successSub}>Redirecting to home...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className={styles.pageHeaderContent}>
          <div className={styles.orderTypeBadge}>
            <span>🚚</span>
            <span>Delivery Order</span>
          </div>
          <div className={styles.estimatedTime}>
            <span>⏱️</span>
            <span>Estimated Delivery Time: <strong>45 minutes</strong></span>
          </div>
        </div>
      </div>

      <div className={styles.container}>
        <form onSubmit={handleSubmit} className={styles.layout}>
          <div className={styles.formSection}>
            <div className={styles.formCard}>
              <h3 className={styles.cardTitle}>Personal Details</h3>
              <div className={styles.formGroup}>
                <label className={styles.label}>Full Name</label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('name', e.target.value)}
                  required
                />
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Phone Number</label>
                  <input
                    type="tel"
                    className={styles.input}
                    placeholder="+92 300 0000000"
                    value={form.phone}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('phone', e.target.value)}
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Email Address</label>
                  <input
                    type="email"
                    className={styles.input}
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('email', e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Delivery Address</label>
                <input
                  type="text"
                  className={styles.input}
                  placeholder="Enter your full delivery address"
                  value={form.address}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('address', e.target.value)}
                  required
                />
              </div>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={form.saveInfo}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('saveInfo', e.target.checked)}
                />
                <span>Save my information for faster checkout</span>
              </label>
            </div>

            <div className={styles.formCard}>
              <h3 className={styles.cardTitle}>Payment Method</h3>
              <div className={styles.paymentOptions}>
                <button
                  type="button"
                  className={`${styles.paymentOption} ${form.paymentMethod === 'card' ? styles.paymentActive : ''}`}
                  onClick={() => handleChange('paymentMethod', 'card')}
                >
                  <span>💳</span>
                  <span>Credit / Debit Card</span>
                </button>
                <button
                  type="button"
                  className={`${styles.paymentOption} ${form.paymentMethod === 'cash' ? styles.paymentActive : ''}`}
                  onClick={() => handleChange('paymentMethod', 'cash')}
                >
                  <span>💵</span>
                  <span>Cash on Delivery</span>
                </button>
              </div>

              {form.paymentMethod === 'card' && (
                <div className={styles.cardDetails}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Card Number</label>
                    <input
                      type="text"
                      className={styles.input}
                      placeholder="1234 5678 9012 3456"
                      value={form.cardNumber}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('cardNumber', e.target.value)}
                      maxLength={19}
                      required
                    />
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Expiry Date</label>
                      <input
                        type="text"
                        className={styles.input}
                        placeholder="MM/YY"
                        value={form.expiryDate}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('expiryDate', e.target.value)}
                        required
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>CVC</label>
                      <input
                        type="text"
                        className={styles.input}
                        placeholder="123"
                        value={form.cvc}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('cvc', e.target.value)}
                        maxLength={4}
                        required
                      />
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Cardholder Name</label>
                    <input
                      type="text"
                      className={styles.input}
                      placeholder="Name as on card"
                      value={form.cardholderName}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange('cardholderName', e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className={styles.summarySection}>
            <div className={styles.summaryCard}>
              <h3 className={styles.cardTitle}>Order Summary</h3>
              <div className={styles.summaryItems}>
                {mockCartItems.map((item, idx) => (
                  <div key={idx} className={styles.summaryItem}>
                    <span className={styles.summaryEmoji}>{item.emoji}</span>
                    <span className={styles.summaryItemName}>{item.name}</span>
                    <span className={styles.summaryItemQty}>×{item.qty}</span>
                    <span className={styles.summaryItemPrice}>PKR {(item.price * item.qty).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className={styles.tipSection}>
                <h4 className={styles.tipTitle}>Add a Tip for Rider</h4>
                <div className={styles.tipOptions}>
                  {tipOptions.map(tip => (
                    <button
                      key={tip}
                      type="button"
                      className={`${styles.tipBtn} ${form.tip === tip ? styles.tipActive : ''}`}
                      onClick={() => handleChange('tip', tip)}
                    >
                      {tip === 0 ? 'No Tip' : `PKR ${tip}`}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.priceSummary}>
                <div className={styles.priceRow}>
                  <span>Subtotal</span>
                  <span>PKR {subtotal.toLocaleString()}</span>
                </div>
                <div className={styles.priceRow}>
                  <span>VAT (17%)</span>
                  <span>PKR {vat.toLocaleString()}</span>
                </div>
                <div className={styles.priceRow}>
                  <span>Service Fee</span>
                  <span>PKR {serviceFee.toLocaleString()}</span>
                </div>
                <div className={styles.priceRow}>
                  <span>Delivery Fee</span>
                  <span>PKR {deliveryFee.toLocaleString()}</span>
                </div>
                {form.tip > 0 && (
                  <div className={styles.priceRow}>
                    <span>Tip</span>
                    <span>PKR {form.tip.toLocaleString()}</span>
                  </div>
                )}
                <div className={styles.priceTotal}>
                  <span>Total</span>
                  <span>PKR {total.toLocaleString()}</span>
                </div>
              </div>

              <button type="submit" className={styles.submitBtn}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
