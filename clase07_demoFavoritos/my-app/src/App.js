import React from "react";
import { Route, Switch } from "react-router-dom";
import Buscador from "./components/Buscador";
import Favorites from "./screens/Favorites";
import Home from "./screens/Home";
import SearchResults from "./screens/SearchResults";

function App() {
  return (
    <React.Fragment>
      <Buscador />
      <Switch>
        <Route path="/" exact={true} component={Home} />
        <Route path="/favorites" component={Favorites} />
        <Route path="/search-results/:query" component={SearchResults} />
      </Switch>
    </React.Fragment>
  );
}

export default App;
