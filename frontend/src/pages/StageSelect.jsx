import { useNavigate } from "react-router-dom"

function StageSelect() {
   const navigate = useNavigate()


  return (
    <div>
        <h1>StageSelect</h1>
        <button id = "Stage1" onClick={() => navigate('/stagechallenge')}>Stage1</button>
        <button id = "Stage2">Stage2</button>
    </div>
  )
}

export default StageSelect