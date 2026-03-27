import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";

export function ProductosDetalle() {
  const { id } = useParams();
  

  const producto = products.find((p) => p.id === parseInt(id));

  if (!producto) {
    return (
        <main className="detalle-container">
            <h2 className="error-msg">Producto no encontrado</h2>
            <Link to="/productos" style={{color: '#ffcc00'}}>Volver al catálogo</Link>
        </main>
    );
  }

  return (
    <main className="detalle-container">
      <div className="detalle-grid">
        
       
        <div className="detalle-foto-seccion">
          <img src={producto.imagen} alt={producto.nombre} className="foto-producto-grande" />
        </div>

        <div className="detalle-info-seccion">
          <h1 className="detalle-nombre">{producto.nombre}</h1>
          
          <p className="detalle-precio">${producto.precio}</p>

          <div className="detalle-tecnico">
            <p className="codigo-txt">Código: <span>{producto.codigo}</span></p>
            <p className="stock-txt">Stock disponible: <span>{producto.stock} unidades</span></p>
          </div>
          
          <div className="mas-info">
            <h3>Más información</h3>
            <p>
              Este es un producto de alta calidad de nuestra línea Drinkbuu.
              Valoración de los clientes: ★★★★★ (5 estrellas).
            </p>
          </div>

          <div className="detalle-acciones">
            <button className="btn-comprar">Comprar</button>
            <Link to="/productos" className="btn-volver">← Volver a productos</Link>
          </div>
        </div>

      </div>
    </main>
  );
}