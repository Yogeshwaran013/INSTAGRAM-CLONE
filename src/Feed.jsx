import { useState } from 'react';
import './index.css'
import Stories from './Stories.jsx'; 
function Feed() {
  const [data, setData] = useState({
    pos: [
      {
        id: "post1",
        user: {
          username: "nature_explorer",
          profilePic: "https://randomuser.me/api/portraits/men/35.jpg"
        },
        imageUrl: "https://picsum.photos/id/1043/600/600",
        caption: "The forest is my favorite escape 🌲🌿 #naturelove",
        likes: 198,
        isLiked: false,
        timestamp: "2025-07-16T08:30:00.000Z",
        comments: [
          { username: "samantha", text: "This looks so peaceful ✨" },
          { username: "ana_de_armas", text: "I wish I was there right now!" }
        ]
      },
      {
        id: "post2",
        user: {
          username: "elonmusk",
          profilePic: "https://randomuser.me/api/portraits/men/1.jpg"
        },
        imageUrl: "https://picsum.photos/id/237/600/600",
        caption: "Starship test complete. Mars is next! 🚀 #spacex",
        likes: 999,
        isLiked: true,
        timestamp: "2025-07-15T14:00:00.000Z",
        comments: [
          { username: "nature_explorer", text: "The future is here! 🔥" },
          { username: "samantha", text: "Can't wait to see Mars colonized!" }
        ]
      },
      {
        id: "post3",
        user: {
          username: "samantha",
          profilePic: "https://randomuser.me/api/portraits/women/22.jpg"
        },
        imageUrl: "https://picsum.photos/id/1025/600/600",
        caption: "Beach day vibes 🌊☀️ #summer",
        likes: 432,
        isLiked: false,
        timestamp: "2025-07-14T17:20:00.000Z",
        comments: [
          { username: "ana_de_armas", text: "You're glowing 😍" },
          { username: "nature_explorer", text: "That sunset is amazing!" }
        ]
      },
      {
        id: "post4",
        user: {
          username: "ana_de_armas",
          profilePic: "https://randomuser.me/api/portraits/women/45.jpg"
        },
        imageUrl: "https://picsum.photos/id/1035/600/600",
        caption: "Coffee and scripts kind of day ☕🎬 #actorlife",
        likes: 305,
        isLiked: true,
        timestamp: "2025-07-13T09:50:00.000Z",
        comments: [
          { username: "samantha", text: "Can't wait to see your next movie!" },
          { username: "elonmusk", text: "Scripts and rockets, both require precision 😉" }
        ]
      }
    ],
    sugg: []
  });

  return (
    <>
      <div className="stories"><Stories/></div>
      <div className="Posts">
        {data.pos.map((pos) => (
          <div className="post" key={pos.id}>
            <div className="profileside">
              <img className="profilepic" src={pos.user.profilePic} alt="" />
              <h3 className="username">{pos.user.username}</h3>
            </div>
            <img className="postpic" src={pos.imageUrl} alt="" />
            <div>
              <i className="bi bi-heart"></i>
              <i className="bi bi-chat-text"></i>
              <i className="bi bi-send"></i>
            </div>
            <b>{pos.likes} Likes</b><br />
            <b>{pos.caption}</b>
          </div>
        ))}
      </div>
    </>
  );
}

export default Feed;
