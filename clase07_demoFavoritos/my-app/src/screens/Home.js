import React, { Component } from 'react';
import FichaPersonaje from '../components/FichaPersonaje';
import { Link } from 'react-router-dom';

class Home extends Component {
    constructor(props){
        super(props);
        this.state = {
            personajes: false,
        }
    }

    componentDidMount(){
        fetch("https://rickandmortyapi.com/api/character")
            .then(response => response.json())
            .then(data => { 
                this.setState({ personajes: data.results})
            })
            .catch( e => console.log(e))
    }

    render(){
        console.log(this.state.personajes);
        
        return(
            <section className='container'>
                <h1>Home de personajes <Link to="/favorites">ir a Favoritos</Link></h1>
                
                { this.state.personajes === false ? 
                    <p>Cargando...</p> :
                  this.state.personajes.map( unPersonaje => <FichaPersonaje data={ unPersonaje } key={unPersonaje.id}/>)        
                }
                

            </section>
        )
    }

}

export default Home