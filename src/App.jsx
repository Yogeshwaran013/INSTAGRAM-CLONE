import './App.css';
import Sidebar from './Sidebar.jsx';
import Feed from './Feed.jsx';
import Suggestion from './Suggestion.jsx';
import Story from './Story.jsx';
import Followers from './Followers.jsx';
import Profile from './Profile.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

function Home() {
  return (
    <div className="frontbars">
      <div className="side">
        <Sidebar />
      </div>
      <div className="main">
        <Feed />
      </div>
      <div className="right">
        <Suggestion />
      </div>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/Story/:id/:tot',
    element: <Story />
  },
  {
    path:'/Profile',
    element: <Profile/>
  },
  {
    path:'/Followers',
    element:<Followers/>
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
