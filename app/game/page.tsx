'use client';

import React from 'react';
import Status from '../components/Status';
import Board from '../components/Board';

const GamePage: React.FC = () => {
    return (
        <div className="game-container">
            <h1>Tic-Tac-Toe</h1>
            <Status />
            <Board />


        </div>
    );
};

export default GamePage;