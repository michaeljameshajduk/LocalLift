import React, { useState, useEffect } from 'react';
import { Star, MessageCircle, MoreVertical } from 'lucide-react';

const API_BASE = 'http://localhost:3000/api';
const BUSINESS_ID = 'test-biz-qr';

const ReviewsList = ({ type = 'google' }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`${API_BASE}/dashboard/reviews?businessId=${BUSINESS_ID}&type=${type}`)
      .then(res => res.json())
      .then(json => {
        setReviews(json);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching reviews:', err);
        setLoading(false);
      });
  }, [type]);

  if (loading) {
    return <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-12 text-center animate-pulse">
      <div className="h-4 w-32 bg-gray-100 mx-auto mb-4"></div>
      <div className="space-y-4">
        {[1,2,3].map(i => <div key={i} className="h-20 bg-gray-50 rounded-xl"></div>)}
      </div>
    </div>;
  }

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-50 flex justify-between items-center">
        <h3 className="font-bold text-gray-900 text-lg">
          Recent {type === 'google' ? 'Google Reviews' : 'Private Feedback'}
        </h3>
        <button className="text-trust-blue text-sm font-semibold hover:underline">View All</button>
      </div>
      <div className="divide-y border-gray-50">
        {reviews.map((review) => (
          <div key={review.id} className="p-6 hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="font-semibold text-gray-900">{review.name || 'Anonymous'}</div>
                <div className="text-xs text-gray-400">
                  {new Date(review.date).toLocaleDateString()}
                </div>
              </div>
              <div className="flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < review.rating ? 'fill-current' : 'text-gray-200'} />
                ))}
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">{review.comment}</p>
            <div className="flex justify-between items-center text-xs">
              <span className={`px-2 py-1 rounded-lg ${review.replied ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                {review.replied ? 'Replied' : 'Pending Reply'}
              </span>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical size={16} />
              </button>
            </div>
          </div>
        ))}
        {reviews.length === 0 && (
          <div className="p-12 text-center text-gray-400 italic">
            No {type === 'google' ? 'reviews' : 'feedback'} yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewsList;
