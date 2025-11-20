import Banner from "./componentes/banner";
import Footer from "./componentes/footer";
import Header from "./componentes/header";
import MovieSection from "./componentes/movieSection";
import NewsLetter from "./componentes/newsLetter";

function App() {
  return (
    <>
    <Header />
    <Banner src="public/imagens/banner-desktop.png" alt="Banner"/>
    <MovieSection />
    <Banner src="public/imagens/banner-combo-desktop.png" alt="Combo" />
    <NewsLetter />
    <Footer />
    </>
  );
}

export default App;