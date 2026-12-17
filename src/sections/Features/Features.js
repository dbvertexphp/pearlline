import React from 'react';
import './Features.scss';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import IconList from '../../components/IconList/IconList';
import featuresData from './FeaturesData';

const Features = () => {
    return (
        <section className='section-bg section-common features-section pt-100 pb-70' data-aos="fade-up" data-aos-duration="2000">
            <div className="container">
                <SectionTitle
                    subTitle="Features"
                    title="Specialized care built around your comfort"
                    description="Modern digital diagnostics, strict sterilization, and transparent treatment plans designed to make every visit effortless."
                />

                <div className="row align-items-stretch">
                    {
                        featuresData.map((singleFeature, idx) => 
                            <IconList 
                                key={singleFeature.title || idx}
                                icon={singleFeature.icon} 
                                title={singleFeature.title}
                                description={singleFeature.description}
                            />
                        )
                    }
                </div>
            </div>
        </section>
    );
};

export default Features;