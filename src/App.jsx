import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Home } from './Components/Home/Home';
import { Contact } from './Components/Contact/Contact';
import { Portofolio } from './Components/Portofolio/Portofolio';
import { Layout } from './Components/Layout/Layout';
import { About } from "./Components/About/About";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },  
      { path: "Home", element: <Home /> },
      { path: "About", element: <About /> },
      { path: "Portofolio", element: <Portofolio /> },
      { path: "Contact", element: <Contact /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
