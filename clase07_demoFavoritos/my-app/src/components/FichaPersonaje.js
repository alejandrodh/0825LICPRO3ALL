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


    agregarAFavoritos(id){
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
        favoritos.push(id);

        //Pasarlo a string y guardarlo en localstorage
        let favsActualizado = JSON.stringify(favoritos);
        localStorage.setItem("favsCharacters", favsActualizado);
        console.log(localStorage);

        //Cambiamos el estado para que se modifique la interfaz y se muestre el botón para quitar.
        this.setState({favs: true});
        

    }

    quitarDeFavoritos(id){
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
        let favsActualizado = favoritos.filter(function(idFavorito){
            return idFavorito !== id
        })

        //Pasarlo a string y guardarlo en localstorage
        let favsToStorage = JSON.stringify(favsActualizado);
        localStorage.setItem("favsCharacters", favsToStorage);
        console.log(localStorage);

        //Cambiamos el estado para que se modifique la interfaz y se muestre el botón para aqgregar.
        this.setState({favs: false});

        //Último paso: modificar el estado de la pantalla ejecutando la función que viene por props. Ponemos el if para chequear que suceda solo en la pantalla de favoritos
        if (this.props.actualizarLista){
            this.props.actualizarLista(this.props.data.id);
        }
        
    }


    render(){
        return(
            <article>
                <img src={this.props.data.image} alt="RyM"/>
                <p>Nombre: {this.props.data.name}</p>
                {/* Mostrar el botón que corresponda según si la tarjeta está o no en favoritos */}
                { this.state.favs === false ? 
                <button onClick={()=>this.agregarAFavoritos(this.props.data.id)} >Agregar a favoritos</button>
                 :
                <button onClick={()=>this.quitarDeFavoritos(this.props.data.id)} >Quitar a favoritos</button>
                }
                
                                
            </article>
        )
    }

}

export default FichaPersonaje;