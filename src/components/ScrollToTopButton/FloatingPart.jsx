import React from 'react'
import { FaHeadphones, FaPencilAlt, FaShoppingCart } from "react-icons/fa";
import './FloatingPart.css';
function FloatingPart() {
  return (
    <>
    <div className="floating-icons">
        <FaHeadphones className="floating-icon" />
        <FaPencilAlt className="floating-icon" />
        <FaShoppingCart className="floating-icon" />
      </div>
    </>
  )
}

export default FloatingPart