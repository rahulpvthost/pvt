import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import CreatePost from "../components/CreatePost";
import Post from "../components/Post";
import Rightbar from "../components/Rightbar";
import { api } from '../api';


function Home({ user, onLogout }) {
  const [image, setImage] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [hot, setHot] = useState(false);

  const [posts, setPosts] = useState([]);
  useEffect(() => {
    api('/posts')
      .then((data) => {
        const loaded = data.data.posts.map((p) => ({
          id: p._id,
          author: p.author ? p.author.name : "unknown",
          title: p.title,
          content: p.content,
          image: p.image || "",
          time: new Date(p.createdAt).toLocaleString(),
          upvotes: p.upvotes.length,
          downvotes: p.downvotes.length,
          category: p.category || "Question",
          comments: p.comments ? p.comments.length : 0
        }));
        setPosts(loaded);
      })
      .catch((err) => console.error(err.message));
  }, []);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  async function createPost(category = "Question") {
    if (!content.trim()) {
      return;
    }
    try {
      const postTitle = title.trim() || content.trim().slice(0, 60);
      const formData = new FormData();
      formData.append('title', postTitle);
      formData.append('content', content);
      formData.append('category', category);

      if (image) {
        formData.append("image", image);
      }

      const data = await api('/posts', 'POST', formData);
      const savedPost = data.data.data;

      const newPost = {

        id: savedPost._id,
        author: user,
        title: savedPost.title,
        content: savedPost.content,
        image: savedPost.image || "",
        time: "Just now",
        upvotes: savedPost.upvotes.length,
        downvotes: savedPost.downvotes.length,
        category: savedPost.category || category,
        comments: 0
      };

      setPosts((prev) => [newPost, ...prev]);

      setTitle("");
      setContent("");
      setImage(null);
    } catch (err) {
      console.error(err.message);
    }
  }

  async function upvote(id) {
    let doc;
    try {
      const data = await api(`/posts/${id}/upvote`, 'PATCH');
      doc = data.data.doc;
    } catch (err) {
      console.error(err.message);
      return;
    }
    const updatedPosts = posts.map((post) => {

      if (post.id === id) {
        return {
          ...post,
          upvotes: doc.upvotes.length,
          downvotes: doc.downvotes.length
        };
      }

      return post;
    });

    setPosts(updatedPosts);
  }

  async function downvote(id) {
    let doc;
    try {
      const data = await api(`/posts/${id}/downvote`, 'PATCH');
      doc = data.data.doc;
    } catch (err) {
      console.error(err.message);
      return;
    }

    const updatedPosts = posts.map((post) => {

      if (post.id === id) {
        return {
          ...post,
          upvotes: doc.upvotes.length,
          downvotes: doc.downvotes.length
        };
      }

      return post;
    });

    setPosts(updatedPosts);
  }

  return (
    <div>

      <Navbar
        user={user}
        onLogout={onLogout}
        search={search}
        setSearch={setSearch}
      />

      <div className="layout">

        <Sidebar user={user} />

        <main className="feed">
          <CreatePost
            title={title}
            content={content}
            setTitle={setTitle}
            setContent={setContent}
            setImage={setImage}
            onCreate={createPost}
          />

          <div className="feed-toolbar">
            <div>
              {["All", "Questions", "Discussions"].map((item) => (
                <button
                  key={item}
                  className={`feed-filter ${filter === item ? "active" : ""}`}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
              <button className={`hot-filter ${hot ? "active" : ""}`} onClick={() => setHot((value) => !value)}>
                <span>♨</span> Hot <b>⌄</b>
              </button>
            </div>
            <button className="sliders" aria-label="Filter">☷</button>
          </div>

          {posts
            .filter((post) => {
              const matchesFilter =
                filter === "All" ||
                (filter === "Questions" && post.category === "Question") ||
                (filter === "Discussions" && post.category === "Discussion");
              const term = search.trim().toLowerCase();
              const matchesSearch =
                !term ||
                post.title.toLowerCase().includes(term) ||
                post.content.toLowerCase().includes(term) ||
                post.author.toLowerCase().includes(term);
              return matchesFilter && matchesSearch;
            })
            .slice()
            .sort((a, b) => hot ? (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes) : 0)
            .map((post) => (

            <Post
              key={post.id}
              post={post}
              onUpvote={upvote}
              onDownvote={downvote}
            />

          ))}

        </main>

        <Rightbar posts={posts} />

      </div>


    </div>
  );
}

export default Home;