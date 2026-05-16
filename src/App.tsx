// src/App.tsx
import { BrowserRouter, Link } from 'react-router-dom';
import AppRoutes from '../routes/Web';

export default function App() {
    return (
        <BrowserRouter>
            {/* Global navigation component can sit here */}
            <nav style={{ padding: '20px', background: '#eee' }}>
                <Link to="/" style={{ marginRight: '10px' }}>Dashboard</Link>
                <Link to="/profile">Profile</Link>
            </nav>

            {/* This renders the correct page component dynamically */}
            <AppRoutes />
        </BrowserRouter>
    );
}
