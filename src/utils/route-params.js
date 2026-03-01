export function extractRouteParams(path, routePattern) {
  const routeRegex = new RegExp(
    routePattern.replace(/:([^\/]+)/g, '(?<$1>[^\/]+)')
  );
  
  const match = path.match(routeRegex);
  
  if (!match) {
    return null;
  }
  
  return match.groups || {};
}
