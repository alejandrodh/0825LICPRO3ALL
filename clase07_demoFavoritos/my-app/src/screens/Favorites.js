// Página de favoritos.
// Agregar la pantalla en el ruteador.
//Recorremos el array de favoritos de localstrage y hacemos una petición por cada id.

import React, { Component } from 'react';
import FichaPersonaje from '../components/FichaPersonaje';
import { Link } from 'react-router-dom';

class Favorites extends Component {
    constructor(props){
        super(props);
        this.state = {
            personajes: false,
            favoritos:[],
        }
    }

    componentDidMount(){
        
        let recuperoStorage = localStorage.getItem("favsCharacters");
        
        //Chequear si hay array de favoritos
        if (recuperoStorage !== null){
            //Parsearlo.
            let idFavoritos = JSON.parse(recuperoStorage);
            console.log(recuperoStorage);
            console.log(idFavoritos);

            let personajes = [];
            idFavoritos.map(unIdFavorito =>{
                return fetch("https://rickandmortyapi.com/api/character/" + unIdFavorito)
                    .then(response => response.json())
                    .then(data => { 
                        personajes.push(data);
                        
                        this.setState({ 
                            favoritos: personajes,
                            personajes: true
                        })
                    })
                .catch( e => console.log(e))
            })
        }
    
    }

    render(){
        console.log(this.state.personajes);
        
        return(
            <section className='container'>
                <h1>Personajes favoritos <Link to="/">ir a Home</Link></h1>
                
                { this.state.personajes === false ? 
                    <p>No hay personajes favoritos seleccionados.</p> :
                  this.state.favoritos.map( unFavorito => <FichaPersonaje data={ unFavorito } key={unFavorito.id}/>)        
                }
            </section>
        )
    }

}

export default Favorites
