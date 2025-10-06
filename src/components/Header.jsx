import React from "react";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="brand">
        <div className="logo">AJ</div>
        <div className="info">
          <h1>Angkasa Jaya</h1>
          <p>Maskapai Penerbangan Domestik</p>
        </div>
      </div>

      <nav className="nav">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#fleet">Fleet</a>
        <a href="#destinations">Destinasi</a>
        <a href="#contact">Contact</a>
      </nav>

      <a className="cta" href="#booking">Booking</a>
    </header>
  );
}
