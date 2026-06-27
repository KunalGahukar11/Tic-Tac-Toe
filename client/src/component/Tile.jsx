import React from 'react'

const Tile = React.memo(({ tileNo, handleClick, value, isOver }) => {
    // console.log("tile rendering");
    return (
        <button
            className='tile'
            onClick={() => handleClick(tileNo)}
            disabled={isOver}
        >
            {value}
        </button>
    )
})

export default Tile