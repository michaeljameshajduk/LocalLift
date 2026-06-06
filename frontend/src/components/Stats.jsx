import React, { useState, useEffect } from 'react';
import { PhoneMissed, Star, MessageSquare, TrendingUp } from 'lucide-react';

const API_BASE = 'http://localhost:3000/api';
const BUSINESS_ID = 'test-biz-qr';

const StatCard = ({ label, value, icon: Icon, trend, trendType }) => (
  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-2xl ${
        label === 'Missed Calls' ? 'bg-orange-50 text-orange-600' :
        label === 'Google Reviews' ? 'bg-blue-50 text-trust-blue' :
        label === 'Private Feedback' ? 'bg-purple-50 text-purple-600' :
        'bg-green-50 text-green-600'
      }`}>
        <Icon size={24} />
      </div>
      {trend && (
        <span className={`text-sm font-medium px-2 py-1 rounded-lg ${
          trendType === 'up' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
        }`}>
          {trendType === 'up' ? '+' : '-'}{trend}%
        </span>
      )}
    </div>
    <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
    <div className="text-sm text-gray-500 font-medium">{label}</div>
  </div>
);

const Stats = () => {
  const [data, setData] = useState({
    missedCalls: 0,
    googleReviews: 0,
    privateFeedback: 0,
    averageRating: '0.0'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/dashboard/stats?businessId=${BUSINESS_ID}`)
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching stats:', err);
        setLoading(false);
      });
  }, []);

  const stats = [
    { label: 'Missed Calls', value: data.missedCalls.toString(), icon: PhoneMissed, trend: '12', trendType: 'down' },
    { label: 'Google Reviews', value: data.googleReviews.toString(), icon: Star, trend: '8', trendType: 'up' },
    { label: 'Private Feedback', value: data.privateFeedback.toString(), icon: MessageSquare, trend: '2', trendType: 'up' },
    { label: 'Avg Rating', value: data.averageRating, icon: TrendingUp, trend: '5', trendType: 'up' },
  ];

  if (loading) {
    return <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
      {[1,2,3,4].map(i => <div key={i} className="h-32 bg-gray-100 rounded-3xl"></div>)}
    </div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, idx) => (
        <StatCard key={idx} {...stat} />
      ))}
    </div>
  );
};

export default Stats;
