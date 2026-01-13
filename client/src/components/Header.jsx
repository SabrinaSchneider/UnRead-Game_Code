import MouseIcon from "@mui/icons-material/Mouse";
import "../styles/Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo-title">
          <div className="logo">
            <MouseIcon></MouseIcon>
          </div>
          <h1 className="title"> Gamification Lab</h1>
        </div>
      </div>
    </header>
  );
}

export default Header;
