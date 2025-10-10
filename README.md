# cs195-project1-JoshPohl123

Sources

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


https://elevenlabs.io/app/sound-effects
I used elevenlabs to make the sounds effects for my game

https://suno.com/create
I used Suno to create a song for my game to play


AI Reflection:
Using AI was great for filling in the knowledge gap of what functions are out there with javascript, along 
with understanding how to optimize my javascript/DOM interactions. Those are the areas that I had the most 
help with AI, and was a key learning tool in assemblying all of my project's pieces. Besides the re-arranging of some 
actions, ChatGPT only gave me the simple lines of code I need to know in order to build apon my game. The most clear example of that
is when it showed me how to create and store objects in localStorage. From there I was able to add additional localStorage fields and items
to my fields unassisted.


https://getbootstrap.com/docs/5.3/getting-started/introduction/
Used for components/styling

https://www.w3schools.com/html/default.asp
HTML documentation guide