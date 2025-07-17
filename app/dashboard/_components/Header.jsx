"use client"
import React from 'react'
import Image from 'next/image'
import { UserButton } from '@clerk/nextjs'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import HowItWorks from '../how/page'
import Upgrade from '../upgrade/page'
function Header() {

    const path=usePathname();
    useEffect(()=>{
        console.log(path);
    }, []);
    const router=useRouter();
    const onDashboard=()=>{
        router.push('/dashboard');
    }
    const onHowItWorks=()=>{
        router.push('/dashboard/how');
    }
    const onUpgrade=()=>{
        router.push('/dashboard/upgrade');
    }
  return (
    <div className='flex p-4 items-center justify-between bg-secondary shadow-sm'>
      <Image
        src={"/logo.svg"} width={160} height={100} alt={"logo"}></Image>
        <ul className=' hidden md:flex gap-6'>
            <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer ${path=='/dashboard' && 'text-primary font-bold'}`} onClick={onDashboard}>Dashboard</li>
            <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer ${path=='/dashboard/upgrade' && 'text-primary font-bold'}`}onClick={onUpgrade}>Upgrade</li>
            <li className={`hover:text-primary hover:font-bold transition-all cursor-pointer ${path=='/dashboard/how' && 'text-primary font-bold'}`}onClick={onHowItWorks}>How it Works?</li>
        </ul>
        <UserButton></UserButton>
    </div>
  )
}

export default Header
