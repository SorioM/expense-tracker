import { WiSunrise } from "react-icons/wi";
import { CiCloudSun } from "react-icons/ci";
import night2 from '../assets/images/night2.png'
import sunrise from '../assets/images/sunrise.png'
import afternoon from '../assets/images/afternoon.png'

export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'PHP',
    }).format(amount);
};

export const formatDate = (date) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString(undefined, options);
}

export const formatDateTime = (date) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(date).toLocaleDateString(undefined, options);
}  

export const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

export const getCurrentTimesOFDay = () => {
    const currentHour = new Date().getHours();  
    if (currentHour < 12) {
        return <span>Morning <img src={sunrise} alt="Morning" className="h-10 w-auto inline-block ml-1" /></span>;
    } else if (currentHour < 18) { 
        return <span>Afternoon <img src={afternoon} alt="Afternoon" className="h-10 w-auto inline-block ml-1" /></span>;
    } else {
        return <span>Evening <img src={night2} alt="Night" className="h-10 w-auto inline-block ml-1" /></span>;
    }
}