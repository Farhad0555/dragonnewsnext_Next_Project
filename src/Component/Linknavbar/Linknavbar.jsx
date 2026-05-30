"use client";
import Link from 'next/link';
import React from 'react';
import avatarImage from '@/assets/user.png'
import Image from 'next/image';
import Customnavlink from '../Customnavlink/Customnavlink';
import { authClient } from '@/lib/auth-client';
const Linknavbar = () => {
    const { data: session } = authClient.useSession();
    const name = session?.user.name;

    return (
        <div className='container mx-auto flex justify-between gap-2'>
            <div></div>
            <ul className='flex justify-between items-center gap-3'>
                <li>
                    <Customnavlink href={"/news"}>Home</Customnavlink>
                </li>
                <li>
                    <Customnavlink href={"/about"}>About</Customnavlink>
                </li>
                <li>
                    <Customnavlink href={"/career"}>Career</Customnavlink>
                </li>

            </ul>
            {/* Conditional rendering for session */}
            {session ? (
                <div className='flex justify-between gap-1.5 mt-2 p-2 items-center'>
                    <p>Welcome: {session.user?.name}</p>
                    <Image src={avatarImage} alt='avatar' height={50} width={50} />
                    <button className='btn bg-green-300' onClick={async () => {
                        await authClient.signOut();

                        window.location.href = "/login";
                    }}>
                        Logout
                    </button>
                </div>
            ) : (
                <div>
                    <button className='btn bg-purple-400'>
                        <Link href={'/login'}>Login</Link>
                    </button>
                </div>
            )}
        </div>
    );
};



export default Linknavbar;