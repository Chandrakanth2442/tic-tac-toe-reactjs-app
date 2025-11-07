export function GameOver({ winner, handleReMatch }) {
  return (
    <div id="game-over">
      <h2>Game Over!</h2>
      {winner && <p>{winner} won!</p>}
      {!winner && <p>It&apos;s a draw</p>}
      <button onClick={handleReMatch}>Restart the game</button>
    </div>
  );
}
