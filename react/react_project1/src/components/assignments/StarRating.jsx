import React from 'react'

export default function StarRating() {
  const [rating, setRating] = React.useState(0)
  const [hover, setHover] = React.useState(0)

  return <>
    <h3>Rate Us</h3>

    {[...Array(5)].map((star, index) => {
      index += 1
      return (
        <span
          key={index}
          className={index <= (hover || rating) ? "checked" : ""}
          onClick={() => setRating(index)}
          onMouseEnter={() => setHover(index)}
          onMouseLeave={() => setHover(0)}
        >
          &#9733;
        </span>
      )
    })}
  </>
}
