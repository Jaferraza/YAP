import { createRoot } from 'react-dom/client'
import App from './app.jsx'
import './style.css'

const app = document.getElementById('app')

createRoot(app).render(<App/>)
