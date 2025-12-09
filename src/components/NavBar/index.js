
import './index.css'

const NavBar = ({score, topScore}) => (
  <div className="nav-header">
    <div className="logo-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
        alt="emoji logo"
        className="logo"
      />
      <h1 className="main-heading">Emoji Game</h1>
    </div>
    <div className="score-container">
      <p className="score-headings">Score: {score}</p>
      <p className="score-headings">Top Score: {topScore}</p>
    </div>
  </div>
)
export default NavBar
