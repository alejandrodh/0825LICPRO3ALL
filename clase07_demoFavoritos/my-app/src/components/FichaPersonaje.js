import React, { Component } from 'react';

class FichaPersonaje extends Component {
  constructor(props) {
    super(props);
    this.state = {
      favs: false, 
    };
  }

  componentDidMount() {
    const id = this.props.data.id;
    const favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];
     // Verificar si está en favoritos
    if (favoritos.includes(id)) {
      this.setState({ favs: true }); // Si está actualizo el estado
    }
  }

  agregarAFavoritos = () => {
    const id = this.props.data.id; 
    let favoritos = JSON.parse(localStorage.getItem('favoritos')) || []; 
    if (!favoritos.includes(id)) {
      favoritos.push(id); //
      localStorage.setItem('favoritos', JSON.stringify(favoritos)); 
      this.setState(
        { 
          favs: true 
        }
      ); 
    }
  };

// agregarAFavoritos = () => {
//   const id = this.props.data.id;
//   localStorage.setItem('favoritos', JSON.stringify([id]));
//   this.setState(
// {  
//   favs: true 
// }
//);
// };

 
  quitarDeFavoritos = () => {
    const id = this.props.data.id;
    let favoritos = JSON.parse(localStorage.getItem('favoritos')) || []; 
    favoritos = favoritos.filter((elm)=> elm !== id)
    localStorage.setItem('favoritos', JSON.stringify(favoritos)); 
    this.setState(
      { 
        favs: false 
      }
    );
  };

  render() {
    return (
      <article>
        <img src={this.props.data.image} alt={this.props.data.name} />
        <p>Nombre: {this.props.data.name}</p>
        {this.state.favs ? (
          <button onClick={this.quitarDeFavoritos}>Quitar de favoritos</button>
        ) : (
          <button onClick={this.agregarAFavoritos}>Agregar a favoritos</button>
        )}
      </article>
    );
  }
}

export default FichaPersonaje;
