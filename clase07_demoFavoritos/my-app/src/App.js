import { Switch, Route } from 'react-router-dom';
import Home from './screens/Home';

function App() {
  return (
    <Switch>
      <Route path='/' exact={ true } component= { Home } />
    </Switch>
  );
}

export default App;
