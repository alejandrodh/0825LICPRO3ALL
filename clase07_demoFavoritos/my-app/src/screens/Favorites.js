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
            favoritos:[],
        }
    }

    componentDidMount(){
        //Con esta funcionalidad se obtienen los datos y se muestran en pantalla.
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

    //Si una tarjeta de esta pantalla sale de favoritos hay que moficar el estado de la pantalla para que se recargue sin la tarjata. La función debe ejecutarse en la tarjeta como parte del proceso "quitar favoritos."

    quitarFavoritoDeLaPantalla(id){
        this.setState({
            favoritos: this.state.favoritos.filter(p => p.id !== id)
        });
    }


    render(){
        console.log(this.state.personajes);
        
        return(
            <section className='container'>
                <h1>Personajes favoritos <Link to="/">ir a Home</Link></h1>
                
                { this.state.favoritos.length === 0 ? 
                    <p>No hay personajes favoritos seleccionados.</p> :
                  this.state.favoritos.map( unFavorito => <FichaPersonaje data={ unFavorito } key={unFavorito.id} actualizarLista = {(id) => this.quitarFavoritoDeLaPantalla(id)}/>)        
                }
            </section>
        )
    }

}

export default Favorites
