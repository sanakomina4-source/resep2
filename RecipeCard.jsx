// src/components/RecipeCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './RecipeCard.css';

// Hapus onToggleFavorite dan isFavorite dari props karena tidak digunakan di Home
const RecipeCard = ({ recipe }) => {
  const {
    id,
    name,
    category,
    rating,
    image 
    // Hapus description, cookingTime, difficulty, servings
  } = recipe;

  // Fungsi untuk menampilkan bintang rating (Diambil dari Kategori.jsx / RecipeCard.jsx lama)
  const renderRating = (rating) => {
    const displayRating = Math.round(rating * 2) / 2;
    const fullStars = Math.floor(displayRating);
    const hasHalfStar = displayRating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return (
      <span className="rating-stars">
        {'★'.repeat(fullStars)}
        {hasHalfStar ? '½' : ''}
        {'☆'.repeat(emptyStars)}
        <span className="rating-value">({rating.toFixed(1)})</span> 
      </span>
    );
  };
  
  // Menggunakan 'category' yang ada di object resep untuk tampilan
  const categoryDisplay = category || 'Tidak Ada Kategori';

  return (
    <Link 
        to={`/resep/${id}`} 
        key={id} 
        className='resep-card-link'
    >
        {/* Hapus is-favorite dan favorite-btn */}
        <div className='resep-card'> 
            
            {/* Image (Pastikan image ada, jika tidak, pakai placeholder) */}
            {image ? (
                <img src={image} alt={name} className='resep-card-img' />
            ) : (
                <div className='img-placeholder'>
                    <span className='recipe-emoji'>👨‍🍳</span>
                </div>
            )}

            <div className='resep-card-info'>
                <h3 className='resep-card-title'>{name}</h3>
                
                {renderRating(rating)}

                <p className='resep-card-category'>
                    Kategori: {categoryDisplay}
                </p>

                {/* Hapus description, meta-details, dan card-actions */}
            </div>
        </div>
    </Link>
  );
};

export default RecipeCard;