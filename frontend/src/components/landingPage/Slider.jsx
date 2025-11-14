import React, { useState } from 'react'
import { LuHouse } from "react-icons/lu";
import { FaRegCirclePlay } from "react-icons/fa6";
import Typewriter from 'typewriter-effect';
const Slider = () => {
    const defaultMainImage = "Luxury-house.jpg";
    const thumbnails = ["tumb1.jpg", "tumb2.png", "tumb3.jpg"];
    const [mainImage, setMainImage] = useState(defaultMainImage);
    return (
        <>
            <div className="container-fluid py-5" style={{ backgroundColor: '#f1f6f7' }}>
                <div className="row align-items-center justify-content-center">
                    {/* Left Side */}
                    <div className="col-md-6 text-center text-md-start px-5">
                        <p className="text-danger fw-bold mb-1">
                            <i className="me-2"><LuHouse /></i>Real Estate Agency
                        </p>
                        <h1 className="fw-bold display-4">
                            <Typewriter
                                options={{
                                    strings: ['Search and Find Luxury House'],
                                    autoStart: true,
                                    loop: true,
                                }}
                            />

                        </h1>
                        <p className="text-muted mt-3 mb-4"
                            style={{ maxWidth: '400px', borderLeft: '2px solid black', paddingLeft: '10px' }}>
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                            sed do eiusmod tempor incididunt ut labore.
                        </p>
                        <div className="d-flex align-items-center gap-3">
                            <button className="btn btn-danger px-4 py-2 fw-semibold">Make An Enquiry</button>
                            <button className="btn btn-outline-light rounded-circle shadow-sm" style={{ width: '48px', height: '48px' }}>
                                <i className="text-danger fs-4"><FaRegCirclePlay /></i>
                            </button>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="col-md-6 mt-4 mt-md-0 px-4">
                        <div className="position-relative" data-aos="zoom-in">
                            <img
                                src={mainImage}
                                alt="Luxury House"
                                className="img-fluid rounded shadow"
                                style={{ height: '400px', maxHeight: '400px', width: '100%', objectFit: 'cover', transition: '3s' }}
                            />
                            <div className="d-flex gap-3 position-absolute bottom-0 start-0 translate-middle-y ms-4 mb-3">
                                {thumbnails.map((src, i) => (
                                    <img
                                        key={i}
                                        src={src}
                                        alt={`thumb-${i + 1}`}
                                        onMouseEnter={() => setMainImage(src)}
                                        onMouseLeave={() => setMainImage(defaultMainImage)}
                                        className="img-thumbnail border-0 shadow-sm rounded-3 home"
                                        style={{ width: '100px', height: '100px', objectFit: 'cover', cursor: 'pointer', transition: '3s' }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Slider
