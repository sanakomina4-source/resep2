import React, { useState } from 'react';
import './LoginRegister.css';
import logo from '../assets/logo.png';
import { useNavigate } from 'react-router-dom';

const LoginRegister = () => {
  const [isActive, setIsActive] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegisterClick = () => setIsActive(true);
  const handleLoginClick = () => setIsActive(false);

  // Sign Up
  const handleSignUp = (e) => {
    e.preventDefault();
    if (name && email && password) {
      const savedUsers = JSON.parse(localStorage.getItem('users')) || [];

      // cek apakah nama sudah dipakai
      const isNameTaken = savedUsers.some(user => user.name === name);
      if (isNameTaken) {
        alert('Nama pengguna sudah dipakai, silakan gunakan nama lain!');
        return;
      }

      const newUser = { name, email, password };
      savedUsers.push(newUser);

      localStorage.setItem('users', JSON.stringify(savedUsers));
      localStorage.setItem('user', JSON.stringify(newUser)); // set user aktif

      navigate('/');
      window.location.reload(); // supaya Navbar langsung update
    } else {
      alert('Lengkapi semua field!');
    }
  };

  // Sign In
  const handleSignIn = (e) => {
    e.preventDefault();
    if (name && password) {
      const savedUsers = JSON.parse(localStorage.getItem('users')) || [];
      const foundUser = savedUsers.find(
        user => user.name === name && user.password === password
      );

      if (foundUser) {
        localStorage.setItem('user', JSON.stringify(foundUser)); // set user aktif
        navigate('/');
        window.location.reload(); // supaya Navbar langsung update
      } else {
        alert('Nama pengguna atau kata sandi salah!');
      }
    }
  };

  return (
    <div className="wrapper">
      <div className={`container ${isActive ? 'active' : ''}`} id="container">
        {/* Sign Up Form */}
        <div className="form-container sign-up">
          <form onSubmit={handleSignUp}>
            <img height="100px" src={logo} alt="Recipe Logo" />
            <h2>Buat Akun</h2>
            <span>Daftar dengan Nama Pengguna, Email & Kata Sandi</span>
            <input type="text" placeholder="Nama Pengguna" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="email" placeholder="Masukkan Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Masukkan Kata Sandi" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="submit">Sign Up</button>
          </form>
        </div>

        {/* Sign In Form */}
        <div className="form-container sign-in">
          <form onSubmit={handleSignIn}>
            <img height="100px" src={logo} alt="Recipe Logo" />
            <h2>Sign In</h2>
            <span>Masuk Dengan Nama Pengguna & Kata Sandi</span>
            <input type="text" placeholder="Nama Pengguna" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="password" placeholder="Masukkan Kata Sandi" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="submit">Sign In</button>
          </form>
        </div>

        {/* Toggle Container */}
        <div className="toggle-container">
          <div className="toggle">
            <div className="toggle-panel toggle-left">
              <h1>Selamat Datang</h1>
              <p>Masuk Dengan Nama Pengguna & Kata Sandi</p>
              <button className="hidden" onClick={handleLoginClick}>Sign In</button>
            </div>
            <div className="toggle-panel toggle-right">
              <h1>SIGN UP</h1>
              <p>Jika Kamu Belum Punya Akun Silakan Daftar Disini</p>
              <button className="hidden" onClick={handleRegisterClick}>Sign Up</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginRegister;