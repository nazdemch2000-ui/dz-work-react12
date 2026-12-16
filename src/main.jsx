import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import ClickProvider from "./components/ClickProvider";

createRoot(document.getElementById("root")).render(
    <ClickProvider>
        <App />
    </ClickProvider>
);
