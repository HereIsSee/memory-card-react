import { useState, useEffect } from 'react';

function Card({cardName , photo, handleClick}){

    return(
        <div className="card" onClick={handleClick}>
            <img src={photo} alt={cardName} />
            <h2>{cardName}</h2>
        </div>
    );
}

export default Card;