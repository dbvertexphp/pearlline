import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ThemeIcon from '../ThemeIcon/ThemeIcon';
import './Service.scss';

const Service = ({ serviceList, colClass = 'col-lg-3 col-md-4 col-sm-6' }) => {
    const { title, description, icon } = serviceList;
    const images = Array.isArray(serviceList.images) ? serviceList.images.filter(Boolean) : [];
    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);
    const total = images.length;

    const prev = () => setCurrent((c) => (c - 1 + total) % total);
    const next = () => setCurrent((c) => (c + 1) % total);

    // auto-slide when there is more than one image
    useEffect(() => {
        if (total < 2 || paused) return undefined;
        const timer = setInterval(() => setCurrent((c) => (c + 1) % total), 3500);
        return () => clearInterval(timer);
    }, [total, paused]);

    return (
        <div className={colClass}>
            <div className="service-box">
                {total > 0 ? (
                    <div
                        className="service-carousel"
                        onMouseEnter={() => setPaused(true)}
                        onMouseLeave={() => setPaused(false)}
                    >
                        <div
                            className="service-carousel-track"
                            style={{ transform: `translateX(-${current * 100}%)` }}
                        >
                            {images.map((src, i) => (
                                <img
                                    key={src + i}
                                    className="service-carousel-img"
                                    src={src}
                                    alt={`${title} ${i + 1}`}
                                    loading="lazy"
                                />
                            ))}
                        </div>

                        {total > 1 && (
                            <>
                                <button type="button" className="carousel-btn prev-btn" onClick={prev} aria-label="Previous image">&#8249;</button>
                                <button type="button" className="carousel-btn next-btn" onClick={next} aria-label="Next image">&#8250;</button>
                                <div className="carousel-dots">
                                    {images.map((_, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            className={`carousel-dot ${i === current ? 'active' : ''}`}
                                            onClick={() => setCurrent(i)}
                                            aria-label={`Go to image ${i + 1}`}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                ) : (
                    <div className="service-icon">
                        <div className='icon-area'>
                            <ThemeIcon icon={icon} />
                        </div>
                    </div>
                )}
                <div className="service-text">
                    <h3>
                        <Link
                            to={`/detail-service/${serviceList.id ?? ''}`}
                            state={{ service: serviceList }}
                        >
                            {title}
                        </Link>
                    </h3>
                    <p>{description}</p>
                </div>
            </div>
        </div>
    );
};

export default Service;
