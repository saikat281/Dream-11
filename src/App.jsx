
import { Suspense, useState } from 'react';
import './App.css'
import Banner from './Components/Homepage/Banner/Banner'
import Nav from './Components/Navbar/Nav'
import Players from './Components/Homepage/Players/Players';
import { ToastContainer } from 'react-toastify';
import Footer from './Components/Footer/Footer';


const fetchPlayer = async()=>{
  const res = fetch("/Data.json");
  return (await res).json();
}


function App() {

    const playersPromise = fetchPlayer();
    const [coin,setCoin] = useState(50000);

  return (
    <>
      
      <Nav coin={coin}></Nav>
      <Banner></Banner>

      <Suspense fallback={<span className="loading loading-ring loading-xl"></span>}>
        <Players playersPromise={playersPromise} coin={coin}  setCoin={setCoin}></Players>
      </Suspense>

      <Footer></Footer>

      {/* React Toastify */}
      <ToastContainer />
    </>
  )
}

export default App
