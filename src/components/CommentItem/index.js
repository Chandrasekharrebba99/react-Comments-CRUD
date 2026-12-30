// Write your code here
import './index.css'
import {useState} from 'react'
import {formatDistanceToNow} from 'date-fns'

const CommentItem = props => {
  const {arr, onLikeComment, onDelete, onEdit} = props
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const {name, comment, islike, id, lasttime, createdAt} = arr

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
        <p className="time"> {createdAt ? formatDistanceToNow(new Date(createdAt)) : lasttime}</p>
      </div>
      <div className="comment">
        {editing ? (
          <form onSubmit={event => {
            event.preventDefault()
            if (draft.trim()) { onEdit(id, draft); setEditing(false) }
          }}>
            <textarea aria-label="Edit comment" value={draft} onChange={event => setDraft(event.target.value)} required />
            <button type="submit">Save</button>
            <button type="button" onClick={() => setEditing(false)}>Cancel</button>
          </form>
        ) : <p>{comment}</p>}
      </div>

      <div className="colmitem">
        <button type="button" onClick={() => { setDraft(comment); setEditing(true) }}>Edit</button>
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
