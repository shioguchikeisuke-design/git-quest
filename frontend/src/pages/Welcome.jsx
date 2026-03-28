import { useNavigate } from 'react-router-dom'

function Welcome() {
  const navigate = useNavigate()

  return (
    <div id="welcome">
      <h1>Welcome to Git Quest</h1>
      <button id='click' onClick={() => navigate('/login')}>
        Start
      </button>
    </div>
  )
}

export default Welcome
