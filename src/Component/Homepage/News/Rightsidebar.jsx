import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const Rightsidebar = () => {
    return (
        <div>
            <h2>Login With</h2>
            <div className='flex flex-col gap-1.5 mt-2 p-3'>
                <button className='btn border-2 border-blue-300 text-blue-400'> <FaGoogle />Login with Google</button>
                <button className='btn'><FaGithub /> Login with Githab</button>

            </div>
        </div>
    );
};

export default Rightsidebar;