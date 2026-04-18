const API_BASE_URL = "https://jsonplaceholder.typicode.com/posts";

async function parseResponse(response) {
  if (!response.ok) {
    const error = new Error("API request failed");
    error.status = response.status;
    throw error;
  }

  return response.json();
}

export async function getAllPosts() {
  const response = await fetch(API_BASE_URL);
  return parseResponse(response);
}

export async function getPostById(id) {
  const response = await fetch(`${API_BASE_URL}/${id}`);
  return parseResponse(response);
}

export async function addPost(post) {
  const response = await fetch(API_BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  });

  return parseResponse(response);
}

export async function updatePost(id, post) {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(post),
  });

  return parseResponse(response);
}

export async function deletePost(id) {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const error = new Error("API request failed");
    error.status = response.status;
    throw error;
  }

  return true;
}
