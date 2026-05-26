const API_BASE = '/api';

export async function fetchCategories() {
  const res = await fetch(`${API_BASE}/categories`);
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
}

export async function fetchRestaurants(params = {}) {
  const queryParts = [];
  if (params.category) queryParts.push(`category=${encodeURIComponent(params.category)}`);
  if (params.search) queryParts.push(`search=${encodeURIComponent(params.search)}`);
  if (params.sort) queryParts.push(`sort=${encodeURIComponent(params.sort)}`);
  
  const query = queryParts.length > 0 ? `?${queryParts.join('&')}` : '';
  const res = await fetch(`${API_BASE}/restaurants${query}`);
  if (!res.ok) throw new Error('Failed to fetch restaurants');
  return res.json();
}

export async function fetchRestaurantDetail(id) {
  const res = await fetch(`${API_BASE}/restaurants/${id}`);
  if (!res.ok) throw new Error('Failed to fetch restaurant');
  return res.json();
}

export async function fetchQuiz() {
  const res = await fetch(`${API_BASE}/quiz`);
  if (!res.ok) throw new Error('Failed to fetch quiz');
  return res.json();
}

export async function submitQuiz(answers) {
  const res = await fetch(`${API_BASE}/quiz/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ answers })
  });
  if (!res.ok) throw new Error('Failed to submit quiz');
  return res.json();
}
