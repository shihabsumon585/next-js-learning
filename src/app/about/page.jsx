import Title from '@/components/Title'
import Link from 'next/link'
import React from 'react'

const About = () => {
  return (
    <div >
      <Title>Welcome to About page</Title>
      <div className='space-x-10 p-10'>
        <Link href={"/about/contact"}>Contact</Link>
        <Link href={"/about/teams"}>Teams</Link>
      </div>
    </div>
  )
}

export default About
