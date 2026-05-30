export const getallcategoriapi = async () => {
    const res = await fetch("https://openapi.programming-hero.com/api/news/categories");
    const data = await res.json();
    return data.data.news_category;
}

export const getnewsbycategoryid= async(id)=>{
    const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${id}`);
    const response = await res.json();
    return response.data;
}
export const getnewsbyDetailid= async(id)=>{
    const res = await fetch(`https://openapi.programming-hero.com/api/news/${id}`);
    const response = await res.json();
    return response.data[0];
}