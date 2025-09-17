import React, { Component } from "react";
import { withRouter } from "react-router-dom";

class Buscador extends Component {
  constructor() {
    super();

    this.state = {
      busqueda: "",
    };
  }

  submit(e) {
    e.preventDefault();
    this.props.history.push(`/search-results/${this.state.busqueda}`);
  }

  render() {
    return (
      <form onSubmit={(e) => this.submit(e)}>
        <input
          type="text"
          placeholder="Buscar personajes..."
          value={this.state.busqueda}
          onChange={(e) => this.setState({ busqueda: e.target.value })}
        />
        <button type="submit" className="btn">
          Buscar
        </button>
      </form>
    );
  }
}

export default withRouter(Buscador);
