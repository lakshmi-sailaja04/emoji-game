// Write your code here.
import './index.css'

const WinOrLoseCard = ({isWin, score, total, playAgain}) => {
  const imgUrl = isWin
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

  return (
    <div className="win-lose-card">
      <div className="win-lose-details">
        <h1 className="result-heading">{isWin ? 'You Won' : 'You Lose'}</h1>
        <div className="details">
          <p className="score-heading">{isWin ? 'Best Score' : 'Score'}</p>

          <p className="score-text">
            {score}/{total}
          </p>

          <button className="play-btn" onClick={playAgain}>
            Play Again
          </button>
        </div>
      </div>
      <img src={imgUrl} className="result-img" alt="win or lose" />
    </div>
  )
}

export default WinOrLoseCard
