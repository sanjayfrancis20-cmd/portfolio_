import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import Resume from './components/Resume';
import Projects from './components/Projects';
import Docs from './components/Docs';
import Contact from './components/Contact';

export default function App() {
  return (
    <Router>
      <Header />
      <main>
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/resume" component={Resume} />
          <Route path="/projects" component={Projects} />
          <Route path="/docs" component={Docs} />
          <Route path="/contact" component={Contact} />
          {/* fallback to home */}
          <Route component={Home} />
        </Switch>
      </main>
    </Router>
  );
}

