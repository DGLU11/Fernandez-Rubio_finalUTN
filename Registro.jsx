export function Registro() {
  return (
    <main className="registro-page-wrapper">
      <div className="registro-card">
        <h1>Crear Cuenta</h1>
        <p className="registro-subtitulo">¿Quieres formar parte de Drinkbuu?</p>
        
        <form className="registro-form">
   
          <div className="form-group-full">
            <input type="text" placeholder="Nombre y Apellido" required />
          </div>

       
          <div className="form-group-row">
            <input type="text" placeholder="Dirección" required />
            <input type="text" placeholder="Localidad" required />
          </div>

        
          <div className="form-group-row">
            <input type="text" placeholder="Provincia" required />
            <input type="tel" placeholder="Teléfono" required />
          </div>

    
          <div className="form-group-full">
            <input type="email" placeholder="Correo electrónico" required />
          </div>

         
          <div className="form-pregunta-centrada">
            <label className="pregunta-titulo">¿Tienes un local?</label>
            <div className="radio-group-centrado">
              <label className="radio-item">
                <input type="radio" name="tieneLocal" value="si" /> Sí
              </label>
              <label className="radio-item">
                <input type="radio" name="tieneLocal" value="no" /> No
              </label>
            </div>
          </div>

          <button type="submit" className="btn-registrar">Registrarme</button>
        </form>
      </div>
    </main>
  );
}