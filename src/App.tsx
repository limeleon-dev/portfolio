import Navbar from "./components/Navbar/Navbar";
import Presentation from "./components/Presentation/Presentation.tsx";
import Footer from "./components/Footer/Footer.tsx";
import Competences from "./components/Competences/Competences.tsx";
import Formations from "./components/Formations/Formations.tsx";

const App = () => {
  return (
    <>
        <Navbar/>
        <div className="h-screen snap-y snap-proximity overflow-y-scroll">
          <Presentation/>
          <Competences/>
          <Formations/>
          <Footer/>
        </div>
    </>
  );
};

export default App;
