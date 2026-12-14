// Set Up the Profile Card:
const profileCard = document.querySelector("#profileCard");
const profileImage = document.querySelector("#profileImage");
const profileName = document.querySelector("#profileName");
const profileRole = document.querySelector("#profileRole");
const profileBio = document.querySelector("#profileBio");
const updateNameBtn = document.querySelector("#updateNameBtn");
const updateRoleBtn = document.querySelector("#updateRoleBtn");
const toggleStatusBtn = document.querySelector("#toggleStatusBtn");
const changeImageBtn = document.querySelector("#changeImageBtn");

// Task 1: Update Name and Role:
updateNameBtn.addEventListener("click", () => {
  let newName = prompt("Please update your name: ", "John Doe");
  profileName.textContent = newName;
});
updateRoleBtn.addEventListener("click", () => {
  let newRole = prompt("Please update your name: ", "New Role");
  profileRole.textContent = newRole;
});

// Task 2: Toggle Active Status:
toggleStatusBtn.addEventListener("click", () => {
  profileCard.classList.toggle("active-status");
});

// Task 3: Change Profile Image (Bonus - if time permits):
changeImageBtn.addEventListener("click", () => {
  let newPic = prompt(
    "Add the URL for a new picture: ",
    "https://placehold.co/100x100",
  );
  profileImage.src = newPic;
});
