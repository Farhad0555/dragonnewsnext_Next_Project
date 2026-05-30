import React from 'react';
import logo from '@/assets/logo.png';
import Image from 'next/image';
import { compareAsc, format } from "date-fns";
const Navbar = () => {
    return (
        <div className='text-center p-3 space-y-2'>
            <Image src={logo} alt='logo' height={300} width={300} className='mx-auto' ></Image>
            <p>“Journalism Without Fear”</p>
            <p>{format(new Date(), "EEEE,dd/MM/yyyy")}</p>
        </div>
    );
};

export default Navbar;