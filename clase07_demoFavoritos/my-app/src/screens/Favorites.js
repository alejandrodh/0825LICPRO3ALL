// Página de favoritos.
// Agregar la pantalla en el ruteador.
//Recorremos el array de favoritos de localstrage y hacemos una petición por cada id.


import { Link } from 'react-router-dom';

import FichaPersonaje from '../components/FichaPersonaje';
import React, { Component } from 'react';

class Favorites extends Component {
    constructor() {
        super();
        this.state = {
            favoritos: []

        }
    }



    componentDidMount() {
        let favoritos = [];
        let recuperoStorage = localStorage.getItem("favsCharacters");
        if (recuperoStorage !== null) {
            favoritos = JSON.parse(recuperoStorage);
            console.log(favoritos);
            this.setState({ favoritos: favoritos });
        }
        let personajes = [];
        favoritos.map(id => {
            fetch(`https://rickandmortyapi.com/api/character/${id}`)
                .then(res => res.json())
                .then(data => {
                    personajes.push(data);
                    this.setState({ favoritos: personajes });
                })
                .catch(err => console.log(err))
        })

        console.log(personajes);
    }



    quitarFavorito (id)  {
        let favsStorage = JSON.parse(localStorage.getItem("favsCharacters")) || [];
        favsStorage = favsStorage.filter(favId => favId !== id);
        localStorage.setItem("favsCharacters", JSON.stringify(favsStorage));

        this.setState({
            favoritos: this.state.favoritos.filter(p => p.id !== id)
        });
    }

    render() {

        return (
            <section className='main'>
                <Link to="/">Ir a home</Link>
                <h1>Favoritos</h1>
                <p>Acá van a ir los personajes que hayas marcado como favoritos</p>
                <div className='listado'>
                    {
                        this.state.favoritos.length === 0 ?
                            <p>No hay favoritos seleccionados</p>
                            :
                            this.state.favoritos.map(personaje => (
                                <FichaPersonaje
                                    key={personaje.id}
                                    data={personaje}
                                    quitarFavorito={()=>this.quitarFavorito(personaje.id)}
                                />
                            ))
                    }
                </div>

            </section>


        )
    }


}

export default Favorites