import Cartilla from "./componenets/cartilla"

function Cartillap() {

  return (
    <>
      <div className="padre">
        <div className="titulo">
          <h1>Centro cultural de danza Boliviana</h1>
        </div>
        <div className="menu">
          <nav class="navbar navbar-expand-lg bg-light">
          <div class="container-fluid">
                <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
                <div class="navbar-nav">
                    <a class="nav-link active" href="/">Cartilla</a>
                    <a class="nav-link active" href="/carrouselp">Carrousel</a>
                </div>
                </div>
            </div>
        </nav>
        </div>
        
          <div className="uno">
            <h4>Carrera: Informatica</h4>
            <p>Materia: Programacion Web-II</p>
          </div>
          <div className="dos">
            <Cartilla titulo="jokio"></Cartilla>
          </div>
          <div className="tres">
            <h3>Enlace a redes sociales</h3>
          </div>
        
        <div className="pie">
          <p>Realizado: Yuri Lidia Aruquipa Añahuaya _ Año: 2025</p>
        </div>
      </div>
    </>
  )
}

export default Cartillap