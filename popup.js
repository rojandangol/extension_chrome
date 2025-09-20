function copyText(text) {
  navigator.clipboard.writeText(text).then(() => {
    alert("Copied: " + text);
  }).catch(err => {
    console.error("Failed to copy: ", err);
  });
}

// function copyText(text) {
//   navigator.clipboard.writeText(text).then(() => {
//     const status = document.createElement("div");
//     status.textContent = "✅ Copied!";
//     status.style.color = "green";
//     document.body.appendChild(status);

//     setTimeout(() => status.remove(), 1000); // disappear after 1 sec
//   });
// }

document.getElementById("linkedinBtn").addEventListener("click", () => {
  copyText("https://www.linkedin.com/in/rojandangol712/");
});

document.getElementById("githubBtn").addEventListener("click", () => {
  copyText("https://github.com/rojandangol");
});

document.getElementById("emailBtn").addEventListener("click", () => {
  copyText("rojandangol712@gmail.com");
});
