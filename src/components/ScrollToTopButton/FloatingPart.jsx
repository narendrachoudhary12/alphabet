import React from 'react'
import { FaHeadphones} from "react-icons/fa";
import './FloatingPart.css';
import { BsPencil } from 'react-icons/bs';
import { IoCartOutline } from 'react-icons/io5';

function FloatingPart() {
  return (
    <div className="floating-icons">
      <div className="icon-wrapper" data-label="Support">
        <FaHeadphones  className="floating-icon" />
      </div>
      <div className="icon-wrapper" data-label="Customization">
        <BsPencil className="floating-icon" />
      </div>
      <div className="icon-wrapper" data-label="Buy">
        <IoCartOutline className="floating-icon" />
      </div>
    </div>
  )
}

export default FloatingPart;
