import React,{useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './components/landingPage/Navbar'
const NotFound = () => {
    const navigate = useNavigate()
        useEffect(()=>{
            // navigate('/login');
        },[])
    return (
        <>
            <Navbar/>
            <div className="row">
                <div className="col-sm-3"></div>
                <div className="col-sm-7">
                <img 
                src="not.jpg" 
                style={{height:'400', width:"100%"}}
                alt="" />
                </div>
                <div className="col-sm-2"></div>
            </div>
            {/* <h1 style={{ backgroundColor: '#f1f6f7' }}>Not Found</h1> */}
        </>
    )
}

export default NotFound;
