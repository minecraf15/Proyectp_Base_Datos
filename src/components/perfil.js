import React, { useState } from 'react';
import face from '../img/facebook.png'
import twit from '../img/x-twitter-logo-on-black-circle-5694247.png'
import "./perfil.css"; // Importa el CSS


function EditProfile() {
    const [fullName, setFullName] = useState('James');
    const [username, setUsername] = useState('Allan');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [email, setEmail] = useState('demomail@mail.com');
    const [confirmEmail, setConfirmEmail] = useState('demomail@mail.com');
    const [facebookUsername, setFacebookUsername] = useState('');
    const [twitterUsername, setTwitterUsername] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Datos del perfil actualizados:', {
            fullName,
            username,
            email,
            facebookUsername,
            twitterUsername,
        });
    };

    return (
        <div className="container_4">
            <div className="edit_2">
                <h2 className='h_2'>Edit Profile</h2>

                <div className="tabs_2">
                    <button className="active">User info</button>
                    <button>Billing Information</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group_2">
                        <div>
                            <label>Full Name</label>
                            <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                        </div>
                        <div>
                            <label>Username</label>
                            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
                        </div>
                    </div>

                    <div className="form-group_2">
                        <div>
                            <label>Password</label>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                        </div>
                        <div>
                            <label>Confirm Password</label>
                            <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                        </div>
                    </div>

                    <div className="form-group_2">
                        <div>
                            <label>Email Address</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <div>
                            <label>Confirm Email Address</label>
                            <input type="email" value={confirmEmail} onChange={(e) => setConfirmEmail(e.target.value)} />
                        </div>
                    </div>

                    <h3 className='h_3'>Social Profile</h3>
                    <div className="form-group_2">
                        <div className="social_2">
                            <img src={face} alt="Facebook" />
                            <input type="text" value={facebookUsername} placeholder="Facebook Username" onChange={(e) => { setFacebookUsername(e.target.value) }} />
                        </div>
                        <div className="social_2">
                            <img src={twit} alt="Twitter" />
                            <input type="text" value={twitterUsername} placeholder="Twitter Username" onChange={(e) => { setTwitterUsername(e.target.value) }} />
                        </div>
                    </div>

                    <button className="update-button_2" type="submit">Update info</button>
                </form>
            </div>
        </div>
    );

}

export default EditProfile;