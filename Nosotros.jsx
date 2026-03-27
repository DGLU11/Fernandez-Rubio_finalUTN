import fotoNosotros from "../assets/nosotros.jpeg";
export function Nosotros() {
    return (
        <main className="main">
            <h1>Nosotros</h1>


            <div className="nosotros-imagen-container">
                <img src={fotoNosotros} alt="Equipo de Drinkbuuu" className="nosotros-foto" />
            </div>

            <p>El arte del bartender implica diferentes técnicas básicas y su
                selección suele depender de las características de los ingredientes
                utilizados para una fórmula determinada, como la densidad o la
                facilidad de mezclado. </p>
                
                <p>En este capítulo, te ofrecemos una visión
                general de las técnicas más famosas, con la descripción de sus
                tres parámetros básicos: enfriado, dilución y gasificación.</p>

            <p>Hace más de una década, creamos Drinkbuuu como un pasatiempo que se convirtió en una pasión. Nuestro objetivo es crear experiencias inolvidables en eventos, formar profesionales en coctelería y superarnos
                constantemente.</p>
        </main>
    )
}