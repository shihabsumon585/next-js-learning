"use client"
import { useRouter } from 'next/navigation';
import React from 'react'

const Banner = () => {
    const router = useRouter();
    const handleBtn = () => {
        const password = prompt("Enter the password to explore more:");
        if (password === '1234'){
            router.push('/dashboard');
        }
    }   
    return (
        <div className='bg-sky-50 p-20 my-10 rounded-lg shadow-lg'>
            <h2 className='text-3xl font-semibold text-center p-10'>Learn and Share Your Development Story</h2>
            <div className='flex justify-center mb-10'>
                <button className='bg-sky-600 px-8 py-4 rounded-2xl text-white font-bold' onClick={handleBtn}>Explore</button>
            </div>
        </div>
    )
}

export default Banner
