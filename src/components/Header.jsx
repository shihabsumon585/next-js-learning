import Link from 'next/link'
import React from 'react'

const Header = () => {
    return (
        <header className='flex justify-between px-20 py-5 bg-sky-200 items-center'>

            <Link href={"/"} className='text-2xl font-extrabold'>Dev-Story</Link>

            <nav className='space-x-4'>
                <Link href="/about">About</Link>
                <Link href="/tutorials">Tutorials</Link>
                <Link href="/stories">Stories</Link>
                <Link href="/login">Login</Link>
                <Link href="/register">Register</Link>
            </nav>
        </header>
    )
}

export default Header
