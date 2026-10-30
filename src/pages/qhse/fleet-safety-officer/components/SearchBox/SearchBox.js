import { useState } from 'react'
import './SearchBox.css'

// Why: search field shown in card headers. onChange filters the card's rows.
function SearchBox({ placeholder = 'Search ref, record, vessel…', onChange }) {
  const [text, setText] = useState('')
  return (
    <div className="search">
      <i className="fa-solid fa-magnifying-glass" />
      <input
        value={text}
        placeholder={placeholder}
        onChange={(e) => {
          setText(e.target.value)
          onChange?.(e.target.value)
        }}
      />
    </div>
  )
}

export default SearchBox
