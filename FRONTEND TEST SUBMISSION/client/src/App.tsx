import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import ShortenerPage from './pages/ShortenerPage';
import StatisticsPage from './pages/StatisticsPage';

const App: React.FC = () => {
    return (
        <Router>
            <Switch>
                <Route path="/" exact component={ShortenerPage} />
                <Route path="/statistics" component={StatisticsPage} />
            </Switch>
        </Router>
    );
};

export default App;