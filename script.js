const form = document.querySelector(".search");
const input = document.getElementById("username");

const loading = document.querySelector(".loading");
const error = document.querySelector(".error");
const profile = document.querySelector(".profile");

const avatar = document.getElementById("avatar");
const nameEl = document.getElementById("name");
const bio = document.getElementById("bio");
const repos = document.getElementById("repos");
const followers = document.getElementById("followers");
const following = document.getElementById("following");
const profileLink = document.getElementById("profileLink");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = input.value.trim();
  if (!username) return;

  loading.classList.remove("hidden");
  error.classList.add("hidden");
  profile.classList.add("hidden");

  try {
    const res = await fetch(`https://api.github.com/users/${username}`);

    if (!res.ok) {
      throw new Error("User not found");
    }

    const data = await res.json();

    avatar.src = data.avatar_url;
    nameEl.textContent = data.name || data.login;
    bio.textContent = data.bio || "No bio available";
    repos.textContent = data.public_repos;
    followers.textContent = data.followers;
    following.textContent = data.following;
    profileLink.href = data.html_url;

    profile.classList.remove("hidden");
  } catch (err) {
    error.textContent = err.message;
    error.classList.remove("hidden");
  } finally {
    loading.classList.add("hidden");
  }
});


const themeBtn = document.querySelector(".theme-toggle");
const themeIcon = themeBtn.querySelector("img");
const body = document.body;

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  body.classList.add("light");
  themeIcon.src = "image/sun (1).png";
}

// Toggle theme
themeBtn.addEventListener("click", () => {
  body.classList.toggle("light");

  if (body.classList.contains("light")) {
    themeIcon.src = "image/sun (1).png";
    localStorage.setItem("theme", "light");
  } else {
    themeIcon.src = "image/moon (1).png";
    localStorage.setItem("theme", "dark");
  }
});

