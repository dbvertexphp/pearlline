import React, { useEffect, useState } from 'react';
import './Safety.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { BACKEND_URL } from '../../config';

const defaultVideos = [
    {
        id: 'default-1',
        title: 'We put the safety first',
        imageUrl: '',
        videoLink: 'https://www.youtube.com/watch?v=f4jG8BCl5s0',
    },
];

// Supports watch?v=, youtu.be/, /embed/, /shorts/ links
const getYoutubeId = (url) => {
    if (!url || typeof url !== 'string') return '';
    const match = url.match(
        /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
    );
    return match ? match[1] : '';
};

const buildImageUrl = (imgPath, originUrl) => {
    if (!imgPath || typeof imgPath !== 'string') return '';
    if (imgPath.startsWith('http://') || imgPath.startsWith('https://')) return imgPath;
    return `${originUrl}${imgPath.startsWith('/') ? '' : '/'}${imgPath}`;
};

// how many cards are visible at once
const getPerView = () => {
    if (typeof window === 'undefined') return 4;
    const w = window.innerWidth;
    if (w >= 992) return 4;
    if (w >= 768) return 2;
    return 1;
};

const Safety = () => {
    const [videos, setVideos] = useState(defaultVideos);
    const [perView, setPerView] = useState(getPerView());
    const [start, setStart] = useState(0);
    const [activeVideo, setActiveVideo] = useState(null);
    const [hovered, setHovered] = useState(false);

    useEffect(() => {
        const controller = new AbortController();
        const originUrl = BACKEND_URL.replace(/\/api\/?$/, '');

        const loadVideos = async () => {
            try {
                const res = await fetch(`${BACKEND_URL}/admin/videos`, {
                    signal: controller.signal,
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);

                const json = await res.json();
                const list = Array.isArray(json?.data)
                    ? json.data
                    : Array.isArray(json?.videos)
                        ? json.videos
                        : [];

                const mapped = [...list]
                    .sort((a, b) => (a.sNo || 0) - (b.sNo || 0))
                    .map((item, idx) => ({
                        id: item.id || item._id || idx,
                        title: item.title || '',
                        imageUrl: buildImageUrl(item.imageUrl, originUrl),
                        videoLink: item.videoLink || '',
                    }))
                    .filter((v) => getYoutubeId(v.videoLink));

                if (mapped.length > 0) setVideos(mapped);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    console.error('Failed to load videos:', err);
                }
            }
        };

        loadVideos();
        return () => controller.abort();
    }, []);

    useEffect(() => {
        const onResize = () => setPerView(getPerView());
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    // close popup with Esc, lock page scroll while it is open
    useEffect(() => {
        if (!activeVideo) return undefined;
        const onKey = (e) => e.key === 'Escape' && setActiveVideo(null);
        document.addEventListener('keydown', onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [activeVideo]);

    const total = videos.length;
    const visible = Math.max(1, Math.min(perView, total)); // fewer videos -> bigger cards, no empty space
    const maxStart = Math.max(0, total - visible);
    const current = Math.min(start, maxStart);
    const canSlide = total > perView;

    // auto-slide (loops back to first) only when there are more videos than visible
    useEffect(() => {
        if (!canSlide || hovered || activeVideo) return undefined;
        const timer = setInterval(() => {
            setStart((s) => (Math.min(s, maxStart) >= maxStart ? 0 : Math.min(s, maxStart) + 1));
        }, 3500);
        return () => clearInterval(timer);
    }, [canSlide, hovered, activeVideo, maxStart]);

    const prev = () => setStart(Math.max(0, current - 1));
    const next = () => setStart(Math.min(maxStart, current + 1));

    const activeId = activeVideo ? getYoutubeId(activeVideo.videoLink) : '';

    return (
        <section className='safty-section pt-100 section-bg section-common pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <SectionTitle
                    subTitle="Safety"
                    title="We put the safety first"
                    description="Strict sterilization, modern equipment and hygiene protocols at every step, so you can relax in the chair knowing you are in safe hands."
                />

                <div
                    className="video-slider"
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}>
                    {canSlide && (
                        <button
                            type="button"
                            className="slider-arrow prev-arrow"
                            onClick={prev}
                            disabled={current === 0}
                            aria-label="Previous videos">
                            &#8249;
                        </button>
                    )}

                    <div className="video-viewport">
                        <div
                            className="video-track"
                            style={{ transform: `translateX(-${current * (100 / visible)}%)` }}>
                            {videos.map((video) => {
                                const ytId = getYoutubeId(video.videoLink);
                                const thumb = video.imageUrl || `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
                                return (
                                    <div
                                        className="video-slide"
                                        key={video.id}
                                        style={{ flex: `0 0 ${100 / visible}%`, maxWidth: `${100 / visible}%` }}>
                                        <div className="safety-video-card">
                                            <button
                                                type="button"
                                                className="video-thumb"
                                                onClick={() => setActiveVideo(video)}
                                                aria-label={`Play ${video.title || 'video'}`}>
                                                <img
                                                    src={thumb}
                                                    alt={video.title || 'video thumbnail'}
                                                    loading="lazy"
                                                    onError={(e) => {
                                                        e.currentTarget.onerror = null;
                                                        e.currentTarget.src = `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
                                                    }}
                                                />
                                                <span className="play-btn">
                                                    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                                                        <path d="M8 5v14l11-7z" fill="currentColor" />
                                                    </svg>
                                                </span>
                                            </button>
                                            {video.title && <h3 className="video-title">{video.title}</h3>}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {canSlide && (
                        <button
                            type="button"
                            className="slider-arrow next-arrow"
                            onClick={next}
                            disabled={current === maxStart}
                            aria-label="Next videos">
                            &#8250;
                        </button>
                    )}
                </div>
            </div>

            {activeVideo && activeId && (
                <div className="video-modal" onClick={() => setActiveVideo(null)}>
                    <div className="video-modal-box" onClick={(e) => e.stopPropagation()}>
                        <button
                            type="button"
                            className="video-modal-close"
                            onClick={() => setActiveVideo(null)}
                            aria-label="Close video">
                            &times;
                        </button>
                        <div className="ratio ratio-16x9">
                            <iframe
                                src={`https://www.youtube.com/embed/${activeId}?autoplay=1&rel=0`}
                                title={activeVideo.title || 'YouTube video player'}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen>
                            </iframe>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Safety;
