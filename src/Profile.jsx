import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Profile() {
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        axios.get('http://localhost:3000/Profile')
            .then(res => setProfile(res.data))
            .catch(err => console.log(err));
    }, []);

    if (!profile) {
        return <p>Loading profile...</p>;
    }
    function Change(e){
        setProfile(prev=>({
            ...prev,[e.target.name]: e.target.value
        }))
    }
    function submit(){
        axios.put('http://localhost:3000/Profile',profile)
        .then(alert('Updated successfully'))
        .catch(err=>console.log(err));
    }

    return (
        <div>
            <div className='myProfile' key={profile.id}>
                <div style={{display:'flex'}}>
                <img src={profile.Profilepic} alt="Profile Pic" />
              <Link to='/Followers'> <h1 style={{marginLeft:'50rem',color:'black'}}>Followers</h1></Link> 
                </div>
                <h1>{profile.username}</h1>
            </div>
                <input  className='profilechange' name ='username' onChange={Change} type="text" value={profile.username}/>
                <input  className='profilechange' name='Profilepic' onChange={Change} type="text" value={profile.Profilepic}/>
                <button className='profilechange' onClick={submit}>UPDATE</button>
            
        </div>
    );
}

export default Profile;
