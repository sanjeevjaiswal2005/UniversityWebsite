// import React from "react";
// import "../assets/styles/components/media.css";

// const MediaSection = () => {
//   const newsEvents = [
//     {
//       date: "Jul 28, 2025",
//       title: "Expert talk on Research in the Humanities & Religious studies",
//       type: "Events",
//     },
//     {
//       date: "Jul 07, 2025",
//       title: "Internship Readiness Meet",
//       type: "Events",
//     },
//     {
//       date: "Jul 04, 2025",
//       title:
//         'Guest Lecture on "Operations Strategy for Emergency and Disaster Management in Hospitals"',
//       type: "Events",
//     },
//   ];

//   return (
//     <section className="media-section">
//       <div className="section-title">
//         <h2>In The Media</h2>
//         <p>
//           Stay Updated with the Buzzing News and Events of Galgotias University
//         </p>
//       </div>

//       <div className="media-container">
//         <div className="news-events">
//           <h3>News and Events</h3>
//           <div className="events-list">
//             {newsEvents.map((event, index) => (
//               <div key={index} className="event-card">
//                 <span className="event-type">{event.type}</span>
//                 <span className="event-date">{event.date}</span>
//                 <h4 className="event-title">{event.title}</h4>
//                 <a href="#" className="know-more">
//                   Know More →
//                 </a>
//               </div>
//             ))}
//           </div>
//           <a href="#" className="view-all">
//             View All
//           </a>
//         </div>

//         <div className="media-highlights">
//           <div className="highlight-card">
//             <img src="/images/media1.jpg" alt="Media Highlight" />
//             <div className="highlight-content">
//               <h3>India Today Conclave</h3>
//               <p>
//                 Galgotias University students had an insightful session with Ian
//                 Bremmer at the India Today Conclave.
//               </p>
//               <a href="#" className="know-more">
//                 Know More →
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default MediaSection;

import React from "react";
import "../assets/styles/components/media.css";
import img1Img from "../assets/images/img1.jpg";
import intenshipImg from "../assets/images/intenship.png";
import img3Img from "../assets/images/img3.jpg";
import techImg from "../assets/images/tech.jpg";
import indiaTodayImg from "../assets/images/indiaToday.jpg";

const MediaSection = () => {
  const newsEvents = [
    {
      date: "Jul 28, 2025",
      title: "Expert talk on Research in the Humanities & Religious studies",
      type: "Events",
      image: img1Img,
    },
    {
      date: "Jul 07, 2025",
      title: "Internship Readiness Meet",
      type: "Events",
      image: intenshipImg,
    },
    {
      date: "Jul 04, 2025",
      title:
        'Guest Lecture on "Operations Strategy for Emergency and Disaster Management in Hospitals"',
      type: "Events",
      image: img3Img,
    },
  ];

  const mediaHighlights = [
    {
      title: "India Today Conclave",
      description:
        "Galgotias University students had an insightful session with Ian Bremmer at the India Today Conclave.",
      image: indiaTodayImg,
      tag: "Featured",
    },
    {
      title: "Tech Innovation Summit",
      description:
        "Our engineering team won first prize at the national tech innovation competition.",
      image: techImg,
      tag: "Latest",
    },
  ];

  return (
    <section className="university-media-section" id="university-media">
      <div className="media-section-title">
        <span className="media-section-subtitle">Stay Connected</span>
        <h2>Galgotias in the Media</h2>
        <p>
          Discover the latest news, events, and achievements from our vibrant
          university community
        </p>
      </div>

      <div className="media-content-container">
        <div className="media-news-events">
          <div className="media-section-header">
            <h3>News & Events</h3>
            <a href="#" className="media-view-all">
              View All <span>→</span>
            </a>
          </div>

          <div className="media-events-list">
            {newsEvents.map((event, index) => (
              <div key={index} className="media-event-card">
                <div
                  className="media-event-image"
                  style={{ backgroundImage: `url(${event.image})` }}
                >
                  <span className="media-event-type">{event.type}</span>
                </div>
                <div className="media-event-content">
                  <span className="media-event-date">{event.date}</span>
                  <h4 className="media-event-title">{event.title}</h4>
                  <a href="#" className="media-know-more">
                    Read Full Story
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.33325 8H12.6666"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M8 3.33334L12.6667 8.00001L8 12.6667"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="media-highlights-section">
          <h3>Media Highlights</h3>
          <div className="media-highlight-grid">
            {mediaHighlights.map((highlight, index) => (
              <div key={index} className="media-highlight-card">
                <div className="media-highlight-tag">{highlight.tag}</div>
                <img src={highlight.image} alt="Media Highlight" />
                <div className="media-highlight-content">
                  <h4>{highlight.title}</h4>
                  <p>{highlight.description}</p>
                  <a href="#" className="media-know-more">
                    View Details
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.33325 8H12.6666"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M8 3.33334L12.6667 8.00001L8 12.6667"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MediaSection;
