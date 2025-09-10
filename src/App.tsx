import { useEffect, useState } from "react";
import "./App.css";
import Button from "./components/Button";
import "bootstrap/dist/css/bootstrap.min.css";
import NavBar from "./components/NavBar";

interface Post {
  id: number;
  name: string;
  email: string;
  body: string;
}

function App() {
  const [isPressed, setPressed] = useState(false);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState<any>();
  const [posts, setPosts] = useState<Post[]>([]);
  const [showList, setShowList] = useState(false);
  const [showItems, setShowItems] = useState(false);

  const handleClick = () => {
    if (!isPressed) {
      setPressed(true);
      setShowList(true);
      // Delay showing items to allow container animation to start first
      setTimeout(() => setShowItems(true), 50);
    } else {
      setShowItems(false);
      // Wait for animation to complete before hiding the container
      setTimeout(() => {
        setPressed(false);
        setShowList(false);
      }, 400);
    }
    console.log("pressed!");
  };

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);

      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts/1/comments"
        );
        const posts = (await response.json()) as Post[];
        setPosts(posts);
      } catch (e: any) {
        setError(e);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (error) {
    return <div>Something is wrong, please try again!</div>;
  }

  return (
    <>
      <NavBar></NavBar>
      <div className="container-fluid mt-3">
        <Button onClick={handleClick}>
          <h4>View Report</h4>
        </Button>

        {showList && (
          <div className={`mt-3 fade-in ${isPressed ? "visible" : ""}`}>
            <ul className="list-group">
              <li
                className={`list-group-item ${
                  showItems ? "visible" : ""
                } bg-danger bg-gradient text-white`}
              >
                <div className="d-flex justify-content-between align-items-start">
                  <div className="me-3 flex-grow-1">
                    <h1 className="mb-0">Errors</h1>
                  </div>
                </div>
              </li>
              {posts.map((post) => {
                return (
                  <li
                    key={post.id}
                    className={`list-group-item ${showItems ? "visible" : ""}`}
                  >
                    <div className="d-flex justify-content-between align-items-start">
                      <div className="me-3 flex-grow-1">
                        <div className="fw-bold text-start">{post.name}</div>
                        <div className="text-start">{post.email}</div>
                        <div className="text-start small mt-1 text-muted">
                          {post.body}
                        </div>
                      </div>

                      <div
                        className="d-flex align-items-center justify-content-center flex-shrink-0 ms-2"
                        style={{
                          width: "30px",
                          height: "30px",
                          borderRadius: "50%",
                          background:
                            "linear-gradient(45deg, #dc3545, #c82333)",
                          color: "white",
                          fontWeight: "bold",
                          fontSize: "16px",
                        }}
                      >
                        {post.id}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
