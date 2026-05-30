import React from 'react';
import Marquee from 'react-fast-marquee';

const Breakingnews = () => {
    return (
        <div className='container mx-auto flex justify-center ml-5  p-5 shadow-xl bg-gray-100'>
            <button className='btn bg-pink-500 text-white'>Breaking News</button>
            <Marquee>
                I can be a Next component, multiple Next components, or just some text. Good Day to all.
            </Marquee>
        </div>
    );
};

export default Breakingnews;