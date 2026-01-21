"use client"

import React from 'react'

const Interactive = () => {
    const [count, setCount] = React.useState(0)

  return (
    <div className='flex items-center h-screen justify-center'>
        <button onClick={() => setCount((count) => count+1)}>
            count: {count}
        </button>
    </div>
  )
}

export default Interactive