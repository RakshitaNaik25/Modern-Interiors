'use client';
import { useState } from 'react';
import { Star } from 'lucide-react';
import { submitReview } from '@/app/actions';
import Link from 'next/link';

export default function ReviewForm({ orderId, customerName, customerPhone, items }: { orderId: number, customerName: string, customerPhone: string, items: any[] }) {
  const [ratings, setRatings] = useState<{ [key: number]: number }>({});
  const [comments, setComments] = useState<{ [key: number]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleRating = (productId: number, rating: number) => {
    setRatings(prev => ({ ...prev, [productId]: rating }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const reviewData = new FormData();
      reviewData.append('orderId', orderId.toString());
      reviewData.append('customerName', customerName);
      reviewData.append('customerPhone', customerPhone);
      
      const reviews = items.map(item => ({
        productId: item.productId,
        rating: ratings[item.productId] || 5, // Default to 5 if not touched
        comment: comments[item.productId] || ''
      }));
      
      reviewData.append('reviews', JSON.stringify(reviews));

      const res = await submitReview(reviewData);
      
      if (res.success) {
        setIsSuccess(true);
      } else {
        alert(res.error || 'Failed to submit review');
      }
    } catch (error) {
      alert('An error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', backgroundColor: 'var(--color-white)', borderRadius: '8px', boxShadow: 'var(--shadow-md)' }}>
        <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>Thank You!</h2>
        <p style={{ color: 'var(--color-gray-600)', marginBottom: '2rem' }}>Your reviews have been submitted successfully. We appreciate your feedback.</p>
        <Link href="/account" style={{ display: 'inline-block', padding: '1rem 2rem', backgroundColor: 'var(--color-primary)', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
          Back to My Account
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {items.map(item => (
        <div key={item.productId} style={{ backgroundColor: 'var(--color-white)', padding: '2rem', borderRadius: '8px', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>{item.name}</h3>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ marginBottom: '0.5rem', fontWeight: 500 }}>Rate this product:</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleRating(item.productId, star)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                >
                  <Star 
                    size={28} 
                    fill={(ratings[item.productId] || 5) >= star ? '#C8A97E' : 'none'} 
                    stroke={(ratings[item.productId] || 5) >= star ? '#C8A97E' : '#ccc'} 
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p style={{ marginBottom: '0.5rem', fontWeight: 500 }}>Write a review (optional):</p>
            <textarea 
              rows={4}
              value={comments[item.productId] || ''}
              onChange={(e) => setComments(prev => ({ ...prev, [item.productId]: e.target.value }))}
              style={{ width: '100%', padding: '1rem', border: '1px solid var(--border)', borderRadius: '4px', fontFamily: 'inherit', resize: 'vertical' }}
              placeholder="Tell us what you liked about this product..."
            />
          </div>
        </div>
      ))}

      <button 
        type="submit" 
        disabled={isSubmitting}
        style={{ 
          padding: '1.2rem', 
          backgroundColor: 'var(--color-primary)', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px', 
          cursor: isSubmitting ? 'not-allowed' : 'pointer',
          fontSize: '1rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.1em'
        }}
      >
        {isSubmitting ? 'Submitting...' : 'Submit All Reviews'}
      </button>
    </form>
  );
}
