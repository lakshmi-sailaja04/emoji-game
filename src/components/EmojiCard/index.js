// Write your code here.
import './index.css'

const EmojiCard = ({emojisList, onClickEmoji}) => {
  const {id, emojiName, emojiUrl} = emojisList
  return (
    <li className="emoji-card">
      <button className="emoji-button" onClick={() => onClickEmoji(id)}>
        <img src={emojiUrl} alt={emojiName} className="emoji" />
      </button>
    </li>
  )
}
export default EmojiCard
