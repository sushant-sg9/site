import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home';
import Privacy from '../pages/Privacy';
import Terms from '../pages/Terms';
import About from '../pages/About';
import Contactus from '../pages/Contactus';
import Projects from '../pages/Projects';
import Services from '../pages/Services';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path:"/privacy",
    element:<Privacy/>
    
  },
  {
    path:"/terms",
    element:<Terms/>
    
  },
 {
    path: "/about-us",
    element: <About />,
  },
  {
    path:"/contact-us",
    element:<Contactus/>
    
  },
  {
    path:"/projects",
    element:<Projects/>
  },
  {
    path: "/services",
    element:<Services/>
  }
]);

export default router;