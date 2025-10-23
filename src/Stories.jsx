import { useEffect, useState } from "react";
import './App.css'
import { useNavigate } from "react-router-dom";

function Stories() {
  const [Story, setStory] = useState([]);
  const Navigate=useNavigate();

  if(!Story) return<div>Loading</div>
  useEffect(()=>{
    fetch('http://localhost:3000/stories')
    .then(assign=>assign.json())
    .then(assign=>setStory(assign))
    .catch(console.log('erro'));
  },[])
let tot=0;


  return (
<>
    <div style={{width:"0%",display:"none"}}>
        {tot=Story.length}
    </div>
    <  div className="stories">
      {Story.map((st) => (
        <div className="story-card" onClick={()=>{Navigate(`/Story/${st.id}/${tot}`)}} key={st.id}>
          <img src={st.user.profilePic} alt={`${st.user.username}'s profile`} />
          <h3>{st.user.username}</h3>
        </div>
      ))}
    </div>
    </>
  );
}

export default Stories;
