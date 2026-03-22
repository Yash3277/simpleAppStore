// Write your code here
import './index.css'

const AppItem = props => {
  const {appDetails} = props
  const {appName, imageUrl} = appDetails
  return (
    <li className="each-app-item">
      <img src={`${imageUrl}`} alt={`${appName}`} className="image-2" />
      <p className="title">{appName}</p>
    </li>
  )
}

export default AppItem
