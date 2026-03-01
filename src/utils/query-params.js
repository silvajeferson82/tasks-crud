export function parseQueryParams(url) {
  const urlObj = new URL(url, 'http://localhost');
  const params = {};
  
  for (const [key, value] of urlObj.searchParams) {
    params[key] = value;
  }
  
  return params;
}
