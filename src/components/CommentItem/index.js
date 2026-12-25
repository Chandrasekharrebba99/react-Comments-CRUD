// Write your code here
import './index.css'

const CommentItem = props => {
  const {arr, onLikeComment, onDelete} = props
  const {name, comment, islike, id, lasttime} = arr

  const onLikeChange = () => {
    onLikeComment(id)
  }
  const onDeleteitem = () => {
    onDelete(id)
  }

  return (
    <li className="listCard">
      <div className="rowel">
        <p className="firstletter">{name.slice(0, 1)}</p>
        <p>{name}</p>
        <p className="time"> {lasttime}</p>
      </div>
      <div className="comment">
        <p>{comment}</p>
      </div>

      <div className="colmitem">
        <button type="button" aria-label="Like comment" aria-pressed={islike} onClick={onLikeChange}>
          <img
            className="img2"
            src={islike
              ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
              : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'}
            alt=""
          />
        </button>
        <button type="button" aria-label="Delete comment" onClick={onDeleteitem} data-testid="delete">
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt=""
            className="img2"
          />
        </button>
      </div>
    </li>
  )
}

export default CommentItem
