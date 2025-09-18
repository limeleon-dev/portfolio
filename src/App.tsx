import Navbar from "./components/Navbar/Navbar";
import Presentation from "./components/Presentation/Presentation.tsx";
import Competences from "./components/Competences/Competences.tsx";
import Formations from "./components/Formations/Formations.tsx";
import Experiences from "./components/Experiences/Experiences.tsx";
import Footer from "./components/Footer/Footer.tsx";

const App = () => {
  return (
    <>
        <Navbar/>
        <div className="h-screen snap-y snap-proximity overflow-y-scroll"
             style={{ scrollPaddingTop: `15vh` }}
        >
          <Presentation/>
          <Competences/>
          <Formations/>
          <Experiences/>
          <Footer/>
        </div>
    </>
  );
};

export default App;
