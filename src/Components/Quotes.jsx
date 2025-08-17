import React, { useEffect, useState } from 'react'
import "./Quotes.css"

const Quotes = () => {
  const arrQuote = [
   "Everything can be taken from a man but one thing: the last of the human freedoms—to choose one’s attitude in any given set of circumstances, to choose one’s own way. ― Viktor E. Frankl",

    "Cry. Forgive. Learn. Move on. Let your tears water the seeds of your future happiness. ― Steve Maraboli",

   "Lack of direction, not lack of time, is the problem. We all have twenty-four hour days.― Zig Ziglar",

    "Consistency is key, Pratice makes perfect. -Torera Solomon",

    "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart. -Roy T. Bennett"

  ]

  const [showQuote, setShowQuote] = useState("")
  const [currentQuote, setCurrentQuote] = useState(0)

  useEffect(()=> {
    setShowQuote(arrQuote[0]);
  },[])

  const nextQuote = () => {
    const nextIndex = (currentQuote + 1) % arrQuote.length
    setCurrentQuote(nextIndex) 
    setShowQuote(arrQuote[nextIndex])
  }
  return (
    <div className='body-container'>
    <div className='quote-holder'>
      <p>"{showQuote}"</p>
      <button onClick={nextQuote}>next</button>
      <p>Total Quotes {arrQuote.length}</p>
      
    </div>
    </div>
  )
}

export default Quotes