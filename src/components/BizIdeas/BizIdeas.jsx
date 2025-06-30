import React from 'react';
import "./BizIdeas.css";
import { MdArrowRightAlt } from "react-icons/md";
const services = [
    {
        icon: "/assets/images/icon-01.png",
        title: "IT Hardware Supply & Setup",
    },
    {
        icon: "/assets/images/icon-02.png",
        title: "Enterprise Networking Solutions",
    },
    {
        icon: "/assets/images/icon-03.png",
        title: "SECURITY Surveillance",
    },
    {
        icon: "/assets/images/icon-04.png",
        title: "Annual Maintenance & IT Support",
    },
];
function BizIdeas() {
  return (
    <>
     <div className="bizIdeas_services">
                    {services.map((service, idx) => (
                        <div className="bizIdeas_card" key={idx}>
                            <img className="bizIdeas_icon" src={service.icon} alt={service.title} />
                            <div className="bizIdeas_icontwo">
                                <h4>{service.title}</h4>
                                <button className="bizIdeas_arrow"><MdArrowRightAlt /></button>
                            </div>

                        </div>
                    ))}
                </div>
    </>
  )
}

export default BizIdeas