
import { useEffect, useState } from 'react';

import image1 from '../../assets/Hero_Section/Hero_1.png';
import image2 from '../../assets/Hero_Section/Hero_2.png';
import image3 from '../../assets/Hero_Section/Hero_3.png';

const HeroSection = () => {
    const images = [image1, image2, image3];
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="w-full overflow-hidden">
            <div
                className="flex w-full transition-transform duration-700 ease-in-out"
                style={{
                    transform: `translateX(-${current * 100}%)`,
                }}
            >
                {images.map((image, index) => (
                    <div
                        key={index}
                        className="w-full min-w-full flex-shrink-0"
                    >
                        <img
                            src={image}
                            alt={`Hero ${index + 1}`}
                            className="block h-auto w-full object-cover"
                        />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HeroSection;

