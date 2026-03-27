export function Login() {
  return (
    <main className="login-page-wrapper">
      <div className="login-card">
        <h1>Iniciar Sesión</h1>
        <p className="login-subtitulo">Ingresa tus credenciales para acceder</p>
        
        <form className="login-form">
          <div className="form-group-login">
            <label htmlFor="usuario">Email</label>
            <input type="text" id="usuario" placeholder="Ej: drinkbuu_user" required />
          </div>

          <div className="form-group-login">
            <label htmlFor="password">Contraseña</label>
            <input type="password" id="password" placeholder="••••••••" required />
          </div>

          <button type="submit" className="btn-entrar">Entrar</button>
          
          <div className="login-footer">
            <p>¿No tienes cuenta? <a href="/registro">Regístrate aquí</a></p>
          </div>
        </form>
      </div>
    </main>
  );
}