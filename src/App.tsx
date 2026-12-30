import { HashRouter, NavLink, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ClassesPage from './pages/ClassesPage';
import ClassDetailsPage from './pages/ClassDetailsPage';
import AddClassPage from './pages/AddClassPage';
import EditClassPage from './pages/EditClassPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <HashRouter>
      <nav aria-label="Main">
        <NavLink to="/" end>Home</NavLink> | <NavLink to="/classes" end>Classes</NavLink> |{' '}
        <NavLink to="/add">Add class</NavLink>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/classes" element={<ClassesPage />} />
          <Route path="/classes/:id" element={<ClassDetailsPage />} />
          <Route path="/classes/:id/edit" element={<EditClassPage />} />
          <Route path="/add" element={<AddClassPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </HashRouter>
  );
}

export default App;

