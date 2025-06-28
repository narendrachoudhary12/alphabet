import React, { useState } from 'react'
import { MdKeyboardArrowRight } from 'react-icons/md'
import { Link } from 'react-router-dom';
import './Projects.css';
const tabsData = [
    { label: "All", filter: "*" },
    { label: "Business", filter: ".business" },
    { label: "Campaign", filter: ".campaign" },
    { label: "Corporate", filter: ".corporate" },
    { label: "Innovation", filter: ".innovation" },
    { label: "Technology", filter: ".technology" },
    { label: "Workshop", filter: ".workshop" },
];

const projects = [
    {
        img: "/assets/images/pf-01-635x800.png",
        title: "IT Consultancy",
        categories: ["Campaign", "Corporate"],
    },
    {
        img: "/assets/images/pf-02-635x800.jpg",
        title: "Cloud services",
        categories: ["Business", "Workshop"],
    },
    {
        img: "/assets/images/pf-03-635x800.jpg",
        title: "Cloud computing",
        categories: ["Innovation", "Technology"],
    },
    {
        img: "/assets/images/pf-04-635x800.jpg",
        title: "Big data analytics",
        categories: ["Business", "Campaign"],
    },
    {
        img: "/assets/images/pf-05-635x800.jpg",
        title: "IT Management",
        categories: ["Campaign", "Technology"],
    },
    {
        img: "/assets/images/pf-06-635x800.png",
        title: "Cloud services",
        categories: ["Corporate", "Workshop"],
    },
];

function Projects() {

    const [activeFilter, setActiveFilter] = useState("*");

    const filteredProjects =
        activeFilter === "*"
            ? projects
            : projects.filter((p) => p.categories.includes(activeFilter.slice(1)));
    return (
        <>
            <div className="contactus-page-title-row">
                <div className="contactus-page-title-row-inner">
                    <div>
                        <div className="row">
                            <div className="col-lg-12">
                                <div>
                                    <div className="page-title-heading">
                                        <h2 className="contactus-page-title-heading-title">Project Style 1</h2>
                                    </div>
                                    <div className="contactus-breadcrumb-wrapper">
                                        <span>
                                            <Link className="contactus-breadcrumb-wrapper-home" title="Homepage" to="/">Home</Link>
                                        </span>
                                        <MdKeyboardArrowRight />
                                        <span className="action">Project Style 1</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* <div className="bg-page-title-overlay"></div> */}
                </div>
            </div>
            <div className="projectscontainer" >
                <div className="row">
                    <div className="col-lg-12">
                        <div className="prt-tabs slider-tab gallery-tab">
                            <ul className="tabs tabsui text-center">
                                {tabsData.map((tab, idx) => (
                                    <li
                                        key={idx}
                                        className={`tab ${activeFilter === tab.filter ? "active" : ""}`}
                                    >
                                        <button
                                            onClick={() => setActiveFilter(tab.filter)}
                                            className="tab-links tab-link-text2"
                                        >
                                            {tab.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                            <div className="content-tab">
                                <div className="row prt-boxes-spacing">
                                    {filteredProjects.map((project, index) => (
                                        <div
                                            key={index}
                                            className="col-lg-4 col-md-6 col-sm-6 project_item "
                                        >
                                            <div className="featured-imagebox featured-imagebox-gallery">
                                                <div className="featured-link">
                                                    <div className="featured-thumbnail-wrapper">
                                                        <div className="featured-thumbnail">
                                                            <img className="img-fluid" src={project.img} alt="gallery-img" />
                                                            <div className="imagebox-portfolio-bg-overlay"></div>
                                                        </div>
                                                    </div>
                                                    <div className="imagebox-content-prtfolio">
                                                        <div className="imagebox-category-portfolio">
                                                            {project.categories.map((cat, i) => (
                                                                <>
                                                                    <Link
                                                                        key={i}
                                                                        className="category-portfolio"
                                                                    >
                                                                        {cat}
                                                                    </Link>
                                                                    {i < project.categories.length - 1 && (
                                                                        <div className="category-sep">,</div>
                                                                    )}
                                                                </>
                                                            ))}
                                                        </div>
                                                        <div className="imagebox-title-portfolio">
                                                            <h3 className="imagebox-heading-portfolio">
                                                                <a
                                                                    href="project-details.html"
                                                                    className="imagebox-heading-portfolio-link"
                                                                >
                                                                    {project.title}
                                                                </a>
                                                            </h3>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Projects