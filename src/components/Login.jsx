import './Login.css';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';
import { BsGithub } from 'react-icons/bs';
import { MdOutlineHorizontalRule } from 'react-icons/md';

const Login = () => {
  return (
    <section className="login-container">
      <h2>Log in</h2>
      <div className="social-btns">
        <button className="google-btn">
          <FcGoogle />
        </button>
        <button className="facebook-btn">
          <FaFacebook />
        </button>
        <button className="github-btn">
          <BsGithub />
        </button>
      </div>

      <div class="hr-text">
        <span>Or</span>
      </div>

      <div className="input-fields">
        <div>
          <label htmlFor="">Email address</label>
          <input type="email" />
        </div>

        <div className="password-container">
          <label htmlFor="">password</label>
          <input type="text" />
        </div>
        <p className="Forgot-text">Forgot password?</p>
      </div>

      <button className="login-btn">Log in</button>
      <p className="Cant-access-account">Cant't Access your Account?</p>

      <p className="Signup">
        Don't have an account? <a href="#">Sign up</a>
      </p>
    </section>
  );
};
export default Login;
