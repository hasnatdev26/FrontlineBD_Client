import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "react-quill-new/dist/quill.snow.css";
import {
  RouterProvider,
} from "react-router-dom";
import { router } from './Router/Router.jsx';
import { UserProvider } from './context/UserContext.jsx';
import { WishlistProvider } from './context/WishlistContext.jsx';
import { CartProvider } from './context/CartContext.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider>
      <WishlistProvider>
        <CartProvider>
          <RouterProvider router={router} />
        </CartProvider>
      </WishlistProvider>
    </UserProvider>
  </StrictMode>,
)
