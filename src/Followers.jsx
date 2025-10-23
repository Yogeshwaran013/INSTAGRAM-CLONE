import { useEffect, useState } from "react";
import axios from "axios";
import './index.css';
function Followers() {
    const [followers, setFollowers] = useState([])

    useEffect(() => {
        axios.get('http://localhost:3000/Followers')
            .then(data => setFollowers(data.data))
            .catch(err => console.log(err))
    },[followers])
    function unfollow(id){
        axios.delete(`http://localhost:3000/Followers/${id}`)
        .then(alert('unfollowed'))
        .catch(err=>console.log(err))

    }
    return <>
        <div>
                <h1 style={{alignItems:'center'}}>Followers</h1>
            <ul className="followers-list">
                {followers.map((f1) => (
                    <li className="follower-item" key={f1.id}>
                        <img className="profile-pic" src={f1.profilePic} alt={f1.username} />
                        <span className="username">{f1.username}</span>
                        <button onClick={()=>{unfollow(f1.id)}} > Unfollow</button>
                    </li>
                ))}
            </ul>


        </div>
    </>
}
export default Followers;