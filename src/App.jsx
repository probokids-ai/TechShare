import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/templates/Layout';
import Home from './pages/Home';
import Article from './pages/Article';
import Editor from './pages/Editor';

function EditorRoute() {
  const { id } = useParams();
  return <Editor key={id ?? 'create'} />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="articles/:id" element={<Article />} />
            <Route path="create" element={<EditorRoute />} />
            <Route path="edit/:id" element={<EditorRoute />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
