/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.
import {useState, useEffect} from 'react'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import NavBar from '../NavBar'
import './index.css'

const EmojiGame = ({emojisList}) => {
  const [currentList, setCurrentList] = useState(emojisList)
  const [clicked, setClicked] = useState([])
  const [score, setScore] = useState(0)
  const [topScore, setTopScore] = useState(0)

  const [isGameOver, setIsGameOver] = useState(false)
  const [isWin, setIsWin] = useState(false)

  const shuffleEmojis = list => [...list].sort(() => Math.random() - 0.5)

  useEffect(() => {
    setCurrentList(shuffleEmojis(emojisList))
  }, [emojisList])

  const onClickEmoji = id => {
    if (clicked.includes(id)) {
      setIsGameOver(true)
      setIsWin(false)
      return
    }

    const newClicked = [...clicked, id]
    setClicked(newClicked)
    setScore(score + 1)

    if (newClicked.length === emojisList.length) {
      setIsGameOver(true)
      setIsWin(true)
      return
    }

    setCurrentList(shuffleEmojis(currentList))
  }

  const playAgain = () => {
    if (score > topScore) {
      setTopScore(score)
    }

    setScore(0)
    setClicked([])
    setCurrentList(shuffleEmojis(emojisList))
    setIsGameOver(false)
    setIsWin(false)
  }

  return (
    <div className="bg">
      {!isGameOver && <NavBar score={score} topScore={topScore} />}

      {isGameOver ? (
        <WinOrLoseCard
          isWin={isWin}
          score={score}
          total={emojisList.length}
          playAgain={playAgain}
        />
      ) : (
        <ul className="emojis-card-container">
          {currentList.map(each => (
            <EmojiCard
              key={each.id}
              emojisList={each}
              onClickEmoji={onClickEmoji}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default EmojiGame
