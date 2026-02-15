import React from "react";
import { NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import CreateProduct from "./pages/CreateProduct.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container topbar__inner">

          
          <div className="brand">
            
            <div>
              <h1 className="brand__title">Dominio Smart</h1>
              <p className="brand__sub">Tudo que você procura está aqui!</p>
            </div>
          </div>

          <nav className="nav" aria-label="Navegação principal">
            <NavLink className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`} to="/">
              Produtos
            </NavLink>
            <NavLink className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`} to="/cadastrar">
              Cadastrar
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="container main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cadastrar" element={<CreateProduct />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <span>© 2025 Betel Soluções em TI. Site desenvolvido por Kennoly Vieira.</span>
        </div>
      </footer>
    </div>
  );
}
