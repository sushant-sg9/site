import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  // Add more routes here as needed
  // {
  //   path: "/about",
  //   element: <About />,
  // },
]);

export default router;