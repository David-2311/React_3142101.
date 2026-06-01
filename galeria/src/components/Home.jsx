import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  return (
    <div>
      <h1>Inicio</h1>
      <button onClick={() => navigate('/galeria')}>Ver Galería</button>
    </div>
  )
}

export default Home
