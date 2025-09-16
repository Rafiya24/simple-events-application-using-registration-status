// Write your code here
import './index.css'

const EventItem = props => {
  const {details, onClickItem} = props
  const {id, imageUrl, name, location, registrationStatus} = details
  const getItem = () => {
    onClickItem(id)
  }
  return (
    <li className="item-container">
      <button onClick={getItem}>
        <img className="image" src={imageUrl} alt="event" />
      </button>
      <p className="name">{name}</p>
      <p className="location">{location}</p>
    </li>
  )
}

export default EventItem
