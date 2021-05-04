import './App.css';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom'
import Home from "./component/Home"
import Portfolio from "./component/Portfolio"
function App() {
  return (
    <Router>
      <div className="App">
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/portfolio/:id" component={Portfolio} />
        </Switch>
      </div>
    </Router>

  );
}

export default App;
