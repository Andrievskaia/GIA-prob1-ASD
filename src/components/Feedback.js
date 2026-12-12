import React from 'react';
import './Feedback.css';


function Feedback() {
  return (
    <div className="Feedback">
        <h1>Наши отзывы</h1>
        <div className='Feedback-container'>
            <div className='Feedback-text'>
                <h1>Марина</h1>
                <h2>Постоянно заказываем у вас машины, все всегда чисто и аккуратно. 
                    Цены не кусаются, машина приезжает вовремя</h2>
            </div>
            <div className='Feedback-text'>
                <h1>Ольга</h1>
                <h2>Спасибо вам что выручили. Нужно было срочно ехать в деревню, а моя машина сломалась.
                    Оформила у вас доставку машины, Киа Рио Х, супер машинка.</h2>
            </div>
            <div className='Feedback-text'>
                <h1>Сергей</h1>
                <h2>Все отлично!</h2>
            </div>
        </div>
    </div>
  );
}

export default Feedback;