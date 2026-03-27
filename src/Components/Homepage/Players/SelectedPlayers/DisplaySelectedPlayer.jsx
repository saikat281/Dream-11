import React from 'react';
import { MdDeleteForever } from "react-icons/md";

const DisplaySelectedPlayer = ({coin,setCoin, player,selectedPlayer, setSelectedPlayer}) => {

    const deletePlayer = (player ) => {
        const filterPlayers = selectedPlayer.filter(Players => Players.player_name !== player.player_name);
        setSelectedPlayer(filterPlayers);
        setCoin(coin + player.price);
    }
    return (
        <div className='flex justify-between items-center shadow p-[16px]'>

            <div className='flex items-center gap-4'>
                <img className='w-[80px] h-[60px] rounded-[10px]' src={player.player_image} alt="" />
                <div>
                    <h2>{player.player_name}</h2>
                    <p>{player.batting_style}</p>
                </div>
            </div>
            <button onClick={() => deletePlayer(player)}
                className='text-red-600 cursor-pointer shadow p-[10px]'>
                <MdDeleteForever />
            </button>


        </div>
    );
};

export default DisplaySelectedPlayer;