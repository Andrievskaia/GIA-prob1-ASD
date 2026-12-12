import React, {useState} from 'react';
import './Main.css';
import Title from '../components/Title';
import Cars from '../components/Cars';
import Feedback from '../components/Feedback';


const Main = React.forwardRef(
    function Main({}, ref) {
        /*const pages = {
            Dessert: <Dessert/>,
            Coffee: <Coffee/>,
            Breakfast: <Breakfast/>,
            Books: <Books/>
            <div ref={ref.Menu}>
                    <Menu setPage={setPage} setModalBox={setModalBox}></Menu>
                    { pages[page] }
                </div>
        }*/
        return (
            <div className="Main">
                <Title/>
                <Cars/>
                <Feedback/>
            </div>
        );
    }
)

export default Main;