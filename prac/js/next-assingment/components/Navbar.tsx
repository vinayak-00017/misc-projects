import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <header className='flex justify-center h-12 items-center'>
        <nav >
            <Link href={"/"} > home </Link>
            <Link href={"/interactive-route"} className='mx-4'> interactive </Link>
            <Link href={"/static-route"}> static </Link>
        </nav>
    </header>
  )
}

export default Navbar