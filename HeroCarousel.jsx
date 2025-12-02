// src/components/HeroCarousel.jsx
import React, { useState, useEffect } from 'react';
import './HeroCarousel.css'; // Import file CSS untuk styling

const HeroCarousel = () => {
  // Data gambar dan teks untuk setiap slide carousel
  const slides = [
    {
      id: 1,
      image: 'salad-buah-segar.jpeg', // Ganti dengan path gambar Anda
      // Jika gambar disimpan di folder public: '/images/salad-buah-segar.jpeg'
      title: 'Salad Buah Segar',
      description: 'Nikmati kesegaran buah-buahan pilihan untuk hari yang ceria.'
    },
    {
      id: 2,
      image: 'sayur-asem-jawa.jpeg', // Ganti dengan path gambar Anda
      title: 'Sayur Asem Jawa',
      description: 'Citarasa asam segar yang menggugah selera, cocok untuk makan siang.'
    },
    {
      id: 3,
      image: 'ayam-bakar-madu.jpeg', // Ganti dengan path gambar Anda
      title: 'Ayam Bakar Madu',
      description: 'Ayam bakar dengan bumbu madu spesial, lezat dan empuk.'
    },
    // Tambahkan lebih banyak slide sesuai kebutuhan
  ];

  const [currentSlide, setCurrentSlide] = useState(0); // State untuk melacak slide yang aktif

  // Fungsi untuk maju ke slide berikutnya
  const nextSlide = () => {
    setCurrentSlide((prevSlide) =>
      prevSlide === slides.length - 1 ? 0 : prevSlide + 1
    );
  };

  // Fungsi untuk mundur ke slide sebelumnya
  const prevSlide = () => {
    setCurrentSlide((prevSlide) =>
      prevSlide === 0 ? slides.length - 1 : prevSlide - 1
    );
  };

  // Fungsi untuk langsung menuju slide tertentu
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Efek untuk auto-slide setiap beberapa detik
  useEffect(() => {
    const autoSlide = setInterval(nextSlide, 5000); // Ganti 5000 dengan interval yang Anda inginkan (dalam ms)
    return () => clearInterval(autoSlide); // Bersihkan interval saat komponen di-unmount
  }, [currentSlide]); // Jalankan ulang efek ketika currentSlide berubah

  return (
    <div className="hero-carousel-container">
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div
            className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
            key={slide.id}
          >
            <img src={slide.image} alt={slide.title} />
            <div className="slide-content">
              <h2>{slide.title}</h2>
              <p>{slide.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tombol Navigasi (Previous dan Next) */}
      <button className="carousel-control prev" onClick={prevSlide}>
        &#10094; {/* Karakter panah kiri */}
      </button>
      <button className="carousel-control next" onClick={nextSlide}>
        &#10095; {/* Karakter panah kanan */}
      </button>

      {/* Indikator Dot */}
      <div className="carousel-dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;