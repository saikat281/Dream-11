import React from 'react';
import SinglePlayer from '../SinglePlayer';

const AvailablePlayers = ({ playersData,coin,setCoin,selectedPlayer,setSelectedPlayer}) => {
    return (
        <div className='grid grid-cols-3 gap-6' >

            {
                playersData.map((player,idx) => <SinglePlayer player={player} coin={coin} setCoin={setCoin} selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer}  key={idx}></SinglePlayer>)
            }

        </div>
    );
};

export default AvailablePlayers;