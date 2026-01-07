import React, { useState } from 'react';
import { AiFillStar, AiOutlineStar, AiOutlineClose } from 'react-icons/ai';

const ReviewFormModal = ({ isOpen, onClose, onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) return alert('Please select a rating');
    if (comment.length < 10) return alert('Review must be at least 10 characters');
    onSubmit({ rating, comment });
    // Reset form
    setRating(0);
    setComment('');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all">
      <div className="w-full max-w-md bg-[#121212] border border-white/10 rounded-[40px] shadow-2xl p-8 relative overflow-hidden">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-gray-500 hover:text-white transition-colors"
        >
          <AiOutlineClose size={20} />
        </button>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-white">Share Your Glow ✨</h2>
          <p className="text-gray-400 text-sm font-medium">How was your JUST experience?</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col items-center">
            <div className="flex space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="transition-transform active:scale-90 hover:scale-110"
                >
                  {star <= (hoverRating || rating) ? (
                    <AiFillStar className="text-3xl text-brand-pink" />
                  ) : (
                    <AiOutlineStar className="text-3xl text-gray-600" />
                  )}
                </button>
              ))}
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-brand-pink mt-2">
              {rating > 0 ? `${rating} Stars` : 'Select Rating'}
            </span>
          </div>

          <div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us what you loved... (min 10 chars)"
              rows="4"
              maxLength="200"
              className="w-full p-6 bg-black/40 rounded-3xl border border-white/10 focus:border-brand-pink outline-none text-sm text-white placeholder-gray-600 transition-all resize-none"
            ></textarea>
            <div className="flex justify-between items-center px-2 mt-2">
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                {comment.length} / 200
              </span>
              {comment.length < 10 && comment.length > 0 && (
                <span className="text-[10px] text-orange-400 font-bold">Needs {10 - comment.length} more chars</span>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-pink text-white py-4 rounded-[30px] text-xs font-black uppercase tracking-widest shadow-[0_4px_0_rgb(160,20,80)] hover:brightness-110 active:scale-95 transition-all"
          >
            Submit Review 🚀
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReviewFormModal;
