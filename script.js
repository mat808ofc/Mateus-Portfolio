const gridBg = document.querySelector(".grid-bg");

if (gridBg) {
  window.addEventListener("pointermove", (e) => {
    gridBg.style.setProperty("--x", `${e.clientX}px`);
    gridBg.style.setProperty("--y", `${e.clientY}px`);
  });
}

// window.addEventListener("DOMContentLoaded", () => {
//   alert("Warning: LOTS OF TEXT!!!");
// });

const warningModal = document.getElementById("warningModal");
const closeWarning = document.getElementById("closeWarning");

if (warningModal) {
  window.addEventListener("DOMContentLoaded", () => {
    warningModal.classList.add("is-open");
  });
}

if (closeWarning && warningModal) {
  closeWarning.addEventListener("click", () => {
    warningModal.classList.remove("is-open");
  });
}









const warningModalsecret = document.getElementById("warningModalsecret");
const closeWarningsecret = document.getElementById("closeWarningsecret");

if (warningModalsecret) {
  window.addEventListener("DOMContentLoaded", () => {
    warningModalsecret.classList.add("is-open");
  });
}







const codeForm = document.getElementById("codeForm");
const codeInput = document.getElementById("codeInput");
const codeStatus = document.getElementById("codeStatus");
const secretContent = document.getElementById("secretContent");

const SECRET_CODE = "open";

if (codeForm && codeInput && secretContent) {
  codeForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const value = codeInput.value.trim().toLowerCase();

    if (value === SECRET_CODE) {
      warningModalsecret.classList.remove("is-open");
      secretContent.hidden = false;
      if (codeStatus) {
        codeStatus.textContent = "Unlocked!";
      }
      codeInput.value = "";
    } else {
      if (codeStatus) {
        codeStatus.textContent = "Wrong code. Try again.";
      }
      codeInput.value = "";
      codeInput.focus();
    }
  });
}


