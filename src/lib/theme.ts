/** Theme choice. index.html applies the stored value before first paint; this only flips it. */
export const toggleTheme = () => {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Private mode without storage: the choice lasts until the page is reloaded.
  }
};
