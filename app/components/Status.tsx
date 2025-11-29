import React from 'react';

import { useGameContext } from '../context/GameContext';

const Status = () => {
    const { winner, isXNext, resetGame } = useGameContext();

    let status;
    if (winner === 'Draw') {
        status = 'Game is a Draw!';
    } else if (winner) {
        status = `Winner: ${winner}!`;
    } else {
        status = `Next Player: ${isXNext ? 'X' : 'O'}`;
    }

    return (
        <div className="status">
            <h2>{status}</h2>
            {(winner || winner === 'Draw') && (
                <button onClick={resetGame}>Start New Game</button>
            )}
        </div>
    );
};

export default Status;