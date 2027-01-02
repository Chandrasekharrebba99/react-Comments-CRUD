import {formatDistanceToNow} from 'date-fns'
import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import './index.css'
import CommentItem from '../CommentItem'
import {readComments, saveComments, editComment, selectComments} from '../../utils/comments.mjs'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

// Write your code here
const alComments = []
class Comments extends Component {
  state = {allComments: readComments(window.localStorage), name: '', comment: '', query: '', likedOnly: false, order: 'oldest'}

  componentDidUpdate(prevProps, prevState) {
    if (prevState.allComments !== this.state.allComments) saveComments(window.localStorage, this.state.allComments)
  }

  onEdit = (id, text) => {
    this.setState(prev => ({allComments: editComment(prev.allComments, id, text)}))
  }

  commentUpdate = event => {
    this.setState({comment: event.target.value})
  }

  nameUpdate = event => {
    this.setState({name: event.target.value})
  }

  onLikeComment = id => {
    this.setState(prevState => ({
      allComments: prevState.allComments.map(eachContact => {
        if (id === eachContact.id) {
          return {...eachContact, islike: !eachContact.islike}
        }
        return eachContact
      }),
    }))
  }

  onDelete = id => {
    this.setState(prevState => ({
      allComments: prevState.allComments.filter(
        eachContact => eachContact.id !== id,
      ),
    }))
  }

  onAddComment = event => {
    event.preventDefault()
    const name = this.state.name.trim()
    const comment = this.state.comment.trim()
    if (!name || !comment) return
    const newComment = {
      id: uuidv4(),
      name,
      comment,
      islike: false,
      createdAt: new Date().toISOString(),
    }
    this.setState(prevState => ({
      allComments: [...prevState.allComments, newComment],
      name: '',
      comment: '',
    }))
  }

  render() {
    const {allComments, name, comment, query, likedOnly, order} = this.state
    const visible = selectComments(allComments, query, likedOnly, order)

    return (
      <div className="topbg">
        <div className="inputrow">
          <div className="inputColumn">
            <h1>Comments</h1>
            <p>Say something about 4.0 Technologies</p>
            <form className="inputColumn" onSubmit={this.onAddComment}>
              <input
                placeholder="Your Name"
                aria-label="Your Name"
                required
                value={name}
                onChange={this.nameUpdate}
              />
              <textarea
                placeholder="Your Comment"
                aria-label="Your Comment"
                required
                rows="4"
                cols="50"
                onChange={this.commentUpdate}
                value={comment}
              />
              <button className="count" type="submit">
                Add comment
              </button>
            </form>
          </div>
          <div className="imagebg">
            <img
              src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
              alt="comments"
            />
          </div>
        </div>
        <div className="horrizontalrow"> </div>

        <div className="leftal">
          <div className="rowClass">
            <span className="count">{allComments.length}</span>
            <p> Comments</p>
          </div>
          <div>
            <label htmlFor="comment-search">Search comments</label>
            <input id="comment-search" type="search" value={query}
              onChange={event => this.setState({query: event.target.value})} />
            <button type="button" aria-pressed={likedOnly}
              onClick={() => this.setState({likedOnly: !likedOnly})}>Liked only</button>
            <label htmlFor="comment-order">Order</label>
            <select id="comment-order" value={order}
              onChange={event => this.setState({order: event.target.value})}>
              <option value="oldest">Oldest first</option>
              <option value="newest">Newest first</option>
            </select>
          </div>
          {visible.length === 0 && <p role="status">No matching comments.</p>}
          <ul>
            {visible.map(arr => (
              <CommentItem
                key={arr.id}
                arr={arr}
                onEdit={this.onEdit}
                onLikeComment={this.onLikeComment}
                onDelete={this.onDelete}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Comments
