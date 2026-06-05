import { useEffect, useRef } from "react";
import Navbar from "./component/Navbar";
import ProfileCard from "./component/ProfileCard";
import PostCard from "./component/PostCard";
import Footer from "./component/Footer";
import { UserContext, userData } from "./context/UserContext";
import "./component/Feed.css";

function App() {
  const latestPost = useRef(null);

  useEffect(() => {
    if (latestPost.current) {
      latestPost.current.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <UserContext.Provider value={userData}>
      <Navbar />

      <div className="container">
        <ProfileCard />

        <div className="feed">
          <PostCard
            image="https://picsum.photos/600/400?1"
            caption="Ngoding React hari ini 🔥"
          />

          <PostCard
            image="https://picsum.photos/600/400?2"
            caption="Belajar useContext 😎"
          />

          <div ref={latestPost}>
            <PostCard
              image="https://picsum.photos/600/400?3"
              caption="Postingan terbaru 🚀"
            />
          </div>
        </div>
      </div>

      <Footer />
    </UserContext.Provider>
  );
}

export default App;
