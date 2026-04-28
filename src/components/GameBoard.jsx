import { useState } from "react";

const initialGameBoard = [
	['', '', ''],
	['', '', ''],
	['', '', '']
];

export default function GameBoard({ onSelectSquare, activePlayerSymbol }) {
	const [gameBoard, setGameBoard] = useState(initialGameBoard);

	function handleSelectSquare(rowIndex, colIndex) {
		setGameBoard((prevGameBoard) => {
			const updateBoard = [...prevGameBoard.map(innerArray => [...innerArray])];
			updateBoard[rowIndex][colIndex] = activePlayerSymbol;
			return updateBoard;
		});

		onSelectSquare();
	}	
	return (
		<ol id="game-board">
			{gameBoard.map((row, rowIndex) => 
				<li key={rowIndex}>
					<ol>
						{row.map((playerSymbol, colIndex) => 
							<li key={colIndex}>
								<button onClick={() => handleSelectSquare(rowIndex, colIndex)}>
									{playerSymbol}
								</button>
							</li>
						)}	
					</ol>
				</li>
			)}
		</ol>
		)
}