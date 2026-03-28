import { useNavigate } from 'react-router-dom'

function Login(){
      const navigate = useNavigate()

    return(
        <div> 
            <input type="text" placeholder="IDを入力してください" />
            <input type="password" placeholder="パスワードを入力してください" />
            <button onClick={() => navigate('/stages')}>ログイン</button>
        </div>
    )
}
export default Login