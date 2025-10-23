import './Side.css';
import { useNavigate } from 'react-router-dom';

function Sidebar() {

    const Nav=useNavigate();
    return (
        <>
            <div className="sidebar">
                <img style={{ width: '100px' }} src="src\public\assets\instagram_text.png" alt="" />
                <div>
                    <i className="bi bi-house-door"></i>
                    Home
                </div>
                <div>
                    <i className="bi bi-search"></i>
                    Search
                </div>
                <div>
                    <i className="bi bi-compass"></i>
                    Explore
                </div>
                <div>
                    <i className="bi bi-film"></i>
                    Reels
                </div>
                <div>
                    <i className="bi bi-heart"></i>
                    Notification
                </div>
                <div>
                    <i className="bi bi-plus-square"></i>
                    Create
                </div>
                
            </div>
            <div className="bottom" >
                <div onClick={()=>Nav('/profile')} style={{cursor:'pointer'}}>
                    <i className="bi bi-person-circle"></i>
                    Profile
                </div>
        
                <div>
                    <i className="bi bi-three-dots-vertical"></i>
                    More
                </div>
            </div>

        </>);
}
export default Sidebar;