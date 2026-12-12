import React, {useRef, useState} from 'react';
import './App.css';
import Header from './components/Header';
import Main from './views/Main';
import Footer from './components/Footer';
import Busket from './views/Busket';
import Application from './views/Application';


function App() {
  const[page, setPage] = useState('Main')
  const[setModalBox] = useState('none')

   const refs = {
      Footer: useRef(),
      Main: {
         Menu: useRef(),
      }
   }

   const pages = {
      Main: <Main ref={refs.Main}/>,
      Busket: <Busket/>,
      Application: <Application/>,
  }


  return (
    <div className="App">
      <Header setPage={setPage} setModalBox={setModalBox} refs={refs}/>
      { pages[page] }
      <div ref={refs.Footer}>
        <Footer/>
      </div>
    </div>
  );
}

export default App;
