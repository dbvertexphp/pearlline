import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../sections/Footer/Footer';
import Gallery from '../sections/Gallery/Gallery';

const GalleryPage = () => {
    return (
        <>
            <Navbar />
            {/* top space so the fixed navbar does not cover the gallery title */}
            <div style={{ paddingTop: '70px' }}>
                <Gallery />
            </div>
            <Footer />
        </>
    );
};

export default GalleryPage;
