let btn = document.getElementById("btn");
let clock = document.getElementById("clock");
let res = document.getElementById("res");
let userId = document.getElementById("userId");
const themeToggle = document.getElementById("themeToggle");

const now = dayjs();
clock.innerHTML = `${now.format("DD/MM/YYYY")}`;

btn.addEventListener("click", async (e) => {
  e.preventDefault();
  let url = `https://api.github.com/users/${userId.value}`;
  let jData = await fetch(url);
  let userdata = await jData.json();

  let result = document.createElement("div");
  result.innerHTML = `
      <div class="profile-card">
       <img src="${userdata.avatar_url}" alt="Avatar" class="profile-avatar" />
        <div class="profile-title"><strong>GitHub Profile</strong></div>
        <div class="profile-info">Name: ${userdata.name}</div>
        <div class="profile-info">ID: ${userdata.id}</div>
        <div class="profile-info">Username: ${userdata.login}</div>
        <div class="profile-info">
          <a href="${userdata.html_url}" target="_blank">View Profile</a>
        </div>
      </div>
    `;

  res.innerHTML = "";
  res.append(result);
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");

  if (document.body.classList.contains("light-theme")) {
    themeToggle.textContent = "Dark";
  } else {
    themeToggle.textContent = "Light";
  }
});
