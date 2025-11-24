// src/components/common/Header.js

import React from "react";
import "./Header.css";
// Verifique o caminho correto do seu logo SVG
import { ReactComponent as IntellectraLogo } from "../../assets/logo_intellectra.svg";

function Header() {
  return (
    <header className="header-container">
      <div className="header-left-section">
        <IntellectraLogo className="header-logo-icon" /> 
        <h1 className="header-title">INTELLECTRA</h1> 
      </div>

      <div className="header-search-area"> {/* Agrupa input e botão de pesquisa */}
        <input
          type="text"
          placeholder="Pesquisar..."
          className="header-search-input"
        />
        <button type="submit" className="header-search-button">
          <i className="bi bi-search"></i>
        </button>
      </div>
    </header>
  );
}

export default Header;