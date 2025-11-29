"use client"
import React, { createContext, useState, useContext, useMemo, useCallback } from 'react';

export type SquareValue = 'X' | 'O' | null;
export type Winner = SquareValue | 'Draw' | null;

interface GameContextType {
    board: SquareValue[];
    winner: Winner;
    isXNext: boolean;
    handleClick: (index: number) => void;
    resetGame: () => void;
}


const GameContext = createContext<GameContextType | undefined>(undefined);

const calculateWinner = (squares: SquareValue[]): Winner => {

    const lines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6],
    ];

    for (const [a, b, c] of lines) {

        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a] as Winner;
        }
    }

    if (squares.every(s => s !== null)) return 'Draw';

    return null;
};


export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {

    const [board, setBoard] = useState<SquareValue[]>(Array(9).fill(null));

    const [isXNext, setIsXNext] = useState<boolean>(true);

    console.log(board)
    const winner = useMemo(() => calculateWinner(board), [board]);

    const handleClick = useCallback((i: number) => {
        if (winner || board[i]) {
            return;
        }

        const newBoard = [...board];
        newBoard[i] = isXNext ? 'X' : 'O';

        setBoard(newBoard);
        setIsXNext(!isXNext);
    }, [board, isXNext, winner]);

    const resetGame = useCallback(() => {
        setBoard(Array(9).fill(null));
        setIsXNext(true);
    }, []);

    const contextValue: GameContextType = {
        board,
        winner,
        isXNext,
        handleClick,
        resetGame,
    };
    return (
        <GameContext.Provider value={contextValue} >
            {children}
        </GameContext.Provider>
    );
};

export const useGameContext = (): GameContextType => {
    const context = useContext(GameContext);

    if (context === undefined) {
        throw new Error('useGameContext must be used within a GameProvider');
    }

    return context;
};