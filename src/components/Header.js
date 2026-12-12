import React from 'react';
import './Header.css';


const scrollIntoView = (ref) => {
    if (ref.current) {
        ref.current.scrollIntoView({behavior: 'smooth'})
    }
}

function Header({setPage, refs}) {
  return (
    <div className="Header">
        <ul>
            <li onClick={() => setPage('Main')}>Главная</li>
            <li onClick={() => {scrollIntoView(refs.Footer)}}>Контакты</li>
            <li onClick={() => setPage('Application')}>Забронировать</li>
            <li onClick={() => setPage('Busket')}>Корзина</li>
        </ul>
    </div>
  );
}

export default Header;