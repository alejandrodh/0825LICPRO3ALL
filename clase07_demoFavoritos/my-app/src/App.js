import { Route, Switch } from "react-router-dom";
import Navbar from "./components/Navbar";
import Favorites from "./screens/Favorites";
import Home from "./screens/Home";

function App() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route path="/" exact={true} component={Home} />
        <Route path="/favorites" exact={true} component={Favorites} />
      </Switch>
    </>
  );
}

export default App;
