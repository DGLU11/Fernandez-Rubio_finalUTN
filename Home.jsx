import { MainContent } from '../components/MainContent'
import '../App.css';
import homeFoto from "../assets/home.jpeg" 
import { ProductList } from "../components/ProductList";
import { SimpleList } from "../components/SimpleList";

export function Home() {
  return (
    <MainContent>
      <div className="home-container">
        <div className="banner-container">
          <div className="home-text">
            <h1>Bienvenidos a Drinkbuuu</h1>
            <p>Todo lo que necesitas para tu barra, tu evento o tu negocio en un solo lugar...</p>
          </div>
          <img src={homeFoto} alt="foto Drinkbuu Bar" className="home-foto" />
        </div>

        <section className="nuestros-productos">
       
          <SimpleList />
        </section>
      </div> 
    </MainContent>
  );
}