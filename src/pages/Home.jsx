import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import SchoolsSection from "../components/SchoolsSection";
import FacultySection from "../components/FacultySection";
import ConvocationBanner from "../components/ConvocationBanner";
import PlacementsSection from "../components/PlacementsSection";
import CampusLife from "../components/CampusLife";
import MediaSection from "../components/MediaSection";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="home-page">
      <Header />
      <HeroSection />
      <SchoolsSection />
      <FacultySection />
      {/* <ConvocationBanner /> */}
      <PlacementsSection />
      <CampusLife />
      <MediaSection />
      <Footer />
    </div>
  );
};

export default Home;
