import './Header.css';
import {useState, useEffect} from 'react';
import {NavLink} from 'react-router';
import bellIcon from "../assets/bell-icon.svg";
import {API_URL} from '../api';

function Header ()
{
  const [initials, setInitials] = useState('?');

  useEffect(() =>
  {
    async function loadInitials ()
    {
      try
      {
        const response = await fetch(`${API_URL}/get_profile.php`, {credentials: 'include'});
        if (!response.ok) {return;}
        const data = await response.json();
        const name = (data.full_name || '').trim();

        if (name)
        {
          setInitials(name.split(' ').filter(Boolean).map((word) => word[0]).join('').slice(0, 2).toUpperCase());
        }
        else if (data.email)
        {
          setInitials(data.email[0].toUpperCase());
        }
      }
      catch (error) {console.error('Could not load header profile:', error);}
    }
    loadInitials();
  }, []);

  return (
          <header className="header-div">

            <div className="header-profile-notification-div">
              <NavLink className="header-icon-buttons" to="Notifications" >
                <img className="header-icon-img" src={bellIcon} alt="Notifications" />
              </NavLink>

              <NavLink className="header-avatar" to="Profile" >
                {initials}
              </NavLink>
            </div>

          </header>
         );
}

export default Header;