import React, { Component } from "react";

class FichaPersonaje extends Component {
  constructor(props) {
    super(props);
    this.state = {
      esFavorito: false,
    };
  }

  componentDidMount() {
    const favoritos = localStorage.getItem("favoritos") || [];

    const existeEnLS = favoritos.includes(this.props.data.id);

    this.setState({
      esFavorito: existeEnLS,
    });
  }

  agregarAFavoritos() {
    const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    const arrayAEnviar = [...favoritos, this.props.data.id];

    localStorage.setItem("favoritos", JSON.stringify(arrayAEnviar));

    this.setState({
      esFavorito: true,
    });
  }

  quitarDeFavoritos() {
    const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    const arrayAModificar = favoritos.filter((pj) => pj !== this.props.data.id);

    localStorage.setItem("favoritos", JSON.stringify(arrayAModificar));

    this.setState({
      esFavorito: false,
    });
  }

  render() {
    return (
      <article>
        <img src={this.props.data.image} alt="RyM" />
        <p>Nombre: {this.props.data.name}</p>
        {this.state.esFavorito ? (
          <button onClick={() => this.quitarDeFavoritos()}>
            Quitar a favoritos
          </button>
        ) : (
          <button onClick={() => this.agregarAFavoritos()}>
            Agregar a favoritos
          </button>
        )}
      </article>
    );
  }
}

export default FichaPersonaje;
