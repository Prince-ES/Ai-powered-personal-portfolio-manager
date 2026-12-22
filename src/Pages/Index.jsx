import {useState, useEffect, useRef} from 'react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import Navbar from '../Components/Navbar';
import {useAuth} from '../context/AuthContext.jsx'
// import '../Dashboard.css';
import DashboardLogo from '../assets/DashboardLogo.svg';
import img1 from '../assets/indexPageImages/img1.png';
import img2 from '../assets/indexPageImages/img2.png';
import img3 from "../assets/indexPageImages/img3.png";
import img4 from "../assets/indexPageImages/img4.png";
import img5 from "../assets/indexPageImages/img5.png";

function Index (){
    const intervalRef = useRef(null);
    // eslint-disable-next-line no-unused-vars
    const {userInfo, setUserInfo} = useAuth();
    const restartTimer = ()=>{
        clearInterval(intervalRef.current);
        intervalRef.current = setInterval(()=>{
            setIndex(prev=>((prev+1)%5));
            console.log('over');
        },5000) 
    }
    const [index, setIndex] = useState(0);
    useEffect(()=>{
        restartTimer();

        return ()=>{clearInterval(intervalRef.current)}
    },[])
    
    return (
        <div className="dashboard fixed  m-0 ">
            <Navbar className="fixed w-full z-4 top-4" DashboardLogo={DashboardLogo} indexPage="indexPage" mode="Log in" />
            <div className="content flex flex-col justify-between items-center min-w-screen p-8 max-sm:py-0 pt-16 max-lg:px-12 max-lg:flex-col max-lg:gap-8 gap-8 relative z-3 max-sm:px-4 box-border">
                <div className="h-screen w-full flex flex-col gap-16 max-sm:gap-4 max-md:gap-6 items-center justify-center transform translate-y-[-10%]">
                    <div className="text-white p-8 max-md:p-6 max-sm:py-12 max-sm:mt-16 max-md:p-6 max-sm:p-4 flex flex-col items-center justify-center gap-8">
                        <h1 className="gradientTitleIndex text-8xl max-lg:text-7xl max-md:text-6xl max-sm:text-5xl font-bold text-center">Build Wealth with Confidence</h1>
                        <h2 className="text-4xl max-lg:text-3xl max-md:text-3xl max-sm:text-xl font-bold w-[80%] text-center">Manage your income, expenses, investments, and financial goals from one intelligent dashboard powered by AI.</h2>
                    </div>
                    {!userInfo &&
                    <div className="loginAndSignup text-white max-sm:flex max-sm:flex-col max-sm:gap-8 max-sm:items-center max-md:scale-80 max-sm:scale-70">
                        <Link to="/login" className="px-12 py-4 text-3xl border-2 border-white rounded-[10px] mr-16 max-sm:mr-0 hover:bg-[#0C161D] active:bg-gray-600">
                            Log in
                        </Link>
                        <Link to="signup" className="px-12 py-4 text-3xl border-2 border-white rounded-[10px] hover:bg-[#0C161D] active:bg-gray-600">
                            Sign up
                        </Link>
                    </div>
                    }
                </div>
                <div className="flex max-lg:flex-col-reverse items-center gap-8 ">
                    <div className=" text-white text-5xl max-lg:text-5xl max-md:text-4xl max-sm:text-3xl w-1/2 max-lg:w-full bg-black/25 border rounded-[10px] py-16 px-8 ml-12 max-lg:ml-0 max-lg:py-8 max-lg:px-8">
                        <h1 className="font-bold mb-4">
                            Track - Analyze - Grow
                        </h1>
                        <h3 className="text-2xl max-md:text-xl max-sm:text-lg">
                            Your AI-powered portfolio manager that turns market data into actionable insights.
                        </h3>
                    </div>
                    <div className="insightsOverview flex items-center justify-center overflow-hidden w-1/2 max-lg:w-full relative max-sm:scale-80 max-md:scale-90 ">
                        <div className="leftChevron cursor-pointer bg-white/25 absolute z-4 left-12 max-xl:left-0 max-lg:left-16 max-md:left-8 max-sm:left-0" onClick={()=>{setIndex(prev=>(prev-1+5)%5); clearInterval(intervalRef.current);restartTimer(); console.log('leftclick')}}>
                            <ChevronLeft size={32}/>
                        </div>                
                        <div className={`images w-full flex transform transition-all duration-300 relative z-3    `} style={{transform:`translateX(-${index*100}%)`}}>
                            <div className="flex-shrink-0  w-full  flex items-center justify-center">
                                <img src={img1} className=" rounded-[10px]  h-[550px] w-[400px]  bg-blue-300" />
                            </div>
                            <div className="flex-shrink-0  w-full flex items-center justify-center">
                                <img src={img2} className=" rounded-[10px] h-[550px] w-[400px] bg-blue-300" />
                            </div>
                            <div className="flex-shrink-0  w-full flex items-center justify-center">
                                <img src={img3} className=" rounded-[10px] h-[550px] w-[400px] bg-blue-300" />
                            </div>
                            <div className="flex-shrink-0  w-full flex items-center justify-center">
                                <img src={img4} className=" rounded-[10px] h-[550px] w-[400px] bg-blue-300" />
                            </div>
                            <div className="flex-shrink-0  w-full flex items-center justify-center">
                                <img src={img5} className=" rounded-[10px] h-[550px] w-[400px] bg-blue-300" />
                            </div>
                        </div>
                        <div className="rightChevron cursor-pointer bg-white/25  absolute z-4 right-12 max-xl:right-0 max-lg:right-16 max-md:right-8 max-sm:right-0" onClick={()=>{setIndex(prev=>(prev+1)%5); clearInterval(intervalRef.current);restartTimer();}}>
                            <ChevronRight size={32}/>
                        </div>
                    </div>
                </div> 
            </div>
            
        </div>
    );
}

export default Index;