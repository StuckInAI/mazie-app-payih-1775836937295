'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './MenuPage.module.css';
import { MenuItem, CartItem } from '@/types';

const menuItems: MenuItem[] = [
  { id: '1', name: 'Margherita Pizza', description: 'Classic tomato sauce, fresh mozzarella, basil', price: 1200, image: '🍕', category: 'Pizza' },
  { id: '2', name: 'Pepperoni Pizza', description: 'Loaded with premium pepperoni and mozzarella', price: 1450, image: '🍕', category: 'Pizza' },
  { id: '3', name: 'BBQ Chicken Pizza', description: 'Smoky BBQ sauce, grilled chicken, onions', price: 1550, image: '🍕', category: 'Pizza' },
  { id: '4', name: 'Bruschetta', description: 'Toasted bread, tomatoes, garlic, olive oil', price: 550, image: '🥗', category: 'Cold Appetizers' },
  { id: '5', name: 'Caprese Salad', description: 'Fresh mozzarella, tomatoes, basil, balsamic', price: 650, image: '🥗', category: 'Cold Appetizers' },
  { id: '6', name: 'Caesar Salad', description: 'Romaine lettuce, parmesan, croutons, caesar dressing', price: 700, image: '🥗', category: 'Cold Appetizers' },
  { id: '7', name: 'Soft Drink', description: 'Pepsi, Coca-Cola, Sprite (330ml)', price: 150, image: '🥤', category: 'Beverages' },
  { id: '8', name: 'Fresh Juice', description: 'Seasonal fresh-pressed juice', price: 350, image: '🧃', category: 'Beverages' },
  { id: '9', name: 'Mineral Water', description: 'Still or sparkling, 500ml', price: 80, image: '💧', category: 'Beverages' },
  { id: '10', name: 'Pasta Arrabbiata', description: 'Penne pasta in spicy tomato sauce', price: 950, image: '🍝', category: 'Full Menu' },
  { id: '11', name: 'Chicken Alfredo', description: 'Creamy alfredo sauce with grilled chicken', price: 1150, image: '🍝', category: 'Full Menu' },
  { id: '12', name: 'Tiramisu', description: 'Classic Italian dessert with mascarpone', price: 600, image: '🍰', category: 'Full Menu' },
];

const categories = ['All', 'Pizza', 'Cold Appetizers', 'Beverages', 'Full Menu'];

type OrderType = 'delivery' | 'dine-in' | 'pickup';
type ActiveTab = 'menu' | 'reserve' | 'info';

export default function MenuPage({ restaurantId }: { restaurantId: string }) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('menu');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderType, setOrderType] = useState<OrderType>('delivery');
  const [saved, setSaved] = useState(false);

  function addToCart(item: MenuItem) {
    setCartItems(prev => {
      const existing = prev.find(ci => ci.item.id === item.id);
      if (existing) {
        return prev.map(ci => ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci);
      }
      return [...prev, { item, quantity: 1 }];
    });
  }

  function removeFromCart(itemId: string) {
    setCartItems(prev => {
      const existing = prev.find(ci => ci.item.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(ci => ci.item.id === itemId ? { ...ci, quantity: ci.quantity - 1 } : ci);
      }
      return prev.filter(ci => ci.item.id !== itemId);
    });
  }

  function getQuantity(itemId: string): number {
    return cartItems.find(ci => ci.item.id === itemId)?.quantity || 0;
  }

  const filteredItems = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  const subtotal = cartItems.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const vat = Math.round(subtotal * 0.17);
  const serviceFee = 150;
  const total = subtotal + vat + serviceFee;

  const checkoutUrl = orderType === 'dine-in' ? '/checkout/dine-in' : '/checkout/delivery';

  return (
    <div className={styles.page}>
      <div className={styles.restaurantHeader}>
        <div className={styles.headerContent}>
          <div className={styles.restaurantEmoji}>🍕</div>
          <div className={styles.restaurantInfo}>
            <h1 className={styles.restaurantName}>La Bella Italia</h1>
            <div className={styles.restaurantMeta}>
              <span className={styles.rating}>⭐ 4.8</span>
              <span className={styles.metaDot}>·</span>
              <span>Italian Cuisine</span>
              <span className={styles.metaDot}>·</span>
              <span>📍 Gulberg, Lahore</span>
              <span className={styles.metaDot}>·</span>
              <span>$$</span>
            </div>
          </div>
          <div className={styles.headerActions}>
            <button
              className={styles.actionBtn}
              onClick={() => setSaved(!saved)}
            >
              {saved ? '❤️' : '🤍'} Save
            </button>
            <button className={styles.actionBtn}>📤 Share</button>
          </div>
        </div>
      </div>

      <div className={styles.tabsBar}>
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === 'menu' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('menu')}
          >
            Menu
          </button>
          <Link href={`/reservation/${restaurantId}`} className={styles.tab}>
            Reserve Table
          </Link>
          <button
            className={`${styles.tab} ${activeTab === 'info' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('info')}
          >
            Restaurant Info
          </button>
        </div>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.menuSection}>
          <div className={styles.orderTypeSelector}>
            {(['delivery', 'dine-in', 'pickup'] as OrderType[]).map(type => (
              <button
                key={type}
                className={`${styles.orderTypeBtn} ${orderType === type ? styles.orderTypeActive : ''}`}
                onClick={() => setOrderType(type)}
              >
                {type === 'delivery' ? '🚚' : type === 'dine-in' ? '🍽️' : '🏃'}
                {' '}{type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'menu' && (
            <>
              <div className={styles.categoryTabs}>
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`${styles.catBtn} ${selectedCategory === cat ? styles.catActive : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className={styles.menuGrid}>
                {filteredItems.map(item => {
                  const qty = getQuantity(item.id);
                  return (
                    <div key={item.id} className={styles.menuItem}>
                      <div className={styles.itemImage}>{item.image}</div>
                      <div className={styles.itemDetails}>
                        <h3 className={styles.itemName}>{item.name}</h3>
                        <p className={styles.itemDesc}>{item.description}</p>
                        <div className={styles.itemFooter}>
                          <span className={styles.itemPrice}>PKR {item.price.toLocaleString()}</span>
                          <div className={styles.qtyControl}>
                            {qty > 0 ? (
                              <>
                                <button
                                  className={styles.qtyBtn}
                                  onClick={() => removeFromCart(item.id)}
                                >−</button>
                                <span className={styles.qtyNum}>{qty}</span>
                              </>
                            ) : null}
                            <button
                              className={styles.qtyBtnAdd}
                              onClick={() => addToCart(item)}
                            >+</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {activeTab === 'info' && (
            <div className={styles.infoPanel}>
              <h2 className={styles.infoTitle}>Restaurant Information</h2>
              <div className={styles.infoGrid}>
                <div className={styles.infoCard}>
                  <h4>📍 Location</h4>
                  <p>Main Boulevard, Gulberg III, Lahore, Punjab 54000</p>
                </div>
                <div className={styles.infoCard}>
                  <h4>⏰ Opening Hours</h4>
                  <p>Mon–Thu: 12 PM – 11 PM</p>
                  <p>Fri–Sun: 12 PM – 12 AM</p>
                </div>
                <div className={styles.infoCard}>
                  <h4>📞 Contact</h4>
                  <p>+92 42 3571 2345</p>
                  <p>info@labellaitalia.pk</p>
                </div>
                <div className={styles.infoCard}>
                  <h4>ℹ️ About</h4>
                  <p>Award-winning Italian restaurant serving authentic cuisine since 2010.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className={styles.cartPanel}>
          <h3 className={styles.cartTitle}>Your Order</h3>
          {cartItems.length === 0 ? (
            <div className={styles.emptyCart}>
              <span className={styles.emptyIcon}>🛒</span>
              <p>Your cart is empty</p>
              <span>Add items from the menu</span>
            </div>
          ) : (
            <>
              <div className={styles.cartItems}>
                {cartItems.map(ci => (
                  <div key={ci.item.id} className={styles.cartItem}>
                    <span className={styles.cartItemEmoji}>{ci.item.image}</span>
                    <div className={styles.cartItemInfo}>
                      <span className={styles.cartItemName}>{ci.item.name}</span>
                      <span className={styles.cartItemPrice}>PKR {(ci.item.price * ci.quantity).toLocaleString()}</span>
                    </div>
                    <div className={styles.cartQty}>
                      <button className={styles.cartQtyBtn} onClick={() => removeFromCart(ci.item.id)}>−</button>
                      <span>{ci.quantity}</span>
                      <button className={styles.cartQtyBtn} onClick={() => addToCart(ci.item)}>+</button>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.cartSummary}>
                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span>PKR {subtotal.toLocaleString()}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>VAT (17%)</span>
                  <span>PKR {vat.toLocaleString()}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Service Fee</span>
                  <span>PKR {serviceFee.toLocaleString()}</span>
                </div>
                <div className={styles.summaryTotal}>
                  <span>Total</span>
                  <span>PKR {total.toLocaleString()}</span>
                </div>
              </div>
              <Link
                href={checkoutUrl}
                className={styles.checkoutBtn}
              >
                Confirm Payment & Address
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
