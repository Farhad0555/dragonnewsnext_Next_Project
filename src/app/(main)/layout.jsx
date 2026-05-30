import Breakingnews from "@/Component/Breakingnews/Breakingnews";
import Header from "@/Component/Header/Header";
import Linknavbar from "@/Component/Linknavbar/Linknavbar";
import Navbar from "@/Component/Navbar/Navbar";

const mainlayout = ({children}) => {
    return (
        <div>
            <Navbar></Navbar>
            <Breakingnews></Breakingnews>
            <Linknavbar></Linknavbar>
            <main>
            {children}
            </main>
        </div>
    );
};

export default mainlayout;