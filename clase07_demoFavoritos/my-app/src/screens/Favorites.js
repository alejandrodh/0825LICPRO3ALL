import React, { Component } from 'react'
import FichaPersonaje from '../components/FichaPersonaje'
export default class Favorites extends Component {
    constructor(props){
        super(props)
        this.state = {
            hayFavs: null,
            favoritos: []
        }
    }

    componentDidMount(){
        const storage = localStorage.getItem('rmFavs')
        const stParseado = JSON.parse(storage)
        if(stParseado !== null && stParseado.length > 0){
            // Comentar este bloque de codigo cuando se enteren del bug vvv           
            // stParseado.map(
            //     (id) => 
            //         fetch('https://rickandmortyapi.com/api/character/' + id)
            //         .then((resp) => resp.json())
            //         .then(data => this.setState({favoritos: this.state.favoritos.concat(data)}))
            //         .catch(err => console.log(err))
            // )
            // for(let i = 0; i < stParseado.length; i++){
            //     fetch('https://rickandmortyapi.com/api/character/' + stParseado[i])
            //     .then((resp) => resp.json())
            //     .then(data => this.setState({favoritos: this.state.favoritos.concat(data)}))
            //     .catch(err => console.log(err))

            // }
            // this.setState({hayFavs: true})
            //^^^^^^

            //Descomentar este bloque de codigo cuando se enteren del bug y ya tengan comentado el bloque de arriba
            //vvv
            Promise.all(
                stParseado.map(
                (id) => 
                    fetch('https://rickandmortyapi.com/api/character/' + id)
                    .then((resp) => resp.json())
                    .then(data => data)
            ))
            .then(dataCompleta => this.setState({favoritos: dataCompleta, hayFavs: true}))
            .catch(err => console.log(err)
            )
            // ^^^
        } else {
            this.setState({hayFavs: false})
        }
    }

    sacarFavoritosState(id){
        const favoritosFiltrado = this.state.favoritos.filter(elm => elm.id !== id)
        this.setState({
            favoritos: favoritosFiltrado,
            hayFavs: favoritosFiltrado.length === 0 ? false : true
        })
    }
    
    // componentDidUpdate(){
    //     if(this.state.favoritos.length === 0){
    //         this.setState({hayFavs: false})
    //     }
    // }

    render() {
        return (
            <section>
                <div>Favorites hola dh</div>
                <div>
                    { this.state.hayFavs === null ? 
                        <p>Buscando favoritos...</p> 
                        :
                        this.state.hayFavs ?
                            this.state.favoritos.map( unPersonaje => 
                            <FichaPersonaje 
                                data={ unPersonaje } 
                                key={unPersonaje.id}
                                sacarFavoritosState={(id)=> this.sacarFavoritosState(id)}
                            />)
                        :
                        <p>No hay favoritos</p>
                    }
                </div>
            </section>

        )
    }
}
