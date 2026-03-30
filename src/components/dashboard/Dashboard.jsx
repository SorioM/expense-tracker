
//React imports
import React from 'react'
import { PieChart } from '@mui/x-charts/PieChart';
import SidebarList  from '../sidebarList/SidebarList'
import {getCurrentDate, getCurrentTimesOFDay} from '../../utils/utils'
//Firebase imports
import { useLocation } from 'react-router-dom' 
import { useNavigate } from 'react-router-dom'
import { auth } from '../../config/firebase'
import { signOut } from "firebase/auth"
import logo from '../../assets/images/expenseLogo2.png'
//React icons
import { MdOutlineDarkMode } from "react-icons/md";
import { RxHamburgerMenu } from "react-icons/rx";
import { FaRegUserCircle } from "react-icons/fa";
import { IoIosNotificationsOutline } from "react-icons/io";
import { IoNotificationsOutline } from "react-icons/io5";
import { TbLogout2 } from "react-icons/tb";
import { CiCircleInfo } from "react-icons/ci";
import { CiMoneyBill } from "react-icons/ci";

function Dashboard({ expenses }) {

    const navigate = useNavigate();
    const location = useLocation();
    const displayName = auth?.currentUser?.displayName  || "User";
    // const userPhoto = auth?.currentUser?.photoURL || <FaRegUserCircle size={30} />;
    console.log('auth: ', auth);
    const logout = async () => {
        try{
            await signOut(auth);
            navigate("/dashboard");
        }catch (error) {
            console.log(error)
        }
    };

    function userPhoto (){
        if (auth?.currentUser?.photoURL) {
            return <img src={auth.currentUser?.photoURL} alt="Profile" className='rounded-full h-8 w-auto cursor-pointer'/>
        } else {
            return <FaRegUserCircle size={30} className='cursor-pointer'/>
        }
    }


    return (
        <>
            <div className="flex flex-col h-screen ">
                <div className="flex flex-row items-center justify-between w-full p-4">
                    <div className="flex flex-row items-center justify-center gap-2 ">
                        <img className="h-8 w-auto" src={logo} alt="Expense Tracker Logo" />
                        <div className="flex flex-col align-items-start justify-content-center">
                            <p className="mb-0 font-bold">Expense Tracker</p>
                            <p className="text-sm text-gray-800 mb-0">Track your expenses with ease</p>
                        </div>
                        <RxHamburgerMenu size={25} className='bg-orange-100 text-orange-500 p-2 h-10 w-auto rounded ml-5 cursor-pointer'/>
                    </div>
                    <div className="flex flex-row items-center justify-center gap-5 ">
                        <IoNotificationsOutline size={25} className=' text-gray-500 cursor-pointer'/>
                        <MdOutlineDarkMode size={25} className='text-gray-500 rounded cursor-pointer'/>
                        {userPhoto()}
                    </div>
                    
                </div>

                <div className="flex flex-row flex-1 w-full gap-3 overflow-hidden">
                    {/* SIDEBAR */}
                    <div className='flex flex-col px-4 pb-2 bg-white h-full w-2xs'>
                        <div className='flex-1 overflow-y-auto min-h-0' style={{scrollbarWidth: 'thin', scrollbarColor: '#E5E7EB transparent'}}> 
                            <SidebarList />
                        </div>
                        <div className='flex flex-row items-center gap-5 rounded py-[10px] px-[16px] cursor-pointer text-gray-800 hover:text-red-800 hover:bg-red-100 ' onClick={logout}>
                            <TbLogout2 size={20} />
                            <span>Logout</span>
                        </div>
                    </div>
                    {/* CONTENT */}
                    <div className='flex flex-col items-center justify-center p-8 bg-gray-100 h-full w-full gap-3 overflow-y-auto' style={{scrollbarWidth: 'thin', scrollbarColor: '#E5E7EB transparent'}}>
                        <div className='flex flex-row w-full h-100'>
                            <div className='flex flex-col w-full mb-8'>
                                <h1 className='text-2xl font-bold '>Cutie {getCurrentTimesOFDay()}, {displayName}!</h1>
                                <p className='text-gray-600'>{getCurrentDate()}</p>
                            </div>
                            <button className='bg-blue-500 h-12 w-35 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded cursor-pointer'>
                                Add Expense
                            </button>
                        </div>
                        

                        <div className='flex flex-row w-full h-100 gap-3'> 
                            <div className='flex flex-row items-center justify-between items-start w-full h-full mb-4 bg-white p-8 rounded shadow-md'>
                               <div className='flex flex-col items-start justify-center gap-2'>
                                    <div className='flex items-center justify-center'>
                                        <span className='flex justify-center items-center p-1 rounded mr-2'><CiMoneyBill size={25} className='inline-block text-orange-400' /></span>
                                        <h2 className='font-semibold text-gray-500'>Total Spent Today</h2></div>
                                    <p className='text-3xl font-bold'>₱5,000.00</p>
                               </div>
                               <CiCircleInfo size={25} className='text-gray-500 cursor-pointer'/>
                            </div>
                            <div className='flex flex-row items-center justify-between items-start w-full h-full mb-4 bg-white p-8 rounded shadow-md'>
                               <div className='flex flex-col items-start justify-center gap-2'>
                                    <div className='flex items-center justify-center'>
                                        <span className='flex justify-center items-center p-1 rounded mr-2'><CiMoneyBill size={25} className='inline-block text-yellow-400' /></span>
                                        <h2 className='font-semibold text-gray-500'>Total Spent This Week</h2>
                                    </div>
                                    <p className='text-3xl font-bold'>₱15,000.00</p>
                               </div>
                               <CiCircleInfo size={25} className='text-gray-500 cursor-pointer'/>
                            </div>
                            <div className='flex flex-row items-center justify-between items-start w-full h-full mb-4 bg-white p-8 rounded shadow-md'>
                               <div className='flex flex-col items-start justify-center gap-2'>
                                    <div className='flex items-center justify-center'>
                                        <span className='flex justify-center items-center p-1 rounded mr-2'><CiMoneyBill size={25} className='inline-block text-red-400' /></span>
                                        <h2 className='font-semibold text-gray-500'>Total Spent This Month</h2>
                                    </div>
                                    <p className='text-3xl font-bold'>₱50,000.00</p>
                               </div>
                               <CiCircleInfo size={25} className='text-gray-500 cursor-pointer'/>
                            </div>
                        </div>
                        <div className='flex flex-row w-full h-500 gap-3'> 
                            <div className='flex flex-row items-center justify-between w-full h-full mb-4 bg-white p-8 rounded shadow-md'>
                                <PieChart
                                    series={[
                                        {
                                            data: [
                                                { id: 0, value: 10, label: 'series A' },
                                                { id: 1, value: 15, label: 'series B' },
                                                { id: 2, value: 20, label: 'series C' },
                                            ],
                                            innerRadius: 30,
                                            outerRadius: 100,
                                            paddingAngle: 5,
                                            cornerRadius: 5,
                                            startAngle: -45,
                                            endAngle: 225,
                                            cx: 150,
                                            cy: 150,
                                        },
                                    ]}
                                    width={300}
                                    height={300}
                                />
                            </div>
                            <div className='flex flex-row items-center justify-between w-full h-full mb-4 bg-white p-8 rounded shadow-md'>
                                
                            </div>
                        </div>
                        {/* <div className='flex flex-col w-full h-full bg-red-300'> 

                        </div>
                         <div className='flex flex-col w-full h-full bg-red-300'> 

                        </div> */}
                    </div>
                </div>
                
            </div>
        </>
    )
}

export default Dashboard