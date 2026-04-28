import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const FavoritesBar = ({ favoritesCount }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="favorites-bar">
      <div className="favorites-bar__links">
        <Link to="/gallery" className={`favorites-bar__link ${isActive('/gallery') ? 'is-active' : ''}`}>
          Галерея
        </Link>
        <Link to="/favorites" className={`favorites-bar__link ${isActive('/favorites') ? 'is-active' : ''}`}>
          Улюблені
        </Link>
        <Link to="/admin" className={`favorites-bar__link ${isActive('/admin') ? 'is-active' : ''}`}>
          Адмін
        </Link>
      </div>
      <p className="favorites-bar__count">Улюблені: {favoritesCount}</p>
    </div>
  );
};

export default FavoritesBar;
