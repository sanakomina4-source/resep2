// src/pages/Home.jsx
import React from 'react';
import HeroCarousel from '../components/HeroCarousel'; 
import RecipeCard from '../components/RecipeCard'; 
import './Home.css'; 
// import { initialRecipes } from '../data/resep'; // Ganti dengan import data Anda

// Data dummy (Contoh data yang dibutuhkan RecipeCard)
const initialRecipes = [
    // Pastikan path image benar di proyek Anda
    { id: '1', name: 'Nasi Goreng Spesial', category: 'Masakan Indonesia', rating: 4.8, image: '../assets/NasiGorengSpesial.jpg' },
    { id: '2', name: 'Rendang Daging Sapi', category: 'Masakan Padang', rating: 4.9, image: '../assets/RendangDagingSapi.jpg' },
    { id: '3', name: 'Gado-Gado Fresh', category: 'Salad', rating: 4.6, image: '../assets/GadoGadoFresh.jpg' },
    // Tambahkan resep lain jika ingin lebih dari 3
];


const Home = () => {
  // Ambil 3 resep pertama untuk grid 3 kolom
  const popularRecipes = initialRecipes.slice(0, 3); 
  
  return (
    <div className='home-page'>
      
      {/* 1. Hero Carousel Section */}
      <section className='hero-section'>
        <HeroCarousel />
      </section>
      
      {/* 2. Bagian Resep Populer */}
      <section className='popular-recipes-section'>
        
        {/* Judul dan Subtitle sesuai Gambar Kedua */}
        <div className='popular-header'>
            <h2 className='section-title'>Resep Populer</h2>
            <p className='section-subtitle'>
                Temukan resep-resep terbaik yang paling banyak dicoba dan disukai oleh komunitas memasak kami
            </p>
        </div>
        
        <div className='popular-recipes-grid'>
          {popularRecipes.map(recipe => (
            <RecipeCard 
              key={recipe.id} 
              recipe={recipe} 
              // Hapus props isFavorite/onToggleFavorite
            />
          ))}
        </div>
      </section>
      
    </div>
  );
};

export default Home;