import { data, Link, useNavigate } from 'react-router';
import registerOverlayImage from '../assets/th.jpg'
import { useState } from 'react';

const Register = () => {
    // 'https://dummyjson.com/users/add'
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        // console.log({fullName, email, password, confirmPassword})

        fetch('https://dummyjson.com/users/add', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                fullName,
                email,
                password,
                confirmPassword
            })
        }).then(res => {
            if (res.status === 201) {
                navigate('/login', {replace: true});
            }
            res.json()
        })
          .then(data => console
            .log(data)
          );
    }


    return (
        <div className='form-container'>
            <div>
                <img src={registerOverlayImage} alt="Image of a man on pc" />
            </div>
            <form onSubmit={handleSubmit}>
                <h1>Welcome</h1>
                <p>Register to start using our features</p>
                <input onChange={(e) => setFullName(e.target.value)} type="text" placeholder='Full Name' />
                <input onChange={(e) => setEmail(e.target.value)} type="email" placeholder='Email Address' />
                <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder='Create Password' />
                <input onChange={(e) => setConfirmPassword(e.target.value)} type="password" placeholder='Confirm Password' />
                <button>Register</button>
                <div>
                    <p>Already have an account?</p>
                    <a href="">
                        <Link to='/login'>Sign in</Link>
                    </a>
                </div>
            </form>
        </div>
    )
}

export default Register;