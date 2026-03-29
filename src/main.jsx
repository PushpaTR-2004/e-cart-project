import { createRoot } from 'react-dom/client';
import { MemoryRouter, RouterProvider } from 'react-router-dom'
import './index.css';
import { myRouter } from './Map/Map';
import AuthUserContext, { AuthUser } from './Context/AuthUserContext';
import CartContext from './Context/CartContext';

createRoot(document.getElementById("root")).render(
    <CartContext>        
        <AuthUserContext>
            <RouterProvider router={myRouter} />
        </AuthUserContext>
    </CartContext>
);

