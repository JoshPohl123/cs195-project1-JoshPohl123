# cs195-project1-JoshPohl123
Welcome to Music Tiles, a Piano Tiles/Guitar Hero Remake. This game is designed for keyboard use, so if you are on mobile
I would suggest getting a wireless keyboard or switch to a PC. If you choose to play on mobile with a keyboard
play vertically.

## Core Features:

- Landing Page
- Header score board, featuring high score, current score, and a stop button
- Game board that features stateful storage of game pieces that is togglable by start/stop controls
- Audio features that mesh with the games functions (current song, song rotation, wrong input, game over)
- Modals features for difficulty selection, game instructions, and game over notification
- Reactive game components (falling animation, color changing)
- Features Endless play for high score achievers, and simple lose conditions (3 mistakes or stop button)

## Learn Something New Feature:
- I learned how to use localStorage using javascript
- I learned how to create modals
- I learned about how to utilize html elements as Object Oriented Classes

## How To Play:
This game runs and endless amount of music. As the music plays blocks fall from the SKY!!! When the blocks
reach the bottom row of the screen press the arrow key that matches with the icon on the block (those are the notes)
to score points. Your goal is to get as many points as you can!


Watch out for pressing the wrong key, 3 wrong presses and it is GAME OVER!!!
Don't worry, this game is not too punishing, if you miss pressing a key and a block passes then you are safe.
The only downside is you don't get points for missed blocks. If you wish for the game to end early, just press the
stop button.


There are 3 difficulties: Easy, Medium, and Hard. They only change the speed that the blocks fall.


Got all of that???


## Sources:

https://chatgpt.com/share/68e317bc-5f4c-8000-ba6a-906e06789ce1 (gameBoard.js 47-60)
Helped remind me how to manipulate nested DOM objects


https://chatgpt.com/share/68e40d9f-91c4-8000-9c58-4b97a508f337 (gameBoard.js 117-153)
Help show me how to use local storage. I used prompted for learning how to track
the location and update the location of my notes using local storage as a source of truth


https://chatgpt.com/share/68e42637-ef68-8000-9e89-b345c6d6fcb2 (gameBoard.js 46-217)
Used to optimize and remove/limit collisions on from updating the game board.
The modifications that ChatGPT did showed me I was trying to remove notes in a weird order
and was reloading the window too much. This was causing collisions with the setInterval by triggering the note 
creation function too often, thus making multiple notes instead of 1.


https://chatgpt.com/share/68e6af25-58e4-8000-94d3-3b8d9fd07cd0 (gameBoard.js 28-43) (index.html 17-25)
Showed me how to utilize bootstrap instances for utilizing modal commands without buttons


https://chatgpt.com/share/68e6c04a-d4a4-8000-808c-7ab7c17395d7 (gameBoard.js 10-14)
Helped debug slow initial audio play. I learned that if you load the audio at the time of play
there can be a delay because the program is trying to load the audio file and play in a short time frame

https://chatgpt.com/share/68e8a6d9-5780-8000-9338-abe9f86afd8c (gameBoard.js 219)
Showed me I was missing the index for grabbing the html element I wanted.

https://chatgpt.com/share/68e98e38-98f8-8000-9362-c171d13b40c9
Gave me the code and instructions for using a python module to convert
youtube videos to mp3 files to use as audios for my game. I did not know
there was a python module for doing this and it was very useful

https://chatgpt.com/share/68e99793-f728-8000-b304-58c3a74af126
Made header mobile responsive

https://elevenlabs.io/app/sound-effects
I used elevenlabs to make the sounds effects for my game

https://suno.com/create (song1, song2)
I used Suno to create 2 songs for my game to play

AI Reflection:
Using AI was great for filling in the knowledge gap of what functions are out there with javascript, along 
with understanding how to optimize my javascript/DOM interactions. Those are the areas that I had the most 
help with AI, and was a key learning tool in assemblying all of my project's pieces. Besides the re-arranging of some 
actions, ChatGPT only gave me the simple lines of code I need to know in order to build apon my game. The most clear example of that
is when it showed me how to create and store objects in localStorage. From there I was able to add additional localStorage fields and items
to my fields unassisted. ChatGPT was also great for adding mobile friendly styling on to the styling I wanted.

https://getbootstrap.com/docs/5.3/getting-started/introduction/
Used for components/styling

https://www.w3schools.com/html/default.asp
HTML documentation guide

https://www.youtube.com/watch?v=HXjAm_Tlj3E (song3)
Shaboozey - Good News (repost)

https://www.youtube.com/watch?v=R533DDds3RY (song4)
Bruno Mars - Count on Me (repost)

https://www.youtube.com/watch?v=UlyIKdSmq0Y (song5)
Sing 2 | There's Nothing Holdin' Me Back Song | Sing 2