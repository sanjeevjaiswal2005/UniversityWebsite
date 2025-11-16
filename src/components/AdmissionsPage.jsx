// import React from "react";
// import Header from "../components/Header";
// import Footer from "../components/Footer";
// import "../assets/styles/components/admissions.css";

// const AdmissionsPage = () => {
//   const admissionPaths = [
//     {
//       title: "Undergraduate Programs",
//       description:
//         "Begin your academic journey with our diverse bachelor's degree offerings",
//       icon: "🎓",
//       link: "#",
//     },
//     {
//       title: "Postgraduate Studies",
//       description:
//         "Advance your career with our master's and doctoral programs",
//       icon: "📚",
//       link: "#",
//     },
//     {
//       title: "International Students",
//       description: "Join our global community with dedicated support services",
//       icon: "🌍",
//       link: "#",
//     },
//     {
//       title: "Scholarships",
//       description:
//         "Discover financial aid opportunities to support your education",
//       icon: "💰",
//       link: "#",
//     },
//   ];

//   const admissionTimeline = [
//     {
//       step: 1,
//       title: "Application",
//       description: "Submit your online application form",
//     },
//     {
//       step: 2,
//       title: "Documents",
//       description: "Upload required academic records",
//     },
//     {
//       step: 3,
//       title: "Review",
//       description: "Admissions committee evaluation",
//     },
//     {
//       step: 4,
//       title: "Decision",
//       description: "Receive your admission status",
//     },
//     { step: 5, title: "Enrollment", description: "Confirm your place at GU" },
//   ];

//   return (
//     <div className="admissions-page">
//       <Header />

//       <main className="admissions-content">
//         {/* Hero Section */}
//         <section className="admissions-hero">
//           <div className="hero-background"></div>
//           <div className="container">
//             <h1>Your Future Starts Here</h1>
//             <p className="hero-subtitle">
//               Join Galgotias University's vibrant academic community
//             </p>
//             <a href="#apply-now" className="hero-cta">
//               Apply Now
//             </a>
//           </div>
//         </section>

//         {/* Paths Section */}
//         <section className="admission-paths">
//           <div className="container">
//             <h2>Admission Paths</h2>
//             <div className="paths-grid">
//               {admissionPaths.map((path, index) => (
//                 <div key={index} className="path-card">
//                   <div className="path-icon">{path.icon}</div>
//                   <h3>{path.title}</h3>
//                   <p>{path.description}</p>
//                   <a href={path.link} className="path-link">
//                     Learn More →
//                   </a>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Timeline Section */}
//         <section className="admission-timeline">
//           <div className="container">
//             <h2>Admission Process</h2>
//             <div className="timeline-steps">
//               {admissionTimeline.map((item) => (
//                 <div key={item.step} className="timeline-step">
//                   <div className="step-number">{item.step}</div>
//                   <div className="step-content">
//                     <h3>{item.title}</h3>
//                     <p>{item.description}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* CTA Section */}
//         {/* <section id="apply-now" className="admission-cta">
//           <div className="container">
//             <div className="cta-content">
//               <h2>Ready to Begin Your Journey?</h2>
//               <p>Applications for the 2025 academic year are now open</p>
//               <div className="cta-buttons">
//                 <a href="#" className="cta-button primary">
//                   Apply Online
//                 </a>
//                 <a href="#" className="cta-button secondary">
//                   Request Info
//                 </a>
//               </div>
//             </div>
//           </div>
//         </section> */}
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default AdmissionsPage;

// import React, { useState } from "react";
// import Header from "../components/Header";
// import Footer from "../components/Footer";
// import "../assets/styles/components/admissions.css";

// const AdmissionsPage = () => {
//   const [showForm, setShowForm] = useState(false);
//   const [selectedDocument, setSelectedDocument] = useState(null);

//   // Admission paths data
//   const admissionPaths = [
//     {
//       title: "Undergraduate Programs",
//       description:
//         "Begin your academic journey with our diverse bachelor's degree offerings",
//       icon: "🎓",
//       link: "#",
//     },
//     {
//       title: "Postgraduate Studies",
//       description:
//         "Advance your career with our master's and doctoral programs",
//       icon: "📚",
//       link: "#",
//     },
//     {
//       title: "International Students",
//       description: "Join our global community with dedicated support services",
//       icon: "🌍",
//       link: "#",
//     },
//     {
//       title: "Scholarships",
//       description:
//         "Discover financial aid opportunities to support your education",
//       icon: "💰",
//       link: "#",
//     },
//   ];

//   // Admission timeline data
//   const admissionTimeline = [
//     {
//       step: 1,
//       title: "Application",
//       description: "Submit your online application form",
//     },
//     {
//       step: 2,
//       title: "Documents",
//       description: "Upload required academic records",
//     },
//     {
//       step: 3,
//       title: "Review",
//       description: "Admissions committee evaluation",
//     },
//     {
//       step: 4,
//       title: "Decision",
//       description: "Receive your admission status",
//     },
//     { step: 5, title: "Enrollment", description: "Confirm your place at GU" },
//   ];

//   // Document list data
//   const admissionDocuments = [
//     { id: 1, name: "Application Form", required: true },
//     { id: 2, name: "Academic Transcripts", required: true },
//     { id: 3, name: "Proof of Identity", required: true },
//     { id: 4, name: "Recommendation Letters", required: false },
//     { id: 5, name: "Statement of Purpose", required: true },
//     { id: 6, name: "Test Scores", required: false },
//   ];

//   const handleDocumentClick = (document) => {
//     setSelectedDocument(document);
//     setShowForm(true);
//   };

//   return (
//     <div className="admissions-page">
//       <Header />

//       <main className="admissions-content">
//         {/* Hero Section */}
//         <section className="admissions-hero">
//           <div className="hero-background"></div>
//           <div className="container">
//             <h1>Your Future Starts Here</h1>
//             <p className="hero-subtitle">
//               Join Galgotias University's vibrant academic community
//             </p>
//             <a href="#documents" className="hero-cta">
//               Begin Application
//             </a>
//           </div>
//         </section>

//         {/* Paths Section */}
//         <section className="admission-paths">
//           <div className="container">
//             <h2>Admission Paths</h2>
//             <div className="paths-grid">
//               {admissionPaths.map((path, index) => (
//                 <div key={index} className="path-card">
//                   <div className="path-icon">{path.icon}</div>
//                   <h3>{path.title}</h3>
//                   <p>{path.description}</p>
//                   <a href={path.link} className="path-link">
//                     Learn More →
//                   </a>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Timeline Section */}
//         <section className="admission-timeline">
//           <div className="container">
//             <h2>Admission Process</h2>
//             <div className="timeline-steps">
//               {admissionTimeline.map((item) => (
//                 <div key={item.step} className="timeline-step">
//                   <div className="step-number">{item.step}</div>
//                   <div className="step-content">
//                     <h3>{item.title}</h3>
//                     <p>{item.description}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Documents Section */}
//         <section id="documents" className="documents-section">
//           <div className="container">
//             <h2>Required Documents</h2>
//             <p>Click on any document to complete the required form</p>

//             <div className="documents-container">
//               <div className="documents-list">
//                 {admissionDocuments.map((doc) => (
//                   <button
//                     key={doc.id}
//                     className={`document-button ${
//                       selectedDocument?.id === doc.id ? "active" : ""
//                     }`}
//                     onClick={() => handleDocumentClick(doc)}
//                   >
//                     {doc.name}
//                     {doc.required && (
//                       <span className="required-badge">Required</span>
//                     )}
//                   </button>
//                 ))}
//               </div>

//               {/* Admission Form Sidebar */}
//               <div
//                 className={`admission-form-sidebar ${
//                   showForm ? "visible" : ""
//                 }`}
//               >
//                 {selectedDocument && (
//                   <>
//                     <button
//                       className="close-form-button"
//                       onClick={() => setShowForm(false)}
//                     >
//                       &times;
//                     </button>

//                     <h3>{selectedDocument.name} Form</h3>
//                     <form className="admission-form">
//                       {selectedDocument.id === 1 && (
//                         <>
//                           <div className="form-group">
//                             <label>Full Name</label>
//                             <input type="text" required />
//                           </div>
//                           <div className="form-group">
//                             <label>Email</label>
//                             <input type="email" required />
//                           </div>
//                           <div className="form-group">
//                             <label>Phone Number</label>
//                             <input type="tel" required />
//                           </div>
//                           <div className="form-group">
//                             <label>Program of Interest</label>
//                             <select required>
//                               <option value="">Select Program</option>
//                               <option value="btech">B.Tech</option>
//                               <option value="mba">MBA</option>
//                               <option value="bsc">B.Sc</option>
//                             </select>
//                           </div>
//                         </>
//                       )}

//                       {selectedDocument.id === 2 && (
//                         <>
//                           <div className="form-group">
//                             <label>Previous Institution</label>
//                             <input type="text" required />
//                           </div>
//                           <div className="form-group">
//                             <label>Year of Completion</label>
//                             <input
//                               type="number"
//                               min="1900"
//                               max="2099"
//                               required
//                             />
//                           </div>
//                           <div className="form-group">
//                             <label>Upload Transcripts (PDF only)</label>
//                             <input type="file" accept=".pdf" required />
//                           </div>
//                         </>
//                       )}

//                       {selectedDocument.id === 3 && (
//                         <>
//                           <div className="form-group">
//                             <label>ID Type</label>
//                             <select required>
//                               <option value="">Select ID Type</option>
//                               <option value="aadhar">Aadhar Card</option>
//                               <option value="passport">Passport</option>
//                               <option value="driver">Driver's License</option>
//                             </select>
//                           </div>
//                           <div className="form-group">
//                             <label>ID Number</label>
//                             <input type="text" required />
//                           </div>
//                           <div className="form-group">
//                             <label>Upload ID Document</label>
//                             <input
//                               type="file"
//                               accept=".pdf,.jpg,.png"
//                               required
//                             />
//                           </div>
//                         </>
//                       )}

//                       <button type="submit" className="submit-button">
//                         Submit {selectedDocument.name}
//                       </button>
//                     </form>
//                   </>
//                 )}
//               </div>

//               {/* Overlay when form is open */}
//               {showForm && (
//                 <div
//                   className="form-overlay"
//                   onClick={() => setShowForm(false)}
//                 ></div>
//               )}
//             </div>
//           </div>
//         </section>

//         {/* CTA Section */}
//         <section className="admission-cta">
//           <div className="container">
//             <div className="cta-content">
//               <h2>Ready to Begin Your Journey?</h2>
//               <p>Applications for the 2025 academic year are now open</p>
//               <div className="cta-buttons">
//                 <a href="#documents" className="cta-button primary">
//                   Start Application
//                 </a>
//                 <a href="#" className="cta-button secondary">
//                   Contact Admissions
//                 </a>
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default AdmissionsPage;

import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../assets/styles/components/admissions.css";
import bgImage from "../assets/images/bgimg.jpg";

const AdmissionsPage = () => {
  const admissionPaths = [
    {
      title: "Undergraduate Programs",
      description:
        "Begin your academic journey with our diverse bachelor's degree offerings",
      icon: "🎓",
      link: "#",
    },
    {
      title: "Postgraduate Studies",
      description:
        "Advance your career with our master's and doctoral programs",
      icon: "📚",
      link: "#",
    },
    {
      title: "International Students",
      description: "Join our global community with dedicated support services",
      icon: "🌍",
      link: "#",
    },
    {
      title: "Scholarships",
      description:
        "Discover financial aid opportunities to support your education",
      icon: "💰",
      link: "#",
    },
  ];

  const admissionTimeline = [
    {
      step: 1,
      title: "Application",
      description: "Submit your online application form",
      status: "complete",
      date: "Completed: Jan 15, 2025",
    },
    {
      step: 2,
      title: "Documents",
      description: "Upload required academic records",
      status: "complete",
      date: "Completed: Jan 20, 2025",
    },
    {
      step: 3,
      title: "Review",
      description: "Admissions committee evaluation",
      status: "in-progress",
      date: "Expected completion: Feb 10, 2025",
    },
    {
      step: 4,
      title: "Decision",
      description: "Receive your admission status",
      status: "pending",
      date: "Expected: Feb 15, 2025",
    },
    {
      step: 5,
      title: "Enrollment",
      description: "Confirm your place at GU",
      status: "pending",
      date: "Deadline: Mar 1, 2025",
    },
  ];

  const statusColors = {
    complete: "#38a169",
    "in-progress": "#3182ce",
    pending: "#a0aec0",
  };

  return (
    <div className="admissions-page">
      <Header />

      <main className="admissions-content">
        {/* Hero Section */}
        {/* <section
          className="admissions-hero hero-sectionAdmission"
          style={{
            backgroundImage: `linear-gradient(rgba(26, 54, 93, 0.7), rgba(26, 54, 93, 0.7)), url(${bgImage})`,
          }}
        >
          <div className="hero-background"></div>
          <div className="container">
            <h1 style={{color:"white"}}>Your Future Starts Here</h1>
            <p className="hero-subtitle">
              Join Galgotias University's vibrant academic community
            </p>
            <a href="#apply-now" className="hero-cta">
              Apply Now
            </a>
          </div>
        </section> */}

        <section
          className="admissions-hero hero-sectionAdmission"
          style={{
            backgroundImage: `linear-gradient(rgba(26, 54, 93, 0.7), rgba(26, 54, 93, 0.7)), url(${bgImage})`,
            backgroundSize: "cover", // Ensures image covers the entire section
            backgroundRepeat: "no-repeat", // Prevents repeating
            backgroundPosition: "center", // Centers the image
            minHeight: "60vh", // Ensures the section has enough height
            width: "100%", // Takes full width
            display: "flex", // Helps center content
            alignItems: "center", // Vertically centers content
            justifyContent: "center", // Horizontally centers content
          }}
        >
          <div className="container">
            <h1 style={{ color: "white" }}>Your Future Starts Here</h1>
            <p className="hero-subtitle">
              Join Galgotias University's vibrant academic community
            </p>
            {/* <a href="#apply-now" className="hero-cta">
              Apply Now
            </a> */}

            <button className="cta-button"> Apply Now</button>
          </div>
        </section>

        {/* Paths Section */}
        <section className="admission-paths">
          <div className="container">
            <h2>Admission Paths</h2>
            <div className="paths-grid">
              {admissionPaths.map((path, index) => (
                <div key={index} className="path-card">
                  <div className="path-icon">{path.icon}</div>
                  <h3>{path.title}</h3>
                  <p>{path.description}</p>
                  <a href={path.link} className="path-link">
                    Learn More →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="admission-timeline">
          <div className="container">
            <h2>Your Admission Process</h2>
            <p className="timeline-subtitle">Track your application progress</p>
            <div className="timeline-steps">
              {admissionTimeline.map((item) => (
                <div key={item.step} className="timeline-step">
                  <div
                    className="step-number"
                    style={{
                      backgroundColor: statusColors[item.status],
                      border: `3px solid ${statusColors[item.status]}`,
                    }}
                  >
                    {item.step}
                  </div>
                  <div className="step-content">
                    <div className="step-header">
                      <h3>{item.title}</h3>
                      <span
                        className="status-badge"
                        style={{ backgroundColor: statusColors[item.status] }}
                      >
                        {item.status.replace("-", " ")}
                      </span>
                    </div>
                    <p>{item.description}</p>
                    <div className="step-date">{item.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        {/* <section id="apply-now" className="admission-cta">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Begin Your Journey?</h2>
              <p>Applications for the 2025 academic year are now open</p>
              <div className="cta-buttons">
                <a href="#" className="cta-button primary">
                  Apply Online
                </a>
                <a href="#" className="cta-button secondary">
                  Request Info
                </a>
              </div>
            </div>
          </div>
        </section> */}
      </main>
      <Footer />
    </div>
  );
};

export default AdmissionsPage;
