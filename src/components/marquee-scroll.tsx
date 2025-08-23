import React from 'react';
import '../styles/marquee.css';

interface Logo {
  name: string;
  color: string;
  image: string;
}

const LOGOS: Logo[] = [
  { name: 'Next.js', color: '#4285F4', image: '/images/next_js.png' },
  { name: 'React', color: '#7D00FF', image: '/images/react_logo.png' },
  { name: 'Node', color: '#4285F4', image: '/images/node_js.png' },
  { name: 'MongoDB', color: '#1DA1F2', image: '/images/mongo.png' },
  { name: 'Express', color: '#7D00FF', image: '/images/express.png' },
  { name: 'PHP', color: '#4285F4', image: '/images/php.png' },
  { name: 'Java', color: '#4285F4', image: '/images/java.png' },
  { name: 'HTML5', color: '#4285F4', image: '/images/html.png' },
  { name: 'CSS3', color: '#4285F4', image: '/images/css.jpeg' },
  { name: 'JavaScript', color: '#4285F4', image: '/images/js.png' },
  { name: 'Python', color: '#4285F4', image: '/images/python.png' },
  { name: 'Django', color: '#4285F4', image: '/images/django.png' },
  { name: 'Angular', color: '#4285F4', image: '/images/angular.png' },
  { name: 'Vue', color: '#4285F4', image: '/images/vue_js.png' },
  { name: 'RUBY ON RAILS', color: '#4285F4', image: '/images/rails.png' },
];

const MarqueeScroll = () => {
  const logos = [...LOGOS, ...LOGOS]; // Duplicate the list of logos for seamless looping.

  return (
    <div className="my-marquee-container">
      <div className="my-marquee-content">
        <div className="my-marquee-animate">
          {logos.map((logo, idx) => (
            <div key={idx} className="my-marquee-item">
              <img
                src={logo.image}
                alt={logo.name}
                className="my-marquee-item-logo"
              />
              <span className="my-marquee-item-text">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarqueeScroll;
