import React from 'react'

const Header = ({title, desc}) => {
  return (
    <div className="w-full h-20  flex flex-col p-5  justify-center border-b border-dashed border-neutral/50 bg-base-100 leading-tight sticky top-0 bg-base-100/20 backdrop-blur-3xl">
        <h1 className="text-xl font-bold text-neutral/50 p-0 m-0">{title}</h1>
        <p className='text-base font-light text-neutral/70 p-0 m-0'>{desc}</p>
    </div>
  )
}

export default Header