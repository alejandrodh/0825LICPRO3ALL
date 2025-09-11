import React, { Component } from 'react';

class Favorites extends Component {
  constructor(props) {
    super(props);
    this.state = {
      favoritos: []
    };
  }

  componentDidMount() {
    const favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
    if (favoritos.length > 0) {
      let personajesFavoritos = [];     
      favoritos.map(id => {
        fetch(`https://rickandmortyapi.com/api/character/${id}`)
          .then(response => response.json())
          .then(data => {
            personajesFavoritos.push(data); 

            if (personajesFavoritos.length === favoritos.length) {
              this.setState({ favoritos: personajesFavoritos });
            }
          });
      });
    }
  }

  render() {
    const favoritos = this.state.favoritos;

    return (
      <div>
        <h1>Favoritos</h1>
        {favoritos.length > 0 ? (
          <div>
            {favoritos.map(personaje => (
              <div key={personaje.id}>
                <img src={personaje.image} alt={personaje.name} />
                <p>{personaje.name}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>No seleccionaste ningún favorito.</p> 
        )}
      </div>
    );
  }
}

export default Favorites;
