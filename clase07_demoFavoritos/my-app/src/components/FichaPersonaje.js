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
        console.log("Chequeando id en array local");
        //Vamos a necesitar un array para guardar o recuperar datos del storage
        let favoritos = [];
        
        let recuperoStorage = localStorage.getItem("favsCharacters");
        //Chequear si hay array de favoritos
        if (recuperoStorage !== null){
            //Recuperarlo y parsearlo.
            favoritos = JSON.parse(recuperoStorage);

            //Modificar la interfaz visual
            if(favoritos.includes(this.props.data.id)){
                this.setState({favs:true})
            }
        }


    }


    agregarAFavoritos(){
        console.log("Agregamos un id en un array local");
        //Vamos a necesitar un array para guardar o recuperar datos del storage
        let favoritos = [];
        
        let recuperoStorage = localStorage.getItem("favsCharacters");
        //Chequear si hay array de favoritos
        if (recuperoStorage !== null){
            //Recuperarlo y parsearlo.
            favoritos = JSON.parse(recuperoStorage);
        }

        //Agregar un id al array. (El control del id en el array lo hizo componentDidMount).
        favoritos.push(this.props.data.id)

        //Pasarlo a string y guardarlo en localstorage
        let favsActualizado = JSON.stringify(favoritos);
        localStorage.setItem("favsCharacters", favsActualizado);
        console.log(localStorage);

        //Cambiamos el estado para que se modifique la interfaz y se muestre el botón para quitar.
        this.setState({favs: true});
        

    }

    quitarDeFavoritos(){
        console.log("Quitamos un id en un array local");
        //Vamos a necesitar un array para guardar o recuperar datos del storage
        let favoritos = [];
        
        let recuperoStorage = localStorage.getItem("favsCharacters");
        //Chequear si hay array de favoritos
        if (recuperoStorage !== null){
            //Recuperarlo y parsearlo.
            favoritos = JSON.parse(recuperoStorage);
        }

        //Quitar el id del array (El control del id en el array lo hizo componentDidMount)
        let posicionEnElArray = favoritos.indexOf(this.props.data.id); //Para saber en dónde está el id.
        favoritos.splice(posicionEnElArray,1) //Elimina el id del array.

        //Pasarlo a string y guardarlo en localstorage
        let favsActualizado = JSON.stringify(favoritos);
        localStorage.setItem("favsCharacters", favsActualizado);
        console.log(localStorage);

        //Cambiamos el estado para que se modifique la interfaz y se muestre el botón para aqgregar.
        this.setState({favs: false});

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