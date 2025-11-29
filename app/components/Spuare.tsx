import React from 'react';
import { useGameContext } from '../context/GameContext';

const Square = ({ value, index }: { value: string | null, index: number }) => {
    const { handleClick } = useGameContext();

    return (
        <button
            className="square"
            onClick={() => handleClick(index)}
            disabled={value !== null} // Disable if already filled
        >
            {value}
        </button>
    );
};

export default Square;