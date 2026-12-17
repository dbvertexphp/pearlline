import React, { useEffect, useState } from 'react';
import './Gallery.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { BACKEND_URL } from '../../config';
import imgOne from '../../assets/servicePage/gallery/1.png';
import imgTwo from '../../assets/servicePage/gallery/2.png';
import imgThree from '../../assets/servicePage/gallery/3.png';
import imgFour from '../../assets/servicePage/gallery/4.png';
import imgFive from '../../assets/servicePage/gallery/5.png';
import imgSix from '../../assets/servicePage/gallery/6.png';

// shown only until (or if) the API has no images
const defaultImages = [imgOne, imgTwo, imgThree, imgFour, imgFive, imgSix].map((src, i) => ({
    id: `default-${i}`,
    title: 'gallery',
    imageUrl: src,
}));

// column widths repeat in this pattern so any number of images fills each row nicely
const COL_PATTERN = ['col-md-5', 'col-md-3', 'col-md-4', 'col-md-3', 'col-md-4', 'col-md-5'];

const buildImageUrl = (imgPath, originUrl) => {
    if (!imgPath || typeof imgPath !== 'string') return '';
    if (imgPath.startsWith('http://') || imgPath.startsWith('https://')) return imgPath;
    return `${originUrl}${imgPath.startsWith('/') ? '' : '/'}${imgPath}`;
};

const Gallery = () => {
    const [images, setImages] = useState(defaultImages);

    useEffect(() => {
        const controller = new AbortController();
        const originUrl = BACKEND_URL.replace(/\/api\/?$/, '');

        const loadGallery = async () => {
            try {
                const res = await fetch(`${BACKEND_URL}/admin/gallery`, {
                    signal: controller.signal,
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);

                const json = await res.json();
                const list = Array.isArray(json?.data)
                    ? json.data
                    : Array.isArray(json?.gallery)
                        ? json.gallery
                        : [];

                const mapped = [...list]
                    .sort((a, b) => (a.sNo || 0) - (b.sNo || 0))
                    .map((item, idx) => ({
                        id: item.id || item._id || idx,
                        title: item.title || 'gallery',
                        imageUrl: buildImageUrl(item.imageUrl, originUrl),
                    }))
                    .filter((item) => item.imageUrl);

                if (mapped.length > 0) setImages(mapped);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    console.error('Failed to load gallery:', err);
                }
            }
        };

        loadGallery();
        return () => controller.abort();
    }, []);

    return (
        <section className='gallery-section pt-100 pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <SectionTitle 
                    subTitle="Gallery"
                    title="Some proof about our services for you"
                    description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups."
                />
                <div className="row">
                    {images.map((img, index) => (
                        <div
                            key={img.id}
                            className={`${COL_PATTERN[index % COL_PATTERN.length]} col-sm-6`}>
                            <div className="gallery-img">
                                <img src={img.imageUrl} alt={img.title} loading="lazy" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
