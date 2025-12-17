import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import 'bootstrap-icons/font/bootstrap-icons.css'
import './style.css';

import BlogRouters from './pages/BlogRouters.js'
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <main>
          <BlogRouters />
        </main>
      </AuthProvider>
    </div>
  );
}

export default App;
