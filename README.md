# Batting-Game
This Repo contains batting game which is responsive and interactive 

1. Key Parts of the Game
     . The game is built with three main parts that work together:
          1. The Look (HTML/CSS): This creates the screens you see, like the "Name" entry and the "Scoreboard."
          2. The Sound (Audio): You have a file named coin-flipped.mp3 which plays when the toss happens, making the game feel more real.
          3. The Brain (JavaScript): This is the most important part. It handles the logic, like counting runs, checking for wickets, and deciding the winner.

2. How the Game Works (The Flow)

          1. Preparation: You enter your name and pick a team.
          2. The Toss: You pick Heads or Tails. If you win, you choose to Bat or Bowl.
          3. Active Play: You use the Spacebar (on Desktop) or Tap the screen (on Mobile) to score runs or take wickets.
          4. Innings: Just like real cricket, once you lose 10 wickets, the teams switch roles.
          5. Target: The second team must chase the score set by the first team.

3. Smart Controls

          1. Responsive Logic: The game is "smart"—it knows if you are using a phone or a computer and automatically changes how you control the player.
          2. No Scrolling: The code is designed so that pressing the Spacebar won't make the web page jump up and down, keeping the focus on the match.

4. Realistic Rules

          1. Wicket Types: The game doesn't just say "Out." It randomly picks different ways to get out, like LBW, Bowled, or Caught Out.
          2. Timeout: If you wait too long (more than 5 seconds) to play a shot, the game can give you a "Timeout" wicket, just like a real match delay!

5. Final Result
   
          1. At the end of the match, the game hides the playing area and shows a clear "Won" or "Loss" screen based on whether you chased the target or defended your score.
