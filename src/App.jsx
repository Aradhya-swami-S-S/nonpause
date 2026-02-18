import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Current from './pages/Current';
import Forecast from './pages/Forecast';
import Historical from './pages/Historical';
import Marine from './pages/Marine';
import Locations from './pages/Locations';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <div className="container">
          <nav className="glass">
            <ul>
              <li><NavLink to="/" end>Current Weather</NavLink></li>
              <li><NavLink to="/forecast">Forecast</NavLink></li>
              <li><NavLink to="/historical">Historical</NavLink></li>
              <li><NavLink to="/marine">Marine</NavLink></li>
              <li><NavLink to="/locations">Locations</NavLink></li>
            </ul>
          </nav>

          <Routes>
            <Route path="/" element={<Current />} />
            <Route path="/forecast" element={<Forecast />} />
            <Route path="/historical" element={<Historical />} />
            <Route path="/marine" element={<Marine />} />
            <Route path="/locations" element={<Locations />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
