
/* =========================================
   SIMULATEUR IA DE FORMATION
   APPLICATION JAVASCRIPT
   VERSION CONNECTEE A SUPABASE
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
  // 2. INITIALISATION SUPABASE
  // =====================================

  let supabaseClient = null;

  if (
    window.supabase &&
    window.SUPABASE_URL &&
    window.SUPABASE_PUBLISHABLE_KEY &&
    window.SUPABASE_PUBLISHABLE_KEY !== "COLLE_TA_CLE_PUBLISHABLE_ICI"
  ) {
    supabaseClient = window.supabase.createClient(
      window.SUPABASE_URL,
      window.SUPABASE_PUBLISHABLE_KEY
    );

    console.log("Connexion Supabase initialisée.");
  } else {
    console.error(
      "Configuration Supabase manquante. Vérifiez supabase.js."
    );
  }

  // =====================================
  // 3. GESTION DU THEME
  // =====================================

  function applyTheme(theme) {

    document.body.setAttribute("data-theme", theme);

    if (themeIcon && themeToggle) {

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
    }

    localStorage.setItem("simu-theme", theme);
  }

  const savedTheme = localStorage.getItem("simu-theme");

  applyTheme(savedTheme === "dark" ? "dark" : "light");

  if (themeToggle) {

    themeToggle.addEventListener("click", () => {

      const currentTheme =
        document.body.getAttribute("data-theme");

      const newTheme =
        currentTheme === "dark" ? "light" : "dark";

      applyTheme(newTheme);

    });
  }

  // =====================================
  // 4. AFFICHER LES MESSAGES
  // =====================================

  function showMessage(element, message, success = false) {

    if (!element) return;

    element.style.color = success ? "#279b89" : "#d94c59";
    element.textContent = message;
  }

  // =====================================
  // 5. AFFICHER LE FORMULAIRE CONNEXION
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
  // 6. AFFICHER LE FORMULAIRE INSCRIPTION
  // =====================================

  function openSignup() {

    loginForm.hidden = true;
    signupForm.hidden = false;

    welcomeLogin.hidden = true;
    welcomeSignup.hidden = false;

    signupMessage.textContent = "";
    loginMessage.textContent = "";
  }

  if (showLogin) {
    showLogin.addEventListener("click", openLogin);
  }

  if (showSignup) {
    showSignup.addEventListener("click", openSignup);
  }

  // =====================================
  // 7. INSCRIPTION SUPABASE
  // =====================================

  signupForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (!supabaseClient) {

      showMessage(
        signupMessage,
        "La connexion au serveur n'est pas disponible. Vérifiez la configuration."
      );

      return;
    }

    const name =
      document.getElementById("signupName").value.trim();

    const email =
      document.getElementById("signupEmail").value.trim();

    const password =
      document.getElementById("signupPassword").value;

    const confirmPassword =
      document.getElementById("confirmPassword").value;

    if (!name || !email || !password || !confirmPassword) {

      showMessage(
        signupMessage,
        "Veuillez remplir tous les champs."
      );

      return;
    }

    if (password.length < 8) {

      showMessage(
        signupMessage,
        "Le mot de passe doit contenir au moins 8 caractères."
      );

      return;
    }

    if (password !== confirmPassword) {

      showMessage(
        signupMessage,
        "Les deux mots de passe ne correspondent pas."
      );

      return;
    }

    const submitButton =
      signupForm.querySelector('button[type="submit"]');

    if (submitButton) submitButton.disabled = true;

    showMessage(
      signupMessage,
      "Création de votre compte en cours...",
      true
    );

    try {

      const { data, error } =
        await supabaseClient.auth.signUp({

          email: email,
          password: password,

          options: {
            data: {
              full_name: name
            }
          }

        });

      if (error) throw error;

      if (data.user) {

        showMessage(
          signupMessage,
          "Votre inscription est enregistrée ! Consultez votre boîte e-mail pour confirmer votre adresse. Votre compte devra ensuite être approuvé par l'administrateur.",
          true
        );

        signupForm.reset();

      } else {

        showMessage(
          signupMessage,
          "Inscription reçue. Vérifiez votre boîte e-mail."
        );
      }

    } catch (error) {

      console.error("Erreur inscription :", error);

      showMessage(
        signupMessage,
        "Impossible de créer le compte : " + error.message
      );

    } finally {

      if (submitButton) submitButton.disabled = false;
    }

  });

  // =====================================
  // 8. CONNEXION SUPABASE
  // =====================================

  loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (!supabaseClient) {

      showMessage(
        loginMessage,
        "La connexion au serveur n'est pas disponible. Vérifiez la configuration."
      );

      return;
    }

    const email =
      document.getElementById("loginEmail").value.trim();

    const password =
      document.getElementById("loginPassword").value;

    if (!email || !password) {

      showMessage(
        loginMessage,
        "Veuillez renseigner votre adresse e-mail et votre mot de passe."
      );

      return;
    }

    const submitButton =
      loginForm.querySelector('button[type="submit"]');

    if (submitButton) submitButton.disabled = true;

    showMessage(
      loginMessage,
      "Connexion en cours...",
      true
    );

    try {

      const { data, error } =
        await supabaseClient.auth.signInWithPassword({

          email: email,
          password: password

        });

      if (error) throw error;

      // Vérification du profil et du statut
      const { data: profile, error: profileError } =
        await supabaseClient
          .from("profiles")
          .select("status, role")
          .eq("id", data.user.id)
          .single();

      if (profileError) throw profileError;

      if (profile.status === "pending") {

        await supabaseClient.auth.signOut();

        showMessage(
          loginMessage,
          "Votre adresse e-mail est confirmée, mais votre compte est encore en attente de validation par l'administrateur."
        );

        return;
      }

      if (profile.status === "rejected") {

        await supabaseClient.auth.signOut();

        showMessage(
          loginMessage,
          "Votre demande d'accès a été refusée. Veuillez contacter l'administrateur."
        );

        return;
      }

      if (profile.status !== "approved") {

        await supabaseClient.auth.signOut();

        showMessage(
          loginMessage,
          "Le statut de votre compte ne permet pas encore l'accès."
        );

        return;
      }

      if (profile.role === "admin") {

        showMessage(
          loginMessage,
          "Connexion administrateur réussie ! L'espace administrateur sera disponible dans la prochaine étape.",
          true
        );

      } else {

        showMessage(
          loginMessage,
          "Connexion réussie ! Votre espace de formation sera disponible dans la prochaine étape.",
          true
        );
      }

    } catch (error) {

      console.error("Erreur connexion :", error);

      showMessage(
        loginMessage,
        "Connexion impossible : " + error.message
      );

    } finally {

      if (submitButton) submitButton.disabled = false;
    }

  });

  // =====================================
  // 9. INITIALISATION
  // =====================================

  console.log(
    "SIMULATEUR IA DE FORMATION : application initialisée."
  );

});
