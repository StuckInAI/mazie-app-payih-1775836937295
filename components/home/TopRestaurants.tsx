'use client';
import Link from 'next/link';
import styles from './TopRestaurants.module.css';
import { Restaurant } from '@/types';

const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'La Bella Italia',
    cuisine: 'Italian',
    rating: 4.8,
    reviews: 1240,
    priceRange: '$$',
    deliveryTime: '25-35 min',
    image: '🍕',
    tags: ['Pizza', 'Pasta', 'Fine Dining'],
    location: 'Gulberg, Lahore',
    isOpen: true,
  },
  {
    id: '2',
    name: 'Spice Garden',
    cuisine: 'Pakistani',
    rating: 4.6,
    reviews: 890,
    priceRange: '$',
    deliveryTime: '20-30 min',
    image: '🍛',
    tags: ['Biryani', 'Karahi', 'BBQ'],
    location: 'DHA, Karachi',
    isOpen: true,
  },
  {
    id: '3',
    name: 'Tokyo Bites',
    cuisine: 'Japanese',
    rating: 4.7,
    reviews: 654,
    priceRange: '$$$',
    deliveryTime: '35-45 min',
    image: '🍣',
    tags: ['Sushi', 'Ramen', 'Tempura'],
    location: 'F-7, Islamabad',
    isOpen: true,
  },
  {
    id: '4',
    name: 'Burger Republic',
    cuisine: 'American',
    rating: 4.5,
    reviews: 2100,
    priceRange: '$',
    deliveryTime: '15-25 min',
    image: '🍔',
    tags: ['Burgers', 'Fries', 'Shakes'],
    location: 'Model Town, Lahore',
    isOpen: true,
  },
  {
    id: '5',
    name: 'The Steakhouse',
    cuisine: 'Continental',
    rating: 4.9,
    reviews: 430,
    priceRange: '$$$$',
    deliveryTime: '40-50 min',
    image: '🥩',
    tags: ['Steak', 'Grill', 'Wine'],
    location: 'Clifton, Karachi',
    isOpen: false,
  },
  {
    id: '6',
    name: 'Wok & Roll',
    cuisine: 'Chinese',
    rating: 4.4,
    reviews: 780,
    priceRange: '$$',
    deliveryTime: '25-35 min',
    image: '🍜',
    tags: ['Noodles', 'Dim Sum', 'Fried Rice'],
    location: 'G-9, Islamabad',
    isOpen: true,
  },
];

function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageSection}>
        <div className={styles.emoji}>{restaurant.image}</div>
        {!restaurant.isOpen && <div className={styles.closedBadge}>Closed</div>}
        <div className={styles.priceTag}>{restaurant.priceRange}</div>
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardHeader}>
          <h3 className={styles.name}>{restaurant.name}</h3>
          <div className={styles.rating}>
            <span className={styles.star}>⭐</span>
            <span className={styles.ratingNum}>{restaurant.rating}</span>
            <span className={styles.reviews}>({restaurant.reviews})</span>
          </div>
        </div>
        <p className={styles.cuisine}>{restaurant.cuisine} · {restaurant.deliveryTime}</p>
        <p className={styles.location}>📍 {restaurant.location}</p>
        <div className={styles.tags}>
          {restaurant.tags.map(tag => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>
        <div className={styles.actions}>
          <Link href={`/menu/${restaurant.id}`} className={styles.orderBtn}>Order Now</Link>
          <Link href={`/reservation/${restaurant.id}`} className={styles.reserveBtn}>Reserve</Link>
        </div>
      </div>
    </div>
  );
}

export default function TopRestaurants() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Top Restaurants Near You</h2>
            <p className={styles.subtitle}>Discover the best places to eat in your city</p>
          </div>
          <Link href="/menu/1" className={styles.viewAll}>View All →</Link>
        </div>
        <div className={styles.grid}>
          {restaurants.map(r => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      </div>
    </section>
  );
}
