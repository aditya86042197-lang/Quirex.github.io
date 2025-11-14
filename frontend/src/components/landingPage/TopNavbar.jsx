import React from 'react'
import { TiMail } from "react-icons/ti";
import { IoLocationOutline } from "react-icons/io5";
import { SlSocialFacebook } from "react-icons/sl";
import { CiTwitter } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";
import { FaDribbble } from "react-icons/fa6";
const TopNavbar = () => {
  return (
    <>
    <div className="bg-dark text-white py-1 px-3 d-flex justify-content-between align-items-center small">
<div className="ms-5">
  <i className="text-danger me-2"><TiMail/></i> info@webmail.com
<span className="mx-2">|</span>
<i className="text-danger me-2"><IoLocationOutline/></i> 15/A, Nest Tower, NYC
</div>
<div className="d-flex align-items-center gap-3 me-5">
<SlSocialFacebook/>
<CiTwitter/>
<FaInstagram/>
<FaDribbble/>

</div>
</div>
    </>
  )
}

export default TopNavbar
