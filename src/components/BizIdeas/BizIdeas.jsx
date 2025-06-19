import React from 'react';
import "./BizIdeas.css";
import { MdArrowRightAlt } from "react-icons/md";
const services = [
    {
        icon: "/assets/images/icon-01.png",
        title: "UI/UX creative design",
    },
    {
        icon: "/assets/images/icon-02.png",
        title: "Visual & graphic design",
    },
    {
        icon: "/assets/images/icon-03.png",
        title: "Digital marketing strategy",
    },
    {
        icon: "/assets/images/icon-04.png",
        title: "Effective customer support",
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