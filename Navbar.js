import { Link } from "react-router-dom";

function Navbar() {

  return (
    <nav
  style={{
    background: "#1f2937",
    padding: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  }}
>

      <h2
        style={{
          color: "white"
        }}
      >
        🤖 AIverse
      </h2>

      <div>

        <Link
          to="/"
          style={{
            color: "white",
            marginRight: "15px"
          }}
        >
          Home
        </Link>

        <Link
          to="/dashboard"
          style={{
            color: "white",
            marginRight: "15px"
          }}
        >
          Dashboard
        </Link>

        <Link
          to="/quiz"
          style={{
            color: "white",
            marginRight: "15px"
          }}
        >
          Quiz
        </Link>

        <Link
          to="/aitutor"
          style={{
            color: "white",
            marginRight: "15px"
          }}
        >
          AI Tutor
        </Link>

        <Link
          to="/mllab"
          style={{
            color: "white"
          }}
        >
          ML Lab
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;