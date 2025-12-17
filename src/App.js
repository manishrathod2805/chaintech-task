import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Account from "./pages/account";
import ProtectedRoute from "./components/Protectedroute";


export default function App() {
const [user, setUser] = useState(null);


return (
<Router>
<Routes>
<Route path="/" element={user ? <Navigate to="/account" /> : <Login onLogin={setUser} />} />
<Route path="/register" element={<Register onRegister={setUser} />} />
<Route
path="/account"
element={
<ProtectedRoute user={user}>
<Account user={user} onUpdate={setUser} />
</ProtectedRoute>
}
/>
</Routes>
</Router>
);
}