async function postData(url, data, token) {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });
  return response.json();
}

async function fetchAndPostData(fileUrl, postUrl, token) {
  try {
    const response = await fetch(fileUrl);
    if (!response.ok) {
      throw new Error(`Error fetching data: ${response.statusText}`);
    }
    const data = await response.json();
    const postResponse = await postData(postUrl, data, token);
    console.log('Data posted successfully:', postResponse);
  } catch (error) {
    console.error('Error:', error);
  }
}

const fileUrl = '../data/gangnam/gangnam.json'; 
const postUrl = 'https://blueline.whatisgrok.com/api/v1'; 
const token = 'your-authentication-token'; 

fetchAndPostData(fileUrl, postUrl, token);
