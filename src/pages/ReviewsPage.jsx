import { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { Star, MessageSquare, Plus } from 'lucide-react';

const ReviewsPage = () => {
  const { reviews, employees } = useData();
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('received');

  let displayReviews = [];
  if (currentUser.role === 'Admin') {
    displayReviews = reviews;
  } else if (currentUser.role === 'Manager') {
    displayReviews = activeTab === 'given' 
      ? reviews.filter(r => r.reviewerId === currentUser.id)
      : reviews.filter(r => r.revieweeId === currentUser.id);
  } else {
    displayReviews = reviews.filter(r => r.revieweeId === currentUser.id);
  }

  const getEmployeeName = (id) => {
    const emp = employees.find(e => e.id === id);
    return emp ? emp.name : 'Unknown';
  };

  const StarRating = ({ rating }) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map(star => (
          <Star 
            key={star} 
            size={16} 
            fill={star <= rating ? 'var(--warning-500)' : 'transparent'} 
            color={star <= rating ? 'var(--warning-500)' : 'var(--surface-300)'} 
          />
        ))}
      </div>
    );
  };

  return (
    <div className="fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">Performance Reviews</h2>
          <p className="text-secondary text-sm">View and manage employee performance</p>
        </div>
        {(currentUser.role === 'Admin' || currentUser.role === 'Manager') && (
          <button className="login-btn flex items-center gap-2" style={{ width: 'auto', padding: '0.5rem 1rem' }}>
            <Plus size={18} />
            <span>New Review</span>
          </button>
        )}
      </div>

      {currentUser.role === 'Manager' && (
        <div className="flex gap-4 mb-6" style={{ borderBottom: '1px solid var(--border-color)' }}>
          <button 
            onClick={() => setActiveTab('received')}
            style={{ 
              padding: '0.75rem 1.5rem', 
              background: 'none', 
              border: 'none', 
              borderBottom: activeTab === 'received' ? '2px solid var(--primary-600)' : '2px solid transparent',
              color: activeTab === 'received' ? 'var(--primary-600)' : 'var(--text-secondary)',
              fontWeight: activeTab === 'received' ? 600 : 500,
              cursor: 'pointer'
            }}
          >
            My Reviews
          </button>
          <button 
            onClick={() => setActiveTab('given')}
            style={{ 
              padding: '0.75rem 1.5rem', 
              background: 'none', 
              border: 'none', 
              borderBottom: activeTab === 'given' ? '2px solid var(--primary-600)' : '2px solid transparent',
              color: activeTab === 'given' ? 'var(--primary-600)' : 'var(--text-secondary)',
              fontWeight: activeTab === 'given' ? 600 : 500,
              cursor: 'pointer'
            }}
          >
            Reviews Given
          </button>
        </div>
      )}

      <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
        {displayReviews.map((review) => {
          const avgRating = (review.technical + review.communication + review.teamwork + review.problemSolving + review.leadership) / 5;
          return (
            <div key={review.id} className="card">
              <div className="flex justify-between items-start mb-4 pb-4" style={{ borderBottom: '1px solid var(--border-color)' }}>
                <div className="flex items-center gap-3">
                  <div className="avatar">{getEmployeeName(review.revieweeId).charAt(0)}</div>
                  <div>
                    <h3 className="font-bold">{getEmployeeName(review.revieweeId)}</h3>
                    <p className="text-xs text-secondary">Review by: {getEmployeeName(review.reviewerId)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary-600">{avgRating.toFixed(1)}</div>
                  <div className="text-xs text-secondary">{review.date}</div>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-secondary">Technical Skills</span>
                  <StarRating rating={review.technical} />
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-secondary">Communication</span>
                  <StarRating rating={review.communication} />
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-secondary">Teamwork</span>
                  <StarRating rating={review.teamwork} />
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-secondary">Problem Solving</span>
                  <StarRating rating={review.problemSolving} />
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-secondary">Leadership</span>
                  <StarRating rating={review.leadership} />
                </div>
              </div>

              <div className="bg-surface-50 p-3 rounded-md text-sm mt-4 relative">
                <MessageSquare size={16} className="absolute text-surface-400" style={{ top: '12px', left: '12px' }} />
                <p style={{ paddingLeft: '24px', color: 'var(--text-secondary)', fontStyle: 'italic' }}>"{review.comments}"</p>
              </div>
            </div>
          );
        })}
      </div>

      {displayReviews.length === 0 && (
        <div className="card text-center p-8 mt-4 text-secondary">
          <Star size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
          <h3 className="text-lg font-medium mb-2">No reviews found</h3>
          <p>There are no performance reviews to display here.</p>
        </div>
      )}
    </div>
  );
};

export default ReviewsPage;
