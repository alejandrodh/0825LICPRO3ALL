import React, { Component } from "react";
import FichaPersonaje from "../components/FichaPersonaje";

export class Favorites extends Component {
  constructor() {
    super();
    this.state = {
      favoritos: [],
    };
  }

  componentDidMount() {
    // :'(
    const favoritosDeLocalStorage =
      JSON.parse(localStorage.getItem("favoritos")) || [];

    if (favoritosDeLocalStorage.length > 0) {
      favoritosDeLocalStorage.map((id) => {
        fetch(`https://rickandmortyapi.com/api/character/${id}`)
          .then((response) => response.json())
          .then((data) => {
            this.state.favoritos.push(data);
            this.setState({ favoritos: this.state.favoritos });
          })
          .catch((e) => console.log(e));
      });
    }
  }

  render() {
    return (
      <>
        <h1>Favoritos</h1>
        {this.state.favoritos.length === 0 ? (
          <p>No tenés favoritos</p>
        ) : (
          this.state.favoritos.map((unPersonaje) => (
            <FichaPersonaje data={unPersonaje} key={unPersonaje.id} />
          ))
        )}
      </>
    );
  }
}

export default Favorites;
