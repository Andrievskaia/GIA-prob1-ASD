import React from 'react';
import './Cars.css';
import Car1 from '../image/KIARIOX.png';
import Car2 from '../image/toyota-sedan.jpg';

function Cars() {
    return(
        <div className="Cars">
            <h1>Наш автопарк</h1>
            <div className='Cars-container'>
                <div className='Cars1'>
                    <img scr = {Car1} alt="Car1"></img>
                    <div className='Cars-blok'>
                        <h1>KIA RIO X</h1>
                        <h2>17000 р. в сутки</h2>
                    </div>
                </div>
                <div className='Cars1'>
                    <div className='Cars-img'>
                        <img scr = {Car2} alt="Car2"></img>
                    </div>
                    <div className='Cars-blok'>
                        <h1>TOYOTA SEDAN</h1>
                        <h2>20000 р. в сутки</h2>
                    </div>
                </div>
                <div className='Cars1'>
                    <div className='Cars-blok'>
                        <h1></h1>
                        <h2></h2>
                        <h2></h2>
                        <p></p>
                    </div>
                </div>
                <div className='Cars1'>
                    <div className='Cars-blok'>
                        <h1></h1>
                        <h2></h2>
                        <h2></h2>
                        <p></p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cars;