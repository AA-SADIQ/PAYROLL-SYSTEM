import { login } from "./login.js";

const form = document.getElementById("signupForm");
const formError = document.getElementById("error");

const handleSubmit = (event) => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const department = document.getElementById("department").value;

  event.preventDefault();
  if (!email || !password || !department) {
    formError.innerText = "Please fill in all fields!";
    formError.classList.add("text-red-500");
    return;
  }

  //Javascript template literals example
  //console.log(email: ${email}, password: ${password});

  formError.textContent = "Signup successful";
  formError.classList.remove("hidden", "text-red-500");
  formError.classList.add("text-green-500");
  login();
};
form.addEventListener("submit", handleSubmit);
