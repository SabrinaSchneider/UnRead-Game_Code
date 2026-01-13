import PropTypes from "prop-types";
import "../styles/Contacts.css";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";

function Contacts({ contacts }) {
  return (
    <div className="contacts-container">
      {/* Header */}
      <div className="contacts-header">
        Contacts
        <span className="add-contact-icon">
          <PersonAddIcon />
        </span>
      </div>

      {/* Suchleiste */}
      <div className="search-bar">
        <SearchIcon className="search-icon" />
        <input
          className="search-input"
          type="text"
          placeholder="Search Contacts"
          disabled
        />
      </div>

      {/* Kontaktliste */}
      <ul className="contact-list">
        {contacts.length > 0 ? (
          contacts.map((contact, index) => (
            <li key={index} className="contact-item">
              {/* Links: Icon und Name */}
              <div className="contact-left">
                <div className="contact-icon">
                  <img src={contact.img} className="" />
                </div>
                <p className="contact-name">{contact.name}</p>
              </div>

              {/* Rechts: Info-Icon */}
              <div className="contact-info">
                <InfoOutlinedIcon />
              </div>
            </li>
          ))
        ) : (
          <p className="no-contacts">No contacts available</p>
        )}
      </ul>
    </div>
  );
}

Contacts.propTypes = {
  contacts: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      img: PropTypes.string, // Kontakt-Icon
    })
  ),
};

export default Contacts;
