// Write your code here
import './index.css'

const TabItem = props => {
  const {tabDetails, showCategoryFilters, isActive} = props
  const {tabId, displayText} = tabDetails
  const onFilterCategory = () => {
    showCategoryFilters(tabId)
  }
  const activeTab = isActive ? 'highlight' : ''
  return (
    <li className="each-tab-item">
      <button className={`${activeTab} button`} onClick={onFilterCategory}>
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
