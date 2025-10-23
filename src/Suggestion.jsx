import { useEffect, useState } from "react";
import axios from "axios";
import './index.css'
function Suggestion() {
    const [Suggestion,setSuggestion]=useState([])

  useEffect(()=>{
    fetch('http://localhost:3000/Suggestion')
    .then(data=>data.json())
    .then(data=>setSuggestion(data))
    .catch(err=>console.log(err))
  },[])
 
   const handlefollow=async(id,url,name)=>{
    try{
      const data=await axios.get('http://localhost:3000/Followers')
      const res= await data.data
      const is=res.some(item=>item.id===id)
      if(is){
        alert('Already Followed')
      }
      else{
        await axios.post('http://localhost:3000/Followers',{
          id:id,
          username:name,
          profilePic:url
        });
        alert('Followed')
      }
    }
    catch(error){
      console.log(error)

    }
   };


    return (
        <>
            <div className="profileside">
              <img className="profilepic" src="src\public\assets\myprofile.jpg" alt="" />
              <h3 className="username">Leo</h3>
              <h3 className="follow" >switch</h3>
            </div>
            <div>
                <h3>Suggestions for you</h3>
            </div>
            <div>
          {Suggestion.map((pos) => (
          <div  key={pos.id}>
            <div className="profileside">
              <img className="profilepic" src={pos.profilePic} alt="" />
              <h3 className="username">{pos.username}</h3>
              <a className="follow"  onClick={()=>{handlefollow(pos.id,pos.profilePic,pos.username)}}>Follow</a>
            </div>
            </div>
            ))}
            </div>

        </>
        );
}
export default Suggestion;