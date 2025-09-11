// Página de favoritos.
// Agregar la pantalla en el ruteador.
//Recorremos el array de favoritos de localstrage y hacemos una petición por cada id.

import React, { Component } from 'react';
import FichaPersonaje from '../components/FichaPersonaje';

class Favorites extends Component {
    constructor(props){
        super(props);
        this.state = {
            personajes: false,
            favoritos:[],
        }
    }

    componentDidMount(){
        let favoritos = [];

        let recuperoStorage = localStorage.getItem("favsCharacters");
        
        //Chequear si hay array de favoritos
        if (recuperoStorage !== null){
            //Parsearlo.
            let idFavoritos = JSON.parse(recuperoStorage);
            console.log(recuperoStorage);
            // console.log(idFavoritos);

            for (let i=0; i<idFavoritos.length; i++){
                fetch("https://rickandmortyapi.com/api/character/" + idFavoritos[i])
                    .then(response => response.json())
                    .then(data => { 
                        favoritos.push(data);
                    })
                    .catch( e => console.log(e))
                    console.log(favoritos);
                }

                this.setState({ 
                    personajes: true,
                    favoritos: favoritos,
                })
        }
    }

    render(){
        console.log(this.state.personajes);
        
        return(
            <section className='container'>
                <h1>Personajes favoritos</h1>
                { this.state.personajes === false ? 
                    <p>No hay personajes favoritos seleccionados.</p> :
                  this.state.favoritos.map( unFavorito => <p >{ unFavorito.name }</p>)        
                }
            </section>
        )
    }

}

export default Favorites
