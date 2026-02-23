import React from 'react'
import './Header.css'
import { FaInstagramSquare } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { IoMail } from "react-icons/io5";
import { CiLocationOn } from "react-icons/ci";
import { BsTelephone } from "react-icons/bs";
import { IoMailOutline } from "react-icons/io5";


const Header = () => {
  return (
    <div className="main">
        <div className="left">
            <div className="t1">
            <h3>About Us</h3></div>
            <div className="t2">
             <p>Vedhashree Professional Beauty Parlor and
            Makeup Studio Provides top-notch beauty
            and hair services.With expert stylists and
            personalized care,you can enjoy luxurious
            treatments and the latest trends for a
            stuning look.</p>
            </div>
            <div className="t3">
                <div className="p1"><FaInstagramSquare /></div>
                <div className="p2"><FaFacebookF /></div>
                <div className="p3"><FaYoutube /></div>
                <div className="p4"><IoMail /></div>
            </div>
            <div className="left-bottom">
            © 2025 Powered by CanaraTechLabs Pvt Ltd
            </div>
        </div>
        <div className="middle">
            <div className="e1">
                <h3>Quick Links</h3>
            </div>
            <div className="e2">
            <p>Home</p>
            <p>Service</p>
            <p>Gallery</p>
            <p>Contact</p></div>
        </div>
        <div className="right">
            <div className="r1">
            <h3>Our Location</h3></div>
            <div className="r2">
                <div className="contact-item">
                    <span className="icon"><CiLocationOn /></span>
                    <span>Bargi,Kumta</span>
                    </div>
                     <div className="contact-item">
                    <span className="icon"><BsTelephone /></span>
                    <span>+91 90351 45706</span>
                    </div>
                     <div className="contact-item">
                    <span className="icon"><IoMailOutline /></span>
                    <span>@Vedhashree Professional Beauty Parlor<br></br>
            and Makeup Studio.com</span>
                 </div>
            </div>
        </div>
        </div> 
         
        
  )
}

export default Header
