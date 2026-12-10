
/* =========================================
   SIMULATEUR IA DE FORMATION
   APPLICATION JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. ELEMENTS HTML
  // =====================================

  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  const showLogin = document.getElementById("showLogin");
  const showSignup = document.getElementById("showSignup");

  const signupForm = document.getElementById("signupForm");
  const loginForm = document.getElementById("loginForm");

  const welcomeSignup = document.getElementById("welcomeSignup");
  const welcomeLogin = document.getElementById("welcomeLogin");

  const signupMessage = document.getElementById("signupMessage");
  const loginMessage = document.getElementById("loginMessage");

  // =====================================
  // 2. GESTION DU THEME
  // =====================================

  function applyTheme(theme) {

    document.body.setAttribute("data-theme", theme);

    if (theme === "dark") {
      themeIcon.textContent = "☀";
      themeToggle.setAttribute(
        "aria-label",
        "Activer le mode clair"
      );
    } else {
      themeIcon.textContent = "☾";
      themeToggle.setAttribute(
        "aria-label",
        "Activer le mode sombre"
      );
    }

    localStorage.setItem("simu-theme", theme);
  }

  // Restaurer le thème choisi
  const savedTheme = localStorage.getItem("simu-theme");

  applyTheme(savedTheme === "dark" ? "dark" : "light");

  // Changer de thème
  themeToggle.addEventListener("click", () => {

    const currentTheme =
      document.body.getAttribute("data-theme");

    const newTheme =
      currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

  });

  // =====================================
  // 3. AFFICHER LE FORMULAIRE CONNEXION
  // =====================================

  function openLogin() {

    signupForm.hidden = true;
    loginForm.hidden = false;

    welcomeSignup.hidden = true;
    welcomeLogin.hidden = false;

    signupMessage.textContent = "";
    loginMessage.textContent = "";

  }

  // =====================================
  // 4. AFFICHER LE FORMULAIRE INSCRIPTION
  // =====================================

  function openSignup() {

    loginForm.hidden = true;
    signupForm.hidden = false;

    welcomeLogin.hidden = true;
    welcomeSignup.hidden = false;

    signupMessage.textContent = "";
    loginMessage.textContent = "";

  }

  showLogin.addEventListener("click", openLogin);
  showSignup.addEventListener("click", openSignup);

  // =====================================
  // 5. VERIFICATION INSCRIPTION
  // =====================================

  signupForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name =
      document.getElementById("signupName").value.trim();

    const email =
      document.getElementById("signupEmail").value.trim();

    const password =
      document.getElementById("signupPassword").value;

    const confirmPassword =
      document.getElementById("confirmPassword").value;

    signupMessage.style.color = "#d94c59";

    if (!name || !email || !password || !confirmPassword) {

      signupMessage.textContent =
        "Veuillez remplir tous les champs.";

      return;
    }

    if (password.length < 8) {

      signupMessage.textContent =
        "Le mot de passe doit contenir au moins 8 caractères.";

      return;
    }

    if (password !== confirmPassword) {

      signupMessage.textContent =
        "Les deux mots de passe ne correspondent pas.";

      return;
    }

    signupMessage.style.color = "#279b89";

    signupMessage.textContent =
      "Formulaire valide ! La connexion sécurisée à Supabase sera activée lors de la prochaine étape.";

  });

  // =====================================
  // 6. PREPARATION CONNEXION
  // =====================================

  loginForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const email =
      document.getElementById("loginEmail").value.trim();

    const password =
      document.getElementById("loginPassword").value;

    loginMessage.style.color = "#d94c59";

    if (!email || !password) {

      loginMessage.textContent =
        "Veuillez renseigner votre adresse e-mail et votre mot de passe.";

      return;
    }

    loginMessage.style.color = "#279b89";

    loginMessage.textContent =
      "Formulaire valide ! La connexion Supabase sera activée lors de la prochaine étape.";

  });

  // =====================================
  // 7. INITIALISATION
  // =====================================

  console.log(
    "SIMULATEUR IA DE FORMATION : application initialisée."
  );

});
