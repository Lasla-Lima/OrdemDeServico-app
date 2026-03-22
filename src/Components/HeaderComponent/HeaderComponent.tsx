

function HeaderComponent () {
    return(
        <>
            <header>
                <nav className="navbar navbar-expand-lg bg-body-tertiary">
                    <div className="container-fluid">
                        <h2 className="navbar-brand" href="#">Home</h2>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse ms-5" id="navbarNavDropdown">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="#">Setor</a>
                            </li>
                            <li className="nav-item ms-2">
                            <a className="nav-link" href="#">Equipamentos</a>
                            </li>
                            <li className="nav-item ms-2">
                            <a className="nav-link" href="#">Tipo de Manutenção</a>
                            </li>
                            <li className="nav-item ms-2">
                            <a className="nav-link" href="#">Ordem de Serviço</a>
                            </li>
                        </ul>
                        </div>
                    </div>
                </nav>
            </header>       
        </>
    )
}

export default HeaderComponent