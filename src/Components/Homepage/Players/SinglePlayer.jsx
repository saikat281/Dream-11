import React, { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { FaUser } from "react-icons/fa";
import { FaFlag } from "react-icons/fa";
const SinglePlayer = ({ player, coin, setCoin, selectedPlayer, setSelectedPlayer }) => {
    const [isSelected, setIsSelected] = useState(false);

    const handleSetCoin = () => {
        const newCoin = coin - player.price
        if (newCoin < 0) {
            toast.error("Not Enough Coin to purchase!");
            return;
        }
        else {
            setIsSelected(true);
            setCoin(coin - player.price);
            setSelectedPlayer([...selectedPlayer, player]);
            toast.success(`${player.player_name} is Selected`);
        }

    }

    return (
        <div>
            <div className="card bg-base-100 w-96 h-full shadow-sm  flex flex-col justify-between">
                <figure>
                    <img className='w-full'
                        src={player.player_image}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title"><FaUser />{player.player_name}</h2>
                    <div className='flex justify-between items-center'>
                        <div className='flex items-center gap-2'>
                            <FaFlag />
                            <p>{player.player_country}</p>
                        </div>
                    </div>

                    <div className="divider"></div>
                    <p className='font-semibold'>Rating</p>
                    <div className='flex justify-between items-center'>
                        <p className='font-semibold'>{player.batting_style}</p>
                        <p className='flex justify-end text-gray-600'>{player.bowling_style}</p>
                    </div>
                    <div className='flex justify-between items-center'>
                        <p className='font-semibold '>Price: $<span>{player.price}</span></p>
                        <button
                            onClick={() => handleSetCoin()}
                            disabled={isSelected}
                            className="btn">{isSelected === true ? "Selected" : "Choose Player"}</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SinglePlayer;