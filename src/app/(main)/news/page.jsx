import { redirect } from "next/navigation";

const defaultId = "01";
const newsviewpage = async () => {

    redirect(`/category/${defaultId}`);
    
};

export default newsviewpage;