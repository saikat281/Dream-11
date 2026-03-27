import React from 'react';
import { IoIosPerson } from "react-icons/io";
import DisplaySelectedPlayer from './DisplaySelectedPlayer';

const SelectedPlayers = ({ coin, setCoin, selectedPlayer, setSelectedPlayer }) => {
    console.log(selectedPlayer);
    return (
        <div>
            {/* <h1>Selected Players: {selectedPlayer.length}</h1> */}
            <div className='mt-[60px] space-y-[20px]'>
                {selectedPlayer.length === 0 ? 
                <div className='h-[400px] flex flex-col justify-center items-center shadow space-y-3'>
                    <h1 className='text-3xl font-bold'>No Players Selected Yet</h1>
                    <p className='font-semibold text-gray-500'>Go to Available tab to Select Player</p>
                </div> 
                : selectedPlayer.map((player, idx) => <DisplaySelectedPlayer coin={coin} setCoin={setCoin} player={player} selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer} key={idx}></DisplaySelectedPlayer>)


                }


            </div>


        </div>
    );
};

export default SelectedPlayers;