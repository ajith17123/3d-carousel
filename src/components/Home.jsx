import React from 'react';
import '../assets/style/Home.css';

import p1 from '../assets/images/p1.jpg'; 
import p2 from '../assets/images/p2.jpg'; 
import p3 from '../assets/images/p3.jpg'; 
import p4 from '../assets/images/p4.jpg'; 
import p5 from '../assets/images/p5.jpg'; 
import p6 from '../assets/images/p6.jpg'; 
import p7 from '../assets/images/p7.jpg'; 

function Home() {
  const items = [p1, p2, p3, p4, p5, p6, p7]; 

  return (
    <div className="carousel-wrapper">
      <div className="container">
        <div className="carousel-step">
          <div className="carrossel">
            {items.map((imgSrc, index) => (
              <div 
                key={index} 
                className="carrossel-item" 
                style={{ '--i': index }}
              >
                <img src={imgSrc} alt='slides' />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;