import React from 'react';
import './Application.css';


function Application() {
    return(
        <div className="Application">
        <h1>Забронировать автомобиль</h1>
        <div className='Form'>
            <div className='Form-write'>
                <h2>Марка автомобиля</h2>
                <input
                    type="text"/>
            </div>
            <div className='Form-write'>
                <h2>Класс автомобиля</h2>
                <input
                    type="text"/>
            </div>
            <div className='Form-write'>
                <h2>Тип кузова</h2>
                <input
                    type="text"/>
            </div>
            <div className='Form-write'>
                <h2>Дата и время начала аренды</h2>
                <input
                    type="data"/>
            </div>
            <div className='Form-write'>
                <h2>Способ получения</h2>
                <input
                    type="text"/>
            </div>
            <div className='Form-write'>
                <h2>Способ оплаты</h2>
                <input
                    type="text"/>
            </div>
            <div className='Form-write'>
                <h2>Имя и номер телефона</h2>
                <input
                    type="text"/>
            </div>
            <div className='button'>
                    <button type="submit">Зарегистрироваться</button>
            </div>
        </div>
    </div>
    );
}

export default Application;