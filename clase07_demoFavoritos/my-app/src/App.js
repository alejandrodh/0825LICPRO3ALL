import { Switch, Route } from 'react-router-dom';
import Home from './screens/Home';
import Favorites from './screens/Favorites';

function App() {
  return (
    <Switch>
      <Route path='/' exact={ true } component= { Home } />
      <Route path='/favoritosRM' component= { Favorites } />
    </Switch>
  );
}

export default App;
