import React from 'react'

const Title = ({children}) => {
  return (
    <header>
      <h1 className='bg-sky-100  p-10 text-center flex justify-center text-4xl font-bold'>
        {children}
      </h1>
    </header>
  )
}

export default Title;
