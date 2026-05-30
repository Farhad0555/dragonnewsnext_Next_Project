import Link from 'next/link';
import React from 'react';

const Leftsidebar = ({ newsCategories, activeId }) => {
    return (
        <div>
            <h2>All Categories</h2>
            <ul className="flex flex-col gap-2">
                {
                    newsCategories.map((newsCategory) => (<li key={newsCategory.category_id} className={`
                        ${activeId === newsCategory.category_id ?"bg-purple-500":"bg-slate-100"}
                         p-2 text-center text-xl`}>
                            <Link href={`/category/${newsCategory.category_id}`} className='block'> {newsCategory.category_name} </Link>
                        
                    </li>))
                }
            </ul>
        </div>
    );
};

export default Leftsidebar;