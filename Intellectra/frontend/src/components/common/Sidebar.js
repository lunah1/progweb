// frontend/src/components/common/Sidebar.js

import React from "react";
// Se usar o React Router DOM (Recomendado para rotas):
import { Link } from 'react-router-dom';
import './Sidebar.css';

// Item reutilizável da barra lateral
const SidebarItem = ({ iconClass, text, to }) => {
  // O componente Link navegará para a rota 'to'
  return (
    <Link to={to} className="sidebar-item">
      <i className={iconClass}></i>
      <span className="sidebar-text">{text}</span>
    </Link>
  );
};

function Sidebar() {
  return (
    <nav className="sidebar-container">
      <SidebarItem iconClass="bi bi-house-door" text="Home" to="/" />
      <SidebarItem iconClass="bi bi-trash" text="Trash" to="/trash" />
      <SidebarItem iconClass="bi bi-plus-circle" text="Create" to="/create" />
    </nav>
  );
}

export default Sidebar;