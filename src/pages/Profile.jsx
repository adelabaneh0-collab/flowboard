import {useState, useEffect} from 'react';
import './Profile.css';
import {API_URL} from '../api';

function Profile ()
{
    const [profile, setProfile] = useState({fullName: '',username: '',email: '',bio: ''});
    const [editedProfile, setEditedProfile] = useState({fullName: '',username: '',email: '',bio: ''});
    const [isEditing, setIsEditing] = useState(false);
    const [saveMessage, setSaveMessage] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() =>
    {
      async function loadProfile ()
      {
        try
        {
          const response = await fetch(`${API_URL}/get_profile.php`, {credentials: 'include'});
          if (!response.ok) {setIsLoading(false);return;}
          const data = await response.json();
          const loadedProfile = {fullName: data.full_name || '',username: data.username || '',email: data.email || '',bio: data.bio || ''};
          setProfile(loadedProfile);
          setEditedProfile(loadedProfile);
        }
        catch (error) {console.error('Could not load profile:', error);}
        setIsLoading(false);
      }
      loadProfile();
    }, []);

    function handleChange (event)
    {
      const {name, value} = event.target;
      setEditedProfile((currentProfile) =>{return {...currentProfile, [name]: value};});
    }

    async function handleSave (event)
    {
      event.preventDefault();

      try
      {
        const response = await fetch(`${API_URL}/update_profile.php`,
        {
          method: 'POST',
          credentials: 'include',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(editedProfile)
        });
        const data = await response.json();

        if (!response.ok)
        {
          setSaveMessage(data.error || 'Could not save your profile.');
          return;
        }

        setProfile(editedProfile);
        localStorage.setItem('flowboard-user', JSON.stringify({id: data.user.id, email: data.user.email}));
        setIsEditing(false);
        setSaveMessage('Profile updated successfully.');
        setTimeout(() =>{setSaveMessage('');}, 3000);
      }
      catch (error)
      {
        console.error('Could not save profile:', error);
        setSaveMessage('Could not reach the server.');
      }
    }

    function handleCancel ()
    {
      setEditedProfile(profile);
      setIsEditing(false);
      setSaveMessage('');
    }

    const displayName = profile.fullName || 'Your Name';
    const displayUsername = profile.username || 'username';
    const initials = displayName.split(' ').filter(Boolean).map((word) => word[0]).join('').slice(0, 2).toUpperCase();

    // PART 2 STARTS BELOW THIS LINE
        if (isLoading)
    {
        return (
            <div className="profile-page">
                <p>Loading your profile...</p>
            </div>
        );
    }

    return (
        <div className="profile-page">

            <div className="profile-header">
                <h1>My Profile</h1>
                <p>Manage your personal information and account details.</p>
            </div>

            <section className="profile-card">

                <div className="profile-overview">

                    <div className="profile-avatar">
                        {initials || '?'}
                    </div>

                    <div className="profile-overview-info">
                        <h2>{displayName}</h2>
                        <p>@{displayUsername}</p>
                        <span>{profile.email}</span>
                    </div>

                    <button
                        className="profile-edit-button"
                        onClick={() =>
                        {
                            setEditedProfile(profile);
                            setIsEditing(true);
                        }}
                        disabled={isEditing}
                    >
                        Edit Profile
                    </button>

                </div>

                <div className="profile-divider"></div>

                <form onSubmit={handleSave}>

                    <div className="profile-section-header">
                        <h2>Personal Information</h2>
                        <p>Update your personal details.</p>
                    </div>

                    <div className="profile-form-grid">

                        <div className="profile-form-group">
                            <label htmlFor="fullName">Full Name</label>
                            <input
                                id="fullName"
                                name="fullName"
                                type="text"
                                value={editedProfile.fullName}
                                onChange={handleChange}
                                disabled={!isEditing}
                                required
                            />
                        </div>

                        <div className="profile-form-group">
                            <label htmlFor="username">Username</label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                value={editedProfile.username}
                                onChange={handleChange}
                                disabled={!isEditing}
                                required
                            />
                        </div>

                        <div className="profile-form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={editedProfile.email}
                                onChange={handleChange}
                                disabled={!isEditing}
                                required
                            />
                        </div>

                        <div className="profile-form-group profile-bio-group">
                            <label htmlFor="bio">About Me</label>
                            <textarea
                                id="bio"
                                name="bio"
                                value={editedProfile.bio}
                                onChange={handleChange}
                                disabled={!isEditing}
                                placeholder="Tell us a little about yourself..."
                                rows="4"
                            />
                        </div>

                    </div>

                    {isEditing && (
                        <div className="profile-form-actions">
                            <button type="submit">
                                Save Changes
                            </button>

                            <button type="button" onClick={handleCancel}>
                                Cancel
                            </button>
                        </div>
                    )}

                    {saveMessage && (
                        <p className="profile-save-message">
                            {saveMessage}
                        </p>
                    )}

                </form>

            </section>

            <section className="profile-card account-information">

                <div className="profile-section-header">
                    <h2>Account Information</h2>
                    <p>Details about your FlowBoard account.</p>
                </div>

                <div className="account-info-row">
                    <span>Account Type</span>
                    <strong>Standard Account</strong>
                </div>

                <div className="account-info-row">
                    <span>Account Status</span>
                    <strong className="account-status">Active</strong>
                </div>

                <div className="account-info-row">
                    <span>Authentication</span>
                    <strong>Connected</strong>
                </div>

            </section>

        </div>
    );
}

export default Profile;