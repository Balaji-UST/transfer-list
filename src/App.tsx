import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TransferList from './components/TransferList/TransferList';
import NotFound from './components/NotFound/NotFound';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TransferList />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default App;
