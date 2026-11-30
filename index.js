const gameboard= document.querySelector("#gameBoard");
const ctx = gameboard.getContext("2d"); //getting context of gameboard.
const  scoreText= document.querySelector("#scoreText");
const resetBtn= document.querySelector("#resetBtn");
const gameWidth = gameboard.width;
const gameHeight = gameboard.height;
const boardBackground= "black";
const snakeColor = "green";
const snakeBorder = "white"; 
const foodColor  = "red";
const unitSize=25 ;
let  running = false; // to check if the game is running
let xVelocity = unitSize;  // positive means to move to the right. negative means to go left.
let yVelocity = 0; // + means up, - means down\
let foodX;
let foodY; 

let score = 0;

// snake is an array of object/[parts]
let snake = [ // each object is acreateFood(); body part of the snake, and they each have their own x and y cords.
        {x: unitSize *4, y:0}, 
        {x: unitSize *3, y:0}, 
        {x: unitSize *2, y:0}, 
        {x:unitSize , y:0}, 
        {x:0, y:0},
];

window.addEventListener("keydown", changeDirection);
resetBtn.addEventListener("click", resetGame);

gameStart();


function gameStart(){
        running= true;
        scoreText.textContent= score;
        createFood();
        drawFood();
        nextTick();

};
function nextTick(){
        if(running){ 
            setTimeout(()=>{
                clearBoard ();
                drawFood();
                moveSnake();
                drawSnake();
                checkGameOver();
                nextTick();
            }, 75);
        }
        else {
            displayGameOver();
        }
};
function clearBoard(){ // boardbackground was picked already, and fillRect takes 4 parameters, (0 means from top left ), (0 means from the top right corner, and width and height have been set)
    ctx.fillStyle = boardBackground;
    ctx.fillRect (0,0,gameWidth, gameHeight);
}; // repaints the board
function createFood(){
        function randomFood(min, max) {
            const randNum = Math.floor((Math.random() * (max-min)+min)  / unitSize) * unitSize; // trying to split the board into spaces(first part) 
            return randNum;
        }
        foodX = randomFood(0, gameWidth - unitSize);
        foodY = randomFood(0, gameHeight - unitSize);

        console.log(foodX); 
};
function drawFood(){
    ctx.fillStyle = foodColor;
    ctx.fillRect (foodX, foodY, unitSize,unitSize) ;
}; // moves the food.
function moveSnake(){
    const head ={x: snake[0].x + xVelocity,
                 y: snake[0].y + yVelocity}; // how far we are moving + means left and - means right
                 snake.unshift(head); // addds 1 or more element to the start of an array and retunrs the new length of that array.(modifies og rather than making a new one.)
                 // if food was eaten
                 if (snake[0].x == foodX && snake[0].y ==foodY){ 
                    score +=1;
                    scoreText.textContent = score; 
                    createFood();
                 }
                 else {
                    snake.pop();
                 }
};
function drawSnake(){
    ctx.fillStyle = snakeColor;
    ctx.strokeStyle = snakeBorder; 
    snake.forEach(snakePart => { 
        ctx.fillRect(snakePart.x, snakePart.y, unitSize, unitSize);
        ctx.strokeRect(snakePart.x, snakePart.y, unitSize, unitSize);

    })
};
function changeDirection(event){
    const keyPressed = event.keyCode;
    const LEFT =37 ;
    const RIGHT = 39;
    const UP = 38;
    const DOWN = 40 ; // allows you to figure out where the snake is going.

    const goingUP= (yVelocity == -unitSize); // unitsize is +, if the unitSize becomes - then we are going up y axis
    const goingDOWN= (yVelocity == unitSize); 
    const goingLEFT= (xVelocity == -unitSize); //left = - on x axis
    const goingRIGHT= (xVelocity == unitSize);

    switch(true) { 
        case(keyPressed == LEFT && !goingRIGHT): // implementing the rule that doesnt let snake back into itself. (first part)
            xVelocity = -unitSize; // limits option to left alone
            yVelocity = 0; // doesnt let you go up or down.
            break;
        case(keyPressed == UP && !goingDOWN): 
            xVelocity = 0;
            yVelocity = -unitSize;
            break;
            case(keyPressed == RIGHT && !goingLEFT): 
            xVelocity = unitSize;
            yVelocity = 0;
            break;
            case(keyPressed == DOWN && !goingUP): 
            xVelocity = 0;
            yVelocity = unitSize;
            break;
    }
};
function checkGameOver(){
    switch(true) { 
        case (snake[0].x < 0): //means we have gone over the border on the left side.
            running = false;
            break;
        case ( snake[0].x >= gameWidth): // check for right border. 
            running = false;
            break;
        case ( snake[0].y < 0): // check for TOP border. 
            running = false;
            break;
        case ( snake[0].y >= gameHeight): // check for BOTTOM border. 
            running = false;
            break;
    }
     // implementing the rule that doesnt let snake back into itself. (second part )
     for( let i=1 ; i<snake.length; i+=1) { 
        if(snake[i].x == snake[0].x && snake[i].y ==snake[0].y) // if head of snake == one of the body parts...
        running = false;

     }
};
function displayGameOver(){
    ctx.font = "50px MV boli" ;
    ctx.fillStyle = "pink" ;
    ctx.textAlign = "center" ;
    ctx.fillText ("FAHHH!!!", gameWidth / 2, gameHeight / 2);
    running = false;
};
function resetGame(){
    score =0 ;
    xVelocity =unitSize;
    yVelocity = 0;
    snake = [ // each object is acreateFood(); body part of the snake, and they each have their own x and y cords.
        {x: unitSize *4, y:0}, 
        {x: unitSize *3, y:0}, 
        {x: unitSize *2, y:0}, 
        {x:unitSize , y:0}, 
        {x:0, y:0},
    ];
gameStart();
};