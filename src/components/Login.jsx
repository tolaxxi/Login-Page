import 'login.css';
import { GrGoogle } from 'react-icons/gr';
const Login = () => {
  return (
    <div>
      <h2>
        Log in
        <div className="social-btns">
          <button><GrGoogle</button>
          <button></button>
          <button></button>
        </div>
      </h2>
    </div>
  );
};
export default Login;
