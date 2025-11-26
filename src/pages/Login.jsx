import registerOverlayImage from '../assets/th.jpg'
import { Link } from 'react-router';

const Login = () => {
    return (
        <div className='form-container'>
            <div>
                <img src={registerOverlayImage} alt="Image of a man on pc" />
            </div>
            <form action="">
                <h1>Welcome Back</h1>
                <p>Sign in to continue</p>
                <input type="email" placeholder='Email Address' />
                <input type="password" placeholder='Create Password' />
                <button>Login</button>
                <a href=''>Forgot Password?</a>
                <div>
                    <p>Don't have an account?</p>
                    <Link to='/register'>Register</Link>
                </div>
            </form>
        </div>
    )
}

export default Login;