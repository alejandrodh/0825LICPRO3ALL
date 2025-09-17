import React, { Component } from "react";
import FichaPersonaje from "../components/FichaPersonaje";

class SearchResults extends Component {
  constructor() {
    super();

    this.state = {
      results: [],
      isLoading: true,
    };
  }

  componentDidMount() {
    const query = this.props.match.params.query;

    fetch(`https://rickandmortyapi.com/api/character/?name=${query}`)
      .then((response) => response.json())
      .then((data) => {
        this.setState({
          results: data.results,
          isLoading: false,
        });
      });
  }

  componentDidUpdate(prevProps) {
    const propAnterior = prevProps.match.params.query;
    const propActual = this.props.match.params.query;

    if (propAnterior !== propActual) {
      const query = this.props.match.params.query;

      fetch(`https://rickandmortyapi.com/api/character/?name=${query}`)
        .then((response) => response.json())
        .then((data) => {
          this.setState({
            results: data.results,
            isLoading: false,
          });
        });
    }
  }

  render() {
    return (
      <div>
        <h1>Resultados de búsqueda para: {this.props.match.params.query}</h1>
        {this.state.isLoading ? (
          <p>Cargando...</p>
        ) : (
          <section className="card-container">
            {this.state.results.map((ch) => (
              <FichaPersonaje key={ch.id} data={ch} />
            ))}
          </section>
        )}
      </div>
    );
  }
}

export default SearchResults;
