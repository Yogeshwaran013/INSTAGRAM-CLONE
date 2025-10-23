import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import './Story.css';

function Story() {
  const { id, tot } = useParams();
  const navigate = useNavigate();
  const storyId = Number(id);
  const total = Number(tot);

  const [view, setView] = useState(null);

  // Redirect if id is invalid
  useEffect(() => {
    if (isNaN(storyId) || storyId < 1 || storyId > total) {
      navigate('/');
    }
  }, [storyId, total, navigate]);

  // Fetch story data
  useEffect(() => {
    fetch(`http://localhost:3000/stories/${storyId}`)
      .then(res => res.json())
      .then(data => setView(data))
      .catch(err => {
        console.error("Fetch error:", err);
        setView(null);
      });
  }, [storyId]);

  // Auto navigation after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (storyId < total) {
        navigate(`/Story/${storyId + 1}/${total}`);
      } else {
        navigate('/');
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [storyId, total, navigate]);

  if (!view) return <p>Loading story...</p>;

  return (
    <div className="story-view">
      <h3>{view.user.username}</h3>
      <div className="story-progress">
        <div key={id} className="story-progress-bar"></div>
      </div>


      <div
        className="story-background"
        style={{ backgroundImage: `url(${view.imageUrl})` }}
      ></div>

      {storyId > 1 && (
        <Link to={`/Story/${storyId - 1}/${total}`}>
          <i className="bi bi-arrow-left"></i>
        </Link>
      )}

      <img src={view.imageUrl} alt="profile" />

      {storyId < total && (
        <Link to={`/Story/${storyId + 1}/${total}`}>
          <i className="bi bi-arrow-right"></i>
        </Link>
      )}
    </div>
  );
}

export default Story;
