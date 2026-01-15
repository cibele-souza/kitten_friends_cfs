// Component SearchBox will only be responsible for handling the input, 
// not for filtering the results

import './searchbox.styles.css'

const SearchBox = ({ onChangeHandler }) => {
   return <input
      className='search-box-container' 
      type='search' 
      placeholder='search kittens'
      onChange={onChangeHandler} />
}

export default SearchBox;