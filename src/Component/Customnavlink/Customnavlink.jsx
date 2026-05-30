'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

const Customnavlink = ({href , className , children}) => {
    const pathname = usePathname();
    const isActive = href===pathname;
    return <Link href={href} className={`${isActive ? "border-b-2 border-b-blue-500 " : ""} ${className}`}>{children}</Link>
};

export default Customnavlink;