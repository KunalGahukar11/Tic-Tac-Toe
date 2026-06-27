import React, { useCallback, useEffect, useState } from 'react'
import Heading from '../component/Heading'
import TileContainer from '../layout/TileContainer'

const winningPatterns = [
    [1, 2, 3], [4, 5, 6], [7, 8, 9],
    [1, 4, 7], [2, 5, 8], [3, 6, 9],
    [1, 5, 9], [3, 5, 7]
]

const Home = () => {
    const [player, setPlayer] = useState("X");
    const [board, setBoard] = useState(Array.from({ length: 9 }).fill(""));
    const [playerXLogs, setPlayerXLogs] = useState([]);
    const [playerOLogs, setPlayerOLogs] = useState([]);
    const [winner, setWinner] = useState("");
    const [isEnd, setIsEnd] = useState(false);

    const checkWinner = (playerLog) => {

        // const playerLog = player === "X" ? playerXLogs : playerOLogs;
        console.log(playerLog);


        const hasWon = winningPatterns.some((pattern) =>
            pattern.every((val) => playerLog.includes(val))
        );

        return hasWon;
    };

    const updateLog = (chance, val) => {
        let temp = chance === "X" ?
            [...playerXLogs] : [...playerOLogs]

        temp = [...temp, val + 1];

        if (temp.length >= 3) {
            let isWinner = checkWinner(temp);
            if (isWinner) {
                setWinner(chance);
                setIsEnd(true);
            }
        }

        chance === "X" ? setPlayerXLogs(temp) : setPlayerOLogs(temp);
    };

    const handleClick = (tileNo) => {
        if (!board[tileNo]) {
            let temp = [...board];
            temp[tileNo] = player;
            if (temp.every((val) => val !== "")) {
                setIsEnd(true);
                setWinner("D");
            }
            setBoard(temp);
            updateLog(player, tileNo);
            // console.log(playerXLogs, playerOLogs)
            setPlayer(player === "X" ? "O" : "X");
        }
    };

    const handleReset = () => {
        let temp = Array.from({ length: 9 }).fill("");
        setBoard(temp);
        setPlayer("X");
        setPlayerOLogs([]);
        setPlayerXLogs([]);
        setWinner("");
        setIsEnd(false);
    };

    // console.log(playerXLogs, playerOLogs);
    console.log(winner);

    return (
        <main>
            <header className='heading-container'>
                <div className='heading-left'>
                    <Heading title={"Tic Tac Toe"} />
                    <button className='start-btn' onClick={handleReset}>Start New Game</button>
                </div>
                <h3 className='heading-right'>
                    {isEnd ?
                        `${winner === "D"
                            ? 'Match Draw' :
                            `Player ${winner} won`}` :
                        `Player ${player} turn`}
                </h3>
            </header>
            <section className='grid-section'>
                <TileContainer tiles={board} handleClick={handleClick} isOver={isEnd} />
            </section>
        </main>
    )
}

export default Home