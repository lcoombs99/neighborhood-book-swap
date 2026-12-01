import { API_URL } from '../App.jsx';

export async function userProfileLoader() {
  // TODO: authenticate user
  // TODO: replace hard coded 'user001' with actual userId
  const response = await fetch(
    `${API_URL}/users/user001.json`
  );

  if (response.status === 401) {
    throw new Response(
      JSON.stringify({
        title: 'Unauthorized',
        message: 'Something went wrong while retrieving this user.'
      }),
      { status: 500 }
    );
  }
  if (!response.ok) {
    throw new Response(
      JSON.stringify({
        title: 'Load Error',
        message: 'Something went wrong while retrieving this user.'
      }),
      { status: 500 }
    );
  }

  const data = await response.json();

  if (!data) {
    throw new Response(
      JSON.stringify({
        title: 'User not found',
        message: 'This user may not exist.'
      }),
      { status: 404 }
    );
  }

  return data;
}