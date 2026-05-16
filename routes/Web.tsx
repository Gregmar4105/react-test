
import { Routes, Route } from 'react-router-dom';
import Dashboard from '../src/Pages/Dashboard';
import Profile from '../src/Pages/Profile';

export default function Web() {
    return (
        <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile" element={<Profile />} />
        </Routes>
    );
}
