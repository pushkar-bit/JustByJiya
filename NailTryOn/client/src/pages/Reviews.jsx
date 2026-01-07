import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import ReviewCard from '../components/Reviews/ReviewCard';
import ReviewFormModal from '../components/Reviews/ReviewFormModal';
import ShimmerCard from '../components/ShimmerCard';
import { AiFillStar, AiOutlineMessage } from 'react-icons/ai';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const API_URL = '/api/reviews';

  const fetchReviews = useCallback(async () => {
    try {
      const res = await axios.get(API_URL);
      setReviews(res.data);
    } catch (err) {
      console.error('Fetch Reviews Error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleAddReview = async (data) => {
    try {
      const token = await user.getIdToken();
      await axios.post(API_URL, data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setIsModalOpen(false);
      fetchReviews();
      Swal.fire({
        icon: 'success',
        title: 'Review Posted! ✨',
        text: 'Thank you for your feedback!',
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
    } catch (err) {
      if (err.response?.status === 401) logout();
      Swal.fire('Error', 'Failed to post review. Please try again.', 'error');
    }
  };

  const handleDeleteReview = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#f3a683',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        const token = await user.getIdToken();
        await axios.delete(`${API_URL}/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchReviews();
        Swal.fire('Deleted!', 'Review has been removed.', 'success');
      } catch (err) {
        Swal.fire('Error', 'Failed to delete review.', 'error');
      }
    }
  };

  const filteredReviews = filter === 'All' 
    ? reviews 
    : reviews.filter(r => r.rating === parseInt(filter));

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen bg-brand-dark p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 space-y-6 md:space-y-0">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight italic drop-shadow-md">Customer Reviews ✨</h1>
            <p className="text-gray-400 font-medium mt-2">What our glow-getters say 💖</p>
          </div>
          
          <div className="flex items-center space-x-6">
             <div className="bg-white/5 backdrop-blur-md p-4 rounded-3xl border border-white/10 text-center min-w-[120px]">
                <div className="text-3xl font-black text-white flex items-center justify-center">
                  {averageRating} <AiFillStar className="text-brand-pink ml-1" />
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-1">
                  {reviews.length} Reviews
                </div>
             </div>
             <button 
                onClick={() => user ? setIsModalOpen(true) : navigate('/login')}
                className="bg-brand-pink text-white px-8 py-4 rounded-3xl shadow-[0_4px_0_rgb(160,20,80)] hover:brightness-110 hover:scale-105 active:scale-95 transition-all text-xs font-black uppercase tracking-widest"
             >
               Write a Review
             </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center space-x-2 mb-10 overflow-x-auto pb-4 no-scrollbar">
          {['All', '5', '4', '3', '2', '1'].map((star) => (
            <button
              key={star}
              onClick={() => setFilter(star)}
              className={`px-6 py-2 rounded-2xl text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                filter === star 
                  ? 'bg-gradient-to-r from-brand-pink to-brand-pink-light text-white shadow-[0_0_15px_rgba(234,56,142,0.6)] translate-y-[-2px]' 
                  : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {star === 'All' ? 'All Reviews' : `${star} Stars`}
            </button>
          ))}
        </div>

        {/* Review List */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => <ShimmerCard key={i} />)}
          </div>
        ) : filteredReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredReviews.map((review) => (
              <LazyLoad key={review._id} height={300} offset={100} once>
                <ReviewCard 
                  review={review} 
                  isAdmin={isAdmin}
                  onDelete={handleDeleteReview}
                />
              </LazyLoad>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 bg-white/5 backdrop-blur-xl rounded-full flex items-center justify-center shadow-lg border border-white/10 mb-6 transform rotate-12">
              <AiOutlineMessage className="text-brand-pink text-4xl" />
            </div>
            <h3 className="text-2xl font-black text-white">No reviews yet 💅</h3>
            <p className="text-gray-400 font-medium max-w-xs mt-2">
              {filter === 'All' 
                ? 'Be the first to glow! Share your experience with us ✨'
                : `No reviews match this filter 💖`}
            </p>
          </div>
        )}

        <ReviewFormModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onSubmit={handleAddReview}
        />

        {/* Footnote */}
        <div className="mt-24 text-center">
          <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.2em]">Verified reviews from actual glow-getters</p>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
