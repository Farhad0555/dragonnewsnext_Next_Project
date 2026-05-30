import Leftsidebar from "@/Component/Homepage/News/Leftsidebar";
import Newscart from "@/Component/Homepage/News/Newscart";
import Rightsidebar from "@/Component/Homepage/News/Rightsidebar";
import { getallcategoriapi, getnewsbycategoryid } from "@/lib/data";




const newscategorypage =async ({params}) => {
    const {id} = await params;
    const newsCategories = await getallcategoriapi();
    const news = await getnewsbycategoryid(id);
    
    return (
       <div className="grid grid-cols-12 gap-4">
            <div className=" text-xl font-bold col-span-3">
                <Leftsidebar newsCategories={newsCategories} activeId={id}></Leftsidebar>
            </div>
            <div className=" text-xl  col-span-6 space-y-3"> News
                {
                   news.length>0? news.map(nws=>{
                        return <div key={nws._id} className="w-full">
                            <Newscart news={nws} ></Newscart>
                        </div>
                    }): <h2 className="text-center text-5xl font-bold mt-5 p-5 ">No News found</h2>
                }
            </div>
            <div className=" text-3xl font-bold bg-purple-200 col-span-3"> 
                <Rightsidebar></Rightsidebar>
            </div>
        </div>
    );
};

export default newscategorypage;