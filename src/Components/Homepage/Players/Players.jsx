import React, { use, useState } from 'react';
import AvailablePlayers from './AvailabePLayers/AvailablePlayers';
import SelectedPlayers from './SelectedPlayers/SelectedPlayers';


const Players = ({playersPromise,coin,setCoin}) => {
    //onsole.log(playersPromise);
    const playersData  = use(playersPromise);
    const [selectedType,setSelectedType] = useState("Available");
    const [selectedPlayer,setSelectedPlayer] = useState([]);
    return (
        <div className='max-w-[1400px] mx-auto my-[60px]'>

            <div className='flex justify-between mb-[20px]'>
                {selectedType === "Available" ? <h1 className='font-bold text-3xl'>Available Players ({selectedPlayer.length}/{playersData.length})</h1> : <h2 className='font-bold text-3xl'>Selected Players</h2>}
                <div>
                    <button onClick={()=>setSelectedType("Available")} className={`btn ${selectedType === "Available" ? "bg-[#E7FE29]" : ""}  rounded-2xl rounded-r-none`}>Available</button>
                    <button onClick={()=>setSelectedType("Selected")} className={`btn ${selectedType === "Selected" ? "bg-[#E7FE29]" : ""}  rounded-2xl rounded-l-none`}>Selected ({selectedPlayer.length})</button>
                </div>
            </div>

            {selectedType === "Available" ? <AvailablePlayers playersData={playersData} coin={coin} setCoin={setCoin} selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer}></AvailablePlayers> : <SelectedPlayers coin={coin} setCoin={setCoin} selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer}></SelectedPlayers>}
            
        </div>
    );
};

export default Players;