// import React, { useState, useEffect } from "react";
// import "../assets/styles/components/campus.css";

// const CampusLife = () => {
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [direction, setDirection] = useState("right");
//   const [isAnimating, setIsAnimating] = useState(false);

//   const campusFeatures = [
//     {
//       title: "Student Leadership",
//       description: "Develop leadership skills through student governance",
//       image: "/images/student-council.jpg",
//       icon: "👥",
//       color: "#6a11cb",
//     },
//     {
//       title: "Startup Hub",
//       description: "Launch your venture with our incubation support",
//       image: "/images/incubation-center.jpg",
//       icon: "💡",
//       color: "#2575fc",
//     },
//     {
//       title: "Tech Innovation",
//       description: "Access cutting-edge labs and equipment",
//       image: "/images/laboratories.jpg",
//       icon: "🔬",
//       color: "#2b5876",
//     },
//     {
//       title: "Athletics",
//       description: "World-class sports facilities and training",
//       image: "/images/sports.jpg",
//       icon: "⚽",
//       color: "#4e54c8",
//     },
//     {
//       title: "Arts & Culture",
//       description: "Annual festivals and performance opportunities",
//       image: "/images/cultural.jpg",
//       icon: "🎭",
//       color: "#f46b45",
//     },
//     {
//       title: "Learning Resources",
//       description: "Vast collection of academic materials",
//       image: "/images/library.jpg",
//       icon: "📚",
//       color: "#556270",
//     },
//   ];

//   // Auto-advance slides
//   useEffect(() => {
//     const interval = setInterval(() => {
//       handleNext();
//     }, 6000);
//     return () => clearInterval(interval);
//   }, [activeIndex]);

//   const handleNext = () => {
//     if (isAnimating) return;
//     setDirection("right");
//     setIsAnimating(true);
//     setActiveIndex((prev) => (prev + 1) % campusFeatures.length);
//     setTimeout(() => setIsAnimating(false), 800);
//   };

//   const handlePrev = () => {
//     if (isAnimating) return;
//     setDirection("left");
//     setIsAnimating(true);
//     setActiveIndex(
//       (prev) => (prev - 1 + campusFeatures.length) % campusFeatures.length
//     );
//     setTimeout(() => setIsAnimating(false), 800);
//   };

//   const goToSlide = (index) => {
//     if (isAnimating || index === activeIndex) return;
//     setDirection(index > activeIndex ? "right" : "left");
//     setIsAnimating(true);
//     setActiveIndex(index);
//     setTimeout(() => setIsAnimating(false), 800);
//   };

//   return (
//     <section className="campus-life-section" id="campus-life">
//       <div className="section-container">
//         <div className="section-header">
//           <h2>Experience Campus Life</h2>
//           <p className="subtitle">Where learning meets vibrant community</p>
//           <div className="header-decoration"></div>
//         </div>

//         <div className="slider-container">
//           <button
//             className="slider-nav prev"
//             onClick={handlePrev}
//             aria-label="Previous slide"
//           >
//             <svg viewBox="0 0 24 24">
//               <path
//                 fill="currentColor"
//                 d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"
//               />
//             </svg>
//           </button>

//           <div className="slider-viewport">
//             <div
//               className={`slider-track ${direction}`}
//               style={{ transform: `translateX(-${activeIndex * 100}%)` }}
//             >
//               {campusFeatures.map((feature, index) => (
//                 <div
//                   key={index}
//                   className={`campus-slide ${
//                     index === activeIndex ? "active" : ""
//                   }`}
//                   style={{ backgroundColor: feature.color }}
//                 >
//                   <div className="slide-content">
//                     <div className="text-content">
//                       <div className="slide-icon">{feature.icon}</div>
//                       <h3>{feature.title}</h3>
//                       <p>{feature.description}</p>
//                       <button className="explore-btn">
//                         Discover More
//                         <span className="arrow-icon">→</span>
//                       </button>
//                     </div>
//                     <div className="image-container">
//                       <img
//                         src={feature.image}
//                         alt={feature.title}
//                         className="slide-image"
//                         loading="lazy"
//                       />
//                       <div className="image-overlay"></div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <button
//             className="slider-nav next"
//             onClick={handleNext}
//             aria-label="Next slide"
//           >
//             <svg viewBox="0 0 24 24">
//               <path
//                 fill="currentColor"
//                 d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"
//               />
//             </svg>
//           </button>
//         </div>

//         <div className="slider-dots">
//           {campusFeatures.map((_, index) => (
//             <button
//               key={index}
//               className={`dot ${index === activeIndex ? "active" : ""}`}
//               onClick={() => goToSlide(index)}
//               aria-label={`Go to slide ${index + 1}`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CampusLife;

import React, { useState, useEffect } from "react";
import "../assets/styles/components/campus.css";
import culturalImg from "../assets/images/cultural.jpg";
import incubationCenterImg from "../assets/images/incubationCenter.png";
import studentCouncilImg from "../assets/images/studentCouncil.png";
import sportsImg from "../assets/images/sports.jpg";
import libraryImg from "../assets/images/library.jpg";
import TechInnovationImg from "../assets/images/TechInnovation.png";

const CampusLife = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState("right");
  const [isAnimating, setIsAnimating] = useState(false);

  const campusFeatures = [
    {
      title: "Student Leadership",
      description: "Develop leadership skills through student governance",
      image: studentCouncilImg,
      icon: "👥",
      color: "rgba(106, 17, 203, 0.4)",
    },
    {
      title: "Startup Hub",
      description: "Launch your venture with our incubation support",
      image: incubationCenterImg,
      icon: "💡",
      color: "rgba(37, 117, 252, 0.4)",
    },
    {
      title: "Tech Innovation",
      description: "Access cutting-edge labs and equipment",
      image: TechInnovationImg,
      icon: "🔬",
      color: "rgba(43, 88, 118, 0.8)",
    },
    {
      title: "Athletics",
      description: "World-class sports facilities and training",
      image: sportsImg,
      icon: "⚽",
      color: "rgba(78, 84, 200, 0.4)",
    },
    {
      title: "Arts & Culture",
      description: "Annual festivals and performance opportunities",
      image: culturalImg,
      icon: "🎭",
      color: "rgba(244, 107, 69, 0.4)",
    },
    {
      title: "Learning Resources",
      description: "Vast collection of academic materials",
      image: libraryImg,
      icon: "📚",
      color: "rgba(85, 98, 112, 0.4)",
    },
  ];

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [activeIndex]);

  const handleNext = () => {
    if (isAnimating) return;
    setDirection("right");
    setIsAnimating(true);
    setActiveIndex((prev) => (prev + 1) % campusFeatures.length);
    setTimeout(() => setIsAnimating(false), 800);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setDirection("left");
    setIsAnimating(true);
    setActiveIndex(
      (prev) => (prev - 1 + campusFeatures.length) % campusFeatures.length
    );
    setTimeout(() => setIsAnimating(false), 800);
  };

  const goToSlide = (index) => {
    if (isAnimating || index === activeIndex) return;
    setDirection(index > activeIndex ? "right" : "left");
    setIsAnimating(true);
    setActiveIndex(index);
    setTimeout(() => setIsAnimating(false), 800);
  };

  return (
    <section className="campus-life-section" id="campus-life">
      <div className="section-container">
        <div className="section-header">
          <h2>Experience Campus Life</h2>
          <p className="subtitle">Where learning meets vibrant community</p>
          <div className="header-decoration"></div>
        </div>

        <div className="slider-container">
          <button
            className="slider-nav prev"
            onClick={handlePrev}
            aria-label="Previous slide"
          >
            <svg viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"
              />
            </svg>
          </button>

          <div className="slider-viewport">
            <div
              className={`slider-track ${direction}`}
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {campusFeatures.map((feature, index) => (
                <div
                  key={index}
                  className={`campus-card ${
                    index === activeIndex ? "active" : ""
                  }`}
                >
                  <div
                    className="card-bg-image"
                    style={{
                      backgroundImage: `url(${feature.image})`,
                      opacity: index === activeIndex ? 0.2 : 0.1,
                    }}
                  />
                  <div
                    className="card-overlay"
                    style={{ backgroundColor: feature.color }}
                  />
                  <div className="card-content">
                    <div className="slide-icon">{feature.icon}</div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                    <button className="explore-btn">
                      Discover More
                      <span className="arrow-icon">→</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            className="slider-nav next"
            onClick={handleNext}
            aria-label="Next slide"
          >
            <svg viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"
              />
            </svg>
          </button>
        </div>

        <div className="slider-dots">
          {campusFeatures.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === activeIndex ? "active" : ""}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CampusLife;
