import React from 'react';
import { AiFillStar, AiOutlineStar, AiOutlineDelete, AiOutlineCheckCircle } from 'react-icons/ai';

const ReviewCard = ({ review, isAdmin, onDelete }) => {
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i}>
        {i < rating ? (
          <AiFillStar className="text-pink-400 text-sm" />
        ) : (
          <AiOutlineStar className="text-gray-300 text-sm" />
        )}
      </span>
    ));
  };

  const initial = review.username ? review.username.charAt(0).toUpperCase() : '?';

  return (
    <div className="card-premium group relative p-6 bg-white/5 backdrop-blur-md rounded-[30px] border border-white/10 shadow-2xl hover:border-brand-pink/30 transition-all duration-500 animate-slide-up">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-pink to-brand-pink-light flex items-center justify-center text-white font-black shadow-sm">
            {initial}
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">{review.username}</h4>
            <div className="flex items-center space-x-1">
              {renderStars(review.rating)}
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-gray-500 font-medium">
            {new Date(review.date).toLocaleDateString()}
          </span>
          {review.isVerified && (
            <span className="flex items-center space-x-1 text-[10px] text-green-400 font-black uppercase tracking-widest mt-1">
              <AiOutlineCheckCircle size={12} />
              <span>Verified</span>
            </span>
          )}
        </div>
      </div>

      <p className="text-gray-300 text-sm leading-relaxed mb-4 italic">
        "{review.comment}"
      </p>

      {isAdmin && (
        <button
          onClick={() => onDelete(review._id)}
          className="absolute bottom-4 right-4 p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
          title="Delete Review"
        >
          <AiOutlineDelete size={18} />
        </button>
      )}
    </div>
  );
};

export default ReviewCard;
