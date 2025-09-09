import React, {Component} from 'react';

class FichaPersonaje extends Component {
    constructor(props){
        super(props)
        this.state = {
            favs: false            
        }
    }

    //2do momento. Encontrarse en el array de favoritos.
    componentDidMount(){
        //Chequer si la terjeta está o no en el array de favioritos.

        //Modificar la interfaz visual

    }


    agregarAFavoritos(){
        console.log("Agrego un id en un array local");
        //Chequear si hay array de favoritos

        //Recuperarlo y parsearlo.

        //Agregar un id al array. (El control del id en el array lo hizo componentDidMount

        //Pasarlo a string y guardarlo en localstorage

    }

    quitarDeFavoritos(){
         //Chequear si hay array de favoritos

        //Recuperarlo y parsearlo.

        //Quitar el id del array (El control del id en el array lo hizo componentDidMount)

        //Pasarlo a string y guardarlo en localstorage

    }


    render(){
        return(
            <article>
                <img src={this.props.data.image} alt="RyM"/>
                <p>Nombre: {this.props.data.name}</p>
                {/* Mostrar el botón que corresponda según si la tarjeta está o no en favoritos */}
                { this.state.favs === false ? 
                <button onClick={()=>this.agregarAFavoritos()} >Agregar a favoritos</button>
                 :
                <button onClick={()=>this.quitarDeFavoritos()} >Quitar a favoritos</button>
                }
                
                                
            </article>
        )
    }

}

export default FichaPersonaje;