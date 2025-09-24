import { useState, useEffect } from 'react';
import Card from './Card'
import defaultImage from '/vite.svg'

// I will need to 
    //  1. Create a shuffle function that shufles the created card positions
    //  2. each card will have to have a key, that key will be the fetch request parameter
    //     that will be given to the api for what type of image/giv I am searching for.  
    //  3. There will have to win and lose conditions for the game. Win if you memorize all
    //     of the cards, lose otherwise. Win or lose you will get to play again.
    //  4. Your highschore will be saved.   


function MemoryGame(){
    const [score, setScore] = useState(0);
    const [highScore, setHightScore] = useState(0);
    const [cardsInfo, setCardsInfo] = useState([
        {name: 'goku', isClicked: false, photo: ''}, {name: 'gohan', isClicked: false, photo: ''},
        {name: 'piccolo', isClicked: false, photo: ''}, {name: 'yamcha', isClicked: false, photo: ''}, 
        {name: 'bulma', isClicked: false, photo: ''}, {name: 'vegeta', isClicked: false, photo: ''}, 
        {name: 'frieza', isClicked: false, photo: ''}, {name: 'majin-boo', isClicked: false, photo: ''}, 
        {name: 'krillin', isClicked: false, photo: ''}, {name: 'goten', isClicked: false, photo: ''}, 
        {name: 'trunks', isClicked: false, photo: ''}, {name: 'videl', isClicked: false, photo: ''}
    ])

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function gameOver(){
        if(score > highScore){
            setHightScore(score);
        }

        setScore(0);
        setCardsInfo((prevCardsInfo => {
            return prevCardsInfo.map((cardInfo) => ({...cardInfo, isClicked: false}))
        }));
    }

    useEffect(() => {
    async function fetchImages() {
        const updated = await Promise.all(
        cardsInfo.map(async (card) => {
            try {
            const res = await fetch(
                `https://api.giphy.com/v1/gifs/translate?api_key=umJGLmPdZjOaKntTmS94PVLhuNUDuB4c&s=dragon-ball-z-${card.name}`
            );
            const data = await res.json();
            const url = data?.data?.images?.original?.url ?? defaultImage;
            return { ...card, photo: url };
            } catch (e) {
            console.error(`Error fetching ${card.name}`, e);
            return { ...card, photo: null };
            }
        })
        );
        setCardsInfo(updated);
    }

    fetchImages();
    }, []);


    function handleClick(cardName){
        const card = cardsInfo.find((cardInfo) => cardInfo.name === cardName);
        if(!card){
            console.warning(`Clicked card did not return information!`);
            return;
        }

        if(card.isClicked){
            gameOver();
            return
        }

        const newCardsInfo = cardsInfo.map(cardInfo => 
            cardInfo.name === card.name
                ? { ...cardInfo, isClicked: true } // new object, not mutated
                : cardInfo
            );


        setCardsInfo((prevCardsInfo) => newCardsInfo);
        setScore(score+1);

        setCardsInfo((prevCardsInfo) => shuffleArray([...prevCardsInfo]))
    }
    
    return(
        <div className="memory-game">
            <div className='score'>
                <h2>Score: {score}</h2>
                <h2>High score: {highScore}</h2>
            </div>

            <div className="cards-container">
                {cardsInfo.map((cardInfo) =>{
                    return (
                        <Card cardName={cardInfo.name} photo={cardInfo.photo} handleClick={() => handleClick(cardInfo.name)} key={cardInfo.name}/>
                    );
                })}
            </div>
        </div>
    );
}

export default MemoryGame;