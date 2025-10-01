import React, { useState, useEffect } from 'react';
import { MessageSquare, Send, CheckCircle, Star, User, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  feedback: string;
  timestamp: string;
}

export function Feedback() {
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const { user, isAdmin } = useAuth();

  useEffect(() => {
    // Load reviews from localStorage
    const savedReviews = localStorage.getItem('userReviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback.trim() && rating > 0 && user) {
      const newReview: Review = {
        id: Date.now().toString(),
        userId: user.id,
        userName: user.name,
        rating,
        feedback: feedback.trim(),
        timestamp: new Date().toISOString()
      };

      const updatedReviews = [newReview, ...reviews];
      setReviews(updatedReviews);
      localStorage.setItem('userReviews', JSON.stringify(updatedReviews));

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFeedback('');
        setRating(0);
      }, 3000);
    }
  };

  const deleteReview = (reviewId: string) => {
    const updatedReviews = reviews.filter(review => review.id !== reviewId);
    setReviews(updatedReviews);
    localStorage.setItem('userReviews', JSON.stringify(updatedReviews));
  };

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  const fiveStarPercentage = reviews.length > 0
    ? ((reviews.filter(review => review.rating === 5).length / reviews.length) * 100).toFixed(1)
    : '0.0';

  return (
    <div className="relative z-10 pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <MessageSquare className="w-8 h-8 text-saffron-600 dark:text-saffron-400 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Feedback & Reviews</h1>
          </div>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Share your experience and help us improve our platform for the spiritual community.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center border border-gold-200/50 dark:border-gold-800/50">
            <div className="text-3xl font-bold text-saffron-600 dark:text-saffron-400 mb-2">{reviews.length}</div>
            <div className="text-gray-600 dark:text-gray-400">Total Reviews</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center border border-gold-200/50 dark:border-gold-800/50">
            <div className="text-3xl font-bold text-yellow-500 mb-2">{averageRating}</div>
            <div className="text-gray-600 dark:text-gray-400">Average Rating</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center border border-gold-200/50 dark:border-gold-800/50">
            <div className="text-3xl font-bold text-green-500 mb-2">{fiveStarPercentage}%</div>
            <div className="text-gray-600 dark:text-gray-400">5-Star Ratings</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Feedback Form */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Leave Your Feedback</h2>
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 border border-gold-200/50 dark:border-gold-800/50">
              {!user ? (
                <div className="text-center py-8">
                  <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Sign In Required</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Please sign in to leave feedback and reviews.
                  </p>
                </div>
              ) : isSubmitted ? (
                <div className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Thank You!</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Your feedback has been submitted successfully.
                  </p>
                  <div className="text-saffron-600 dark:text-saffron-400 text-lg">
                    🙏 Namaste
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {/* Rating Section */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Rate Your Experience
                    </h3>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className={`p-2 transition-colors duration-200 ${
                            star <= rating ? 'text-yellow-500' : 'text-gray-300 dark:text-gray-600 hover:text-yellow-400'
                          }`}
                        >
                          <Star className="w-8 h-8 fill-current" />
                        </button>
                      ))}
                      {rating > 0 && (
                        <span className="ml-4 text-gray-600 dark:text-gray-400">
                          {rating === 1 && "Poor"}
                          {rating === 2 && "Fair"}
                          {rating === 3 && "Good"}
                          {rating === 4 && "Very Good"}
                          {rating === 5 && "Excellent"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Feedback Text */}
                  <div className="mb-6">
                    <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Share Your Thoughts
                    </label>
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      className="w-full h-32 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-saffron-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                      placeholder="Tell us about your experience with our platform..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!feedback.trim() || rating === 0}
                    className="w-full bg-saffron-600 hover:bg-saffron-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Submit Review
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Reviews Display */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Community Reviews</h2>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {reviews.length === 0 ? (
                <div className="text-center py-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gold-200/50 dark:border-gold-800/50">
                  <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No reviews yet. Be the first to share your experience!</p>
                </div>
              ) : (
                reviews.map((review) => (
                  <div key={review.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-4 border border-gold-200/50 dark:border-gold-800/50">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-saffron-100 dark:bg-saffron-900 rounded-full flex items-center justify-center mr-3">
                          <User className="w-4 h-4 text-saffron-600 dark:text-saffron-400" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{review.userName}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">{formatDate(review.timestamp)}</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <div className="flex items-center mr-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300 dark:text-gray-600'
                              }`}
                            />
                          ))}
                        </div>
                        {isAdmin && (
                          <button
                            onClick={() => deleteReview(review.id)}
                            className="text-maroon-500 hover:text-maroon-700 transition-colors"
                            title="Delete Review"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">{review.feedback}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Your feedback helps us preserve and share the timeless wisdom of Hindu Dharma with the world.
          </p>
          <p className="text-sm text-saffron-600 dark:text-saffron-400 mt-2">
            All reviews are appreciated and help build our spiritual community. 🕉️
          </p>
        </div>
      </div>
    </div>
  );
}