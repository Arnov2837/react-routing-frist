import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import About from './Component/About.jsx';
import Contuct from './Component/Contuct.jsx';
import Loging from './Component/Loging.jsx';





const router = createBrowserRouter([

  
  {
     path:"/",
     element: <App></App>
  },
  {
    path:"/About",
    element:<About></About>

  },
  {
    path:"Contuct",
    element:<Contuct></Contuct>
  },
  {
    path:"Loging",
    element:<Loging></Loging>
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <RouterProvider router={router} />
  </StrictMode>,
)
