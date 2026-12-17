import {Navigate} from 'react-router';

function RequireAuth ({children})
{
  const savedUser = localStorage.getItem('flowboard-user');

  if (!savedUser)
  {
    return <Navigate to="/Auth" replace />;
  }

  return children;
}

export default RequireAuth;