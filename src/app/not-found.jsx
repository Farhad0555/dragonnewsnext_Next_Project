import Link from 'next/link';
import React from 'react';

const notfoundpage = () => {
    return (
        <div className='text-center m-5 p-5 space-y-2'>
            <h1 className='text-5xl font-bold'>Page not found</h1>
            <br></br>
            <Link href={"/news"}>
            <button className='btn btn-success'>Back to sign in page</button>
            </Link>
        </div>
    );
};

export default notfoundpage;