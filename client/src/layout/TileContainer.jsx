import React from 'react'
import Tile from '../component/Tile';

const TileContainer = React.memo(({ tiles, handleClick, isOver }) => {
    // console.log("container rendering");

    return (
        <div className='grid-container'>
            {
                tiles.map((item, index) => (
                    <Tile tileNo={index}
                        key={index}
                        handleClick={handleClick}
                        value={item}
                        isOver={isOver} />
                ))
            }
        </div>
    )
});

export default TileContainer