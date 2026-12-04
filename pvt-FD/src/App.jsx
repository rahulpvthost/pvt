import { useEffect, useState } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import { api } from "./api";
import "./App.css";

function App() {
  const [page, setPage] = useState(() =>
    localStorage.getItem("token") ? "loading" : "login"
  );
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      return;
    }

    api("/users/me")
      .then((data) => {
        setUser(data.data.user.name);
        setPage("home");
      })
      .catch(() => {
        localStorage.removeItem("token");
        setPage("login");
      });
  }, []);

  function handleLogin(name) {
    setUser(name);
    setPage("home");
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setUser(null);
    setPage("login");
  }

  if (page === "loading") {
    return <div className="auth-page"><div className="loading-mark">SolveUp</div></div>;
  }

  if (page === "login") {
    return (
      <Login
        onLogin={handleLogin}
        goToSignup={() => setPage("signup")}
      />
    );
  }

  if (page === "signup") {
    return (
      <Signup
        onSignup={handleLogin}
        goToLogin={() => setPage("login")}
      />
    );
  }

  return <Home user={user} onLogout={handleLogout} />;
}

export default App;