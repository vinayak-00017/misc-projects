import React from 'react'

const layout = ({children}: {children: React.ReactNode}) => {
  return (<div>
      <div className='flex justify-center'>banner</div>
      {children}

  </div>
  )
}

export default layout