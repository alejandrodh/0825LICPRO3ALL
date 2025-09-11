import React, {Component} from 'react';

class FichaPersonaje extends Component {
    constructor(props){
        super(props)
        this.state = {
            favs: false            
        }
    }

    componentDidMount(){
        const storage = localStorage.getItem('rmFavs')
        const stParseado = JSON.parse(storage)
        const elPersonajeEsFav = stParseado.includes(this.props.data.id)
        if(elPersonajeEsFav){
            this.setState({favs: true})
        }
    }


    agregarAFavoritos(id){
        const storage = localStorage.getItem('rmFavs')
        const stParseado = JSON.parse(storage)
        if(stParseado === null){
            const primerFav = [id]
            const favStringificado = JSON.stringify(primerFav)
            localStorage.setItem('rmFavs', favStringificado)
        } else {
            stParseado.push(id)
            const favStringificado = JSON.stringify(stParseado)
            localStorage.setItem('rmFavs', favStringificado)
        }
        this.setState({favs: true})

    }

    quitarDeFavoritos(id){
        const storage = localStorage.getItem('rmFavs')
        const stParseado = JSON.parse(storage)
        const stFiltrado = stParseado.filter(elm => elm !== id)
        const stStringificado = JSON.stringify(stFiltrado)
        localStorage.setItem('rmFavs', stStringificado)        
        this.setState({favs: false})

        if(this.props.sacarFavoritosState){
            this.props.sacarFavoritosState(id)
        }
    }


    render(){
        return(
            <article>
                <img src={this.props.data.image} alt="RyM"/>
                <p>Nombre: {this.props.data.name}</p>
                {/* Mostrar el botón que corresponda según si la tarjeta está o no en favoritos */}
                { this.state.favs ? 
                    <button onClick={()=>this.quitarDeFavoritos(this.props.data.id)} >Quitar a favoritos</button>
                 :
                    <button onClick={()=>this.agregarAFavoritos(this.props.data.id)} >Agregar a favoritos</button>
                }
                
                                
            </article>
        )
    }

}

export default FichaPersonaje;