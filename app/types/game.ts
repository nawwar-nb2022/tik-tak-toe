// types/game.ts
export type SquareValue = 'X' | 'O' | null;
export type Winner = SquareValue | 'Draw' | null;

export interface GameContextType {
    board: SquareValue[];
    winner: Winner;
    isXNext: boolean;
    handleClick: (index: number) => void;
    resetGame: () => void;
}