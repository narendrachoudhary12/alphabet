import React, { useState, useEffect, useRef } from "react";
import "./PopupForm.css";
import { IoMdClose } from "react-icons/io";

const PopupForm = () => {
    const [showPopup, setShowPopup] = useState(false);
    const [name, setName] = useState("");
    const [mobile, setMobile] = useState("");
    const [errors, setErrors] = useState({});
    const popupRef = useRef(null);

    useEffect(() => {
        // Always show popup after slight delay on every page load
        const timer = setTimeout(() => setShowPopup(true), 500);

        const handleOutsideClick = (e) => {
            if (popupRef.current && !popupRef.current.contains(e.target)) {
                setShowPopup(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            clearTimeout(timer);
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

    const validateForm = () => {
        const newErrors = {};
        if (!name.trim()) newErrors.name = "Name is required";
        if (!mobile.trim()) {
            newErrors.mobile = "Mobile number is required";
        } else if (!/^\d{10}$/.test(mobile)) {
            newErrors.mobile = "Enter a valid 10-digit number";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setShowPopup(false);
        // You can process form data here if needed
    };

    if (!showPopup) return null;

    return (
        <div className="popup-overlay">
            <div className="popup-content" ref={popupRef}>
                <button className="popup-close" onClick={() => setShowPopup(false)}>
                    <IoMdClose />
                </button>
                <img src="/assets/images/Black-and-White-Minimalist-Professional-Initial-Logo-1.png" alt="Logo" className="popup-logo" />
                <form className="popup-form" onSubmit={handleSubmit} noValidate>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={errors.name ? "error" : ""}
                    />

                    <input
                        type="tel"
                        placeholder="Enter your mobile number"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className={errors.mobile ? "error" : ""}
                    />

                    <button className="SubmitBtn" type="submit">Submit</button>
                </form>
            </div>
        </div>
    );
};

export default PopupForm;
