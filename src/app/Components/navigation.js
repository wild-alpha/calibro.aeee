// Each entry preserves the highlighted menu item and the language switch target.
const routes = {
  "/about": {
    active: "/about",
    alternate: "/ar/about",
  },
  "/ar/about": {
    active: "/ar/about",
    alternate: "/about",
  },
  "/ar/bespoke-furniture": {
    active: "/ar/bespoke-furniture",
    alternate: "/bespoke-furniture",
  },
  "/ar/contact": {
    active: "",
    alternate: "/contact",
  },
  "/ar/ffe": {
    active: "/ar/ffe",
    alternate: "/ffe",
  },
  "/ar/joinery": {
    active: "/ar/joinery",
    alternate: "/joinery",
  },
  "/ar": {
    active: "",
    alternate: "/",
  },
  "/ar/process": {
    active: "/ar/process",
    alternate: "/process",
  },
  "/ar/projects/il-primo-penthouse": {
    active: "/ar/projects",
    alternate: "/projects/il-primo-penthouse",
  },
  "/ar/projects": {
    active: "/ar/projects",
    alternate: "/projects",
  },
  "/bespoke-furniture": {
    active: "/bespoke-furniture",
    alternate: "/ar/bespoke-furniture",
  },
  "/contact": {
    active: "",
    alternate: "/ar/contact",
  },
  "/ffe": {
    active: "/ffe",
    alternate: "/ar/ffe",
  },
  "/joinery": {
    active: "/joinery",
    alternate: "/ar/joinery",
  },
  "/process": {
    active: "/process",
    alternate: "/ar/process",
  },
  "/projects/beauport-tower": {
    active: "/projects",
    alternate: "/ar/projects",
  },
  "/projects/dubai-hills-fairways": {
    active: "/projects",
    alternate: "/ar/projects",
  },
  "/projects/grand-bleu-tower-1": {
    active: "/projects",
    alternate: "/ar/projects",
  },
  "/projects/il-primo-penthouse": {
    active: "/projects",
    alternate: "/ar/projects/il-primo-penthouse",
  },
  "/projects": {
    active: "/projects",
    alternate: "/ar/projects",
  },
  "/projects/private-office-vision-tower": {
    active: "/projects",
    alternate: "/ar/projects",
  },
  "/projects/so-uptown-tower": {
    active: "/projects",
    alternate: "/ar/projects",
  },
  "/projects/sobha-s-tower": {
    active: "/projects",
    alternate: "/ar/projects",
  },
  "/projects/study-house": {
    active: "/projects",
    alternate: "/ar/projects",
  },
};
export function navigationFor(path) {
  const route = Object.hasOwn(routes, path)
    ? routes[path]
    : { active: "", alternate: "/ar" };
  return {
    ...route,
    arabic: path === "/ar" || path.startsWith("/ar/"),
    home: path === "/" || path === "/ar",
  };
}
