// import React from "react";
// import "../assets/styles/components/schools.css";
// import engineeringImg from "../assets/images/engineering.jpg";
// import { FiArrowRight } from "react-icons/fi";

// const SchoolSection = () => {
//   const schools = [
//     {
//       id: 1,
//       name: "Engineering",
//       tagline: "Building Tomorrow's Infrastructure",
//       // image: "engineering.jpg",
//          image: engineeringImg,
//       programs: 12,
//       color: "#6a11cb",
//     },
//     {
//       id: 2,
//       name: "Business",
//       tagline: "Shaping Future Leaders",
//       image: "business-img.jpg",
//       programs: 8,
//       color: "#11998e",
//     },
//     {
//       id: 3,
//       name: "Computer Science",
//       tagline: "Innovating Through Code",
//       image: "Computer-Science.jpg",
//       programs: 15,
//       color: "#f12711",
//     },
//     {
//       id: 4,
//       name: "Health Sciences",
//       tagline: "Advancing Human Wellbeing",
//       image: "health-img.jpg",
//       programs: 10,
//       color: "#8e2de2",
//     },
//   ];

//   return (
//     <section className="modern-schools">
//       <div className="section-header">
//         <h2>Our Academic Schools</h2>
//         <p>Where innovation meets excellence in education</p>
//       </div>

//       <div className="schools-grid">
//         {schools.map((school) => (
//           <div
//             className="school-card"
//             key={school.id}
//             style={{ "--accent-color": school.color }}
//           >
//             <div className="card-image-container">
//               <img
//                 src={`/images/${school.image}`}
//                 alt={school.name}
//                 className="card-image"
//                 loading="lazy"
//               />
//               <div className="image-overlay"></div>
//               <span className="programs-badge">
//                 {school.programs}+ Programs
//               </span>
//             </div>

//             <div className="card-content">
//               <h3>{school.name}</h3>
//               <p className="tagline">{school.tagline}</p>

//               <button className="explore-btn">
//                 Explore <FiArrowRight className="arrow-icon" />
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default SchoolSection;

// import React from "react";
// import "../assets/styles/components/schools.css";
// import engineeringImg from "../assets/images/engineering.jpg";
// import businessImg from "../assets/images/business-img.jpg";
// import compScienceImg from "../assets/images/Computer-Science.jpg";
// import healthImg from "../assets/images/health-img.jpg";
// import { FiArrowRight } from "react-icons/fi";

// const SchoolSection = () => {
//   const schools = [
//     {
//       id: 1,
//       name: "Engineering",
//       tagline: "Building Tomorrow's Infrastructure",
//       image: engineeringImg,
//       programs: 12,
//       color: "#6a11cb",
//     },
//     {
//       id: 2,
//       name: "Business",
//       tagline: "Shaping Future Leaders",
//       image: businessImg,
//       programs: 8,
//       color: "#11998e",
//     },
//     {
//       id: 3,
//       name: "Computer Science",
//       tagline: "Innovating Through Code",
//       image: compScienceImg,
//       programs: 15,
//       color: "#f12711",
//     },
//     {
//       id: 4,
//       name: "Health Sciences",
//       tagline: "Advancing Human Wellbeing",
//       image: healthImg,
//       programs: 10,
//       color: "#8e2de2",
//     },
//   ];

//   return (
//     <section className="modern-schools">
//       <div className="section-header">
//         <h2>Our Academic Schools</h2>
//         <p>Where innovation meets excellence in education</p>
//       </div>

//       <div className="schools-grid">
//         {schools.map((school) => (
//           <div
//             className="school-card"
//             key={school.id}
//             style={{ "--accent-color": school.color }}
//           >
//             <div className="card-image-container">
//               <img
//                 src={school.image}
//                 alt={school.name}
//                 className="card-image"
//                 loading="lazy"
//               />
//               <div className="image-overlay"></div>
//               <span className="programs-badge">
//                 {school.programs}+ Programs
//               </span>
//             </div>

//             <div className="card-content">
//               <h3>{school.name}</h3>
//               <p className="tagline">{school.tagline}</p>

//               <button className="explore-btn">
//                 Explore <FiArrowRight className="arrow-icon" />
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default SchoolSection;

import React from "react";
import "../assets/styles/components/schools.css";
import engineeringImg from "../assets/images/engineering.jpg";
import businessImg from "../assets/images/business-img.jpg";
import compScienceImg from "../assets/images/Computer-Science.jpg";
import healthImg from "../assets/images/health-img.jpg";
import { FiArrowRight } from "react-icons/fi";

const SchoolSection = () => {
  const schools = [
    {
      id: 1,
      name: "Engineering",
      tagline: "Building Tomorrow's Infrastructure",
      image: engineeringImg,
      programs: 12,
      color: "#6a11cb",
    },
    {
      id: 2,
      name: "Business",
      tagline: "Shaping Future Leaders",
      image: businessImg,
      programs: 8,
      color: "#11998e",
    },
    {
      id: 3,
      name: "Computer Science",
      tagline: "Innovating Through Code",
      image: compScienceImg,
      programs: 15,
      color: "#f12711",
    },
    {
      id: 4,
      name: "Health Sciences",
      tagline: "Advancing Human Wellbeing",
      image: healthImg,
      programs: 10,
      color: "#8e2de2",
    },
    {
      id: 5,
      name: "Engineering",
      tagline: "Building Tomorrow's Infrastructure",
      image: engineeringImg,
      programs: 12,
      color: "#6a11cb",
    },
    {
      id: 6,
      name: "Business",
      tagline: "Shaping Future Leaders",
      image: businessImg,
      programs: 8,
      color: "#11998e",
    },
  ];

  return (
    <section className="schools-section">
      <div className="schools-header">
        <h2 className="schools-title">Our Academic Schools</h2>
        <p className="schools-subtitle">
          Where innovation meets excellence in education
        </p>
      </div>

      <div className="schools-grid">
        {schools.map((school) => (
          <div
            className="school-card"
            key={school.id}
            style={{ "--school-accent": school.color }}
          >
            <div className="school-card-image">
              <img
                src={school.image}
                alt={school.name}
                className="school-card-img"
                loading="lazy"
              />
              <div className="school-image-overlay"></div>
              <span className="school-programs-badge">
                {school.programs}+ Programs
              </span>
            </div>

            <div className="school-card-body">
              <h3 className="school-card-title">{school.name}</h3>
              <p className="school-card-tagline">{school.tagline}</p>

              <button className="school-explore-btn">
                Explore <FiArrowRight className="school-arrow-icon" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SchoolSection;
