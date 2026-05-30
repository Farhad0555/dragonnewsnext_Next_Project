import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaStar } from 'react-icons/fa';
import { IoEye } from 'react-icons/io5';

const Newscart = ({ news }) => {
    return (
        <div className="card bg-base-100  shadow-sm">
            <div className="card-body">
                <div className='flex justify-between bg-slate-100 p-4'>
                    <div>
                        <Image src={news.author.img} alt='author' height={50} width={50}></Image>
                    </div>
                    <div className='flex justify-between'>
                        <p>{news.author.name}</p>

                        <p>{news.author.published_date}</p>
                    </div>
                </div>
                <h2 className="card-title">{news.title}</h2>
                <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
            </div>
            <figure >
                <Image src={news.image_url} alt='h' height={60} width={150} className='w-full'></Image>
            </figure>
            <p className='line-clamp-3'>{news.details}</p>
            <div className='flex justify-between'>
                <div className='flex'>
                    <p className='flex mr-2 '> <FaStar className='text-yellow-400' /> {news.rating.number}</p>

                    <p className='flex'><IoEye /> {news.total_view}</p>
                </div>
                <div>
                    <Link href={`/news/${news._id}`}>
                        <button className='btn'>See detail</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Newscart;