
/* =========================================
   SIMULATEUR IA DE FORMATION
   APPLICATION JAVASCRIPT
   VERSION ESPACE DE TRAVAIL + SUPABASE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 1. ELEMENTS HTML
  // =====================================

  const authContainer = document.getElementById("authContainer");
  const appLayout = document.getElementById("appLayout");

  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const appThemeToggle = document.getElementById("appThemeToggle");
  const settingsThemeToggle = document.getElementById("settingsThemeToggle");

  const showLogin = document.getElementById("showLogin");
  const showSignup = document.getElementById("showSignup");

  const signupForm = document.getElementById("signupForm");
  const loginForm = document.getElementById("loginForm");

  const welcomeSignup = document.getElementById("welcomeSignup");
  const welcomeLogin = document.getElementById("welcomeLogin");

  const signupMessage = document.getElementById("signupMessage");
  const loginMessage = document.getElementById("loginMessage");

  const logoutButton = document.getElementById("logoutButton");

  // =====================================
  // 2. INITIALISATION SUPABASE
  // =====================================

  let supabaseClient = null;
  let currentProfile = null;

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

    console.error("Configuration Supabase manquante. Vérifiez supabase.js.");

  }

  // =====================================
  // 3. GESTION DU THEME
  // =====================================

  function applyTheme(theme) {

    document.body.setAttribute("data-theme", theme);

    const icon = theme === "dark" ? "☀" : "☾";

    if (themeIcon) themeIcon.textContent = icon;
    if (appThemeToggle) appThemeToggle.textContent = icon;

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre"
      );
    }

    localStorage.setItem("simu-theme", theme);
  }

  function toggleTheme() {

    const currentTheme =
      document.body.getAttribute("data-theme");

    applyTheme(currentTheme === "dark" ? "light" : "dark");
  }

  const savedTheme = localStorage.getItem("simu-theme");

  applyTheme(savedTheme === "dark" ? "dark" : "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  if (appThemeToggle) {
    appThemeToggle.addEventListener("click", toggleTheme);
  }

  if (settingsThemeToggle) {
    settingsThemeToggle.addEventListener("click", toggleTheme);
  }

  // =====================================
  // 4. AFFICHAGE DES MESSAGES
  // =====================================

  function showMessage(element, message, success = false) {

    if (!element) return;

    element.style.color = success ? "#279b89" : "#d94c59";
    element.textContent = message;
  }

  // =====================================
  // 5. FORMULAIRES CONNEXION / INSCRIPTION
  // =====================================

  function openLogin() {

    if (signupForm) signupForm.hidden = true;
    if (loginForm) loginForm.hidden = false;

    if (welcomeSignup) welcomeSignup.hidden = true;
    if (welcomeLogin) welcomeLogin.hidden = false;

    if (signupMessage) signupMessage.textContent = "";
    if (loginMessage) loginMessage.textContent = "";
  }

  function openSignup() {

    if (loginForm) loginForm.hidden = true;
    if (signupForm) signupForm.hidden = false;

    if (welcomeLogin) welcomeLogin.hidden = true;
    if (welcomeSignup) welcomeSignup.hidden = false;

    if (signupMessage) signupMessage.textContent = "";
    if (loginMessage) loginMessage.textContent = "";
  }

  if (showLogin) {
    showLogin.addEventListener("click", openLogin);
  }

  if (showSignup) {
    showSignup.addEventListener("click", openSignup);
  }

  // =====================================
  // 6. CHARGEMENT DU PROFIL
  // =====================================

  async function getUserProfile(userId) {

    const { data: profile, error } = await supabaseClient
      .from("profiles")
      .select("full_name, status, role")
      .eq("id", userId)
      .single();

    if (error) throw error;

    if (!profile) {
      throw new Error("Profil utilisateur introuvable.");
    }

    return profile;
  }

  // =====================================
  // 7. AFFICHAGE DE L'ESPACE DE TRAVAIL
  // =====================================

  function displayWorkspace(user, profile) {

    currentProfile = profile;

    const fullName =
      profile.full_name || user.email || "Utilisateur";

    const initials = fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(word => word.charAt(0).toUpperCase())
      .join("");

    const roleLabel =
      profile.role === "admin" ? "Administrateur" : "Membre";

    // Afficher le nom et le rôle

    const sidebarName = document.getElementById("sidebarName");
    const sidebarRole = document.getElementById("sidebarRole");

    const sidebarAvatar = document.getElementById("sidebarAvatar");
    const topbarAvatar = document.getElementById("topbarAvatar");

    const rightAvatar = document.getElementById("rightAvatar");
    const rightUserName = document.getElementById("rightUserName");
    const rightUserRole = document.getElementById("rightUserRole");

    const welcomeUserName = document.getElementById("welcomeUserName");

    if (sidebarName) sidebarName.textContent = fullName;
    if (sidebarRole) sidebarRole.textContent = roleLabel;

    if (sidebarAvatar) sidebarAvatar.textContent = initials;
    if (topbarAvatar) topbarAvatar.textContent = initials;

    if (rightAvatar) rightAvatar.textContent = initials;
    if (rightUserName) rightUserName.textContent = fullName;
    if (rightUserRole) rightUserRole.textContent = roleLabel;

    if (welcomeUserName) welcomeUserName.textContent = fullName;

    // Afficher les menus administrateur uniquement à l'admin

    const adminNavigation = document.getElementById("adminNavigation");

    if (adminNavigation) {
      adminNavigation.hidden = profile.role !== "admin";
    }

    // Afficher l'application

    if (authContainer) authContainer.hidden = true;
    if (appLayout) appLayout.hidden = false;

    // Ouvrir le tableau de bord

    showPage("dashboard");

    console.log("Espace de travail affiché :", roleLabel);
  }

  // =====================================
  // 8. NAVIGATION ENTRE LES PAGES
  // =====================================

  const pageTitles = {
    dashboard: "Tableau de bord",
    simulations: "Mes simulations",
    scenarios: "Scénarios de formation",
    team: "Gestion des membres",
    statistics: "Statistiques",
    notifications: "Notifications",
    settings: "Paramètres"
  };

  function showPage(pageName) {

    const selectedPage =
      document.getElementById("page-" + pageName);

    if (!selectedPage) return;

    // Masquer toutes les pages

    document.querySelectorAll(".page-view").forEach(page => {
      page.hidden = true;
    });

    // Afficher la page sélectionnée

    selectedPage.hidden = false;

    // Actualiser le titre

    const pageTitle = document.getElementById("pageTitle");

    if (pageTitle) {
      pageTitle.textContent =
        pageTitles[pageName] || "Espace de formation";
    }

    // Actualiser le menu actif

    document.querySelectorAll(".nav-link").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === pageName
      );
    });

    // Sécurité : un membre ne peut pas ouvrir les pages admin

    if (
      currentProfile &&
      currentProfile.role !== "admin" &&
      ["team", "statistics"].includes(pageName)
    ) {
      showPage("dashboard");
      return;
    }

    // Mettre à jour le titre de l'onglet navigateur

    document.title =
      (pageTitles[pageName] || "Formation") +
      " | SIMULATEUR IA";
  }

  document.querySelectorAll("[data-page]").forEach(button => {

    button.addEventListener("click", () => {

      const pageName = button.dataset.page;

      if (pageName) {
        showPage(pageName);
      }

    });

  });

  // =====================================
  // 9. INSCRIPTION SUPABASE
  // =====================================

  if (signupForm) {

    signupForm.addEventListener("submit", async (event) => {

      event.preventDefault();

      if (!supabaseClient) {
        showMessage(
          signupMessage,
          "La connexion au serveur n'est pas disponible."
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
        showMessage(signupMessage, "Veuillez remplir tous les champs.");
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

            email,
            password,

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

  }

  // =====================================
  // 10. CONNEXION SUPABASE
  // =====================================

  if (loginForm) {

    loginForm.addEventListener("submit", async (event) => {

      event.preventDefault();

      if (!supabaseClient) {
        showMessage(
          loginMessage,
          "La connexion au serveur n'est pas disponible."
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
            email,
            password
          });

        if (error) throw error;

        const profile = await getUserProfile(data.user.id);

        if (profile.status !== "approved") {

          await supabaseClient.auth.signOut();

          if (profile.status === "pending") {
            showMessage(
              loginMessage,
              "Votre adresse e-mail est confirmée, mais votre compte est encore en attente de validation par l'administrateur."
            );
          } else if (profile.status === "rejected") {
            showMessage(
              loginMessage,
              "Votre demande d'accès a été refusée. Veuillez contacter l'administrateur."
            );
          } else {
            showMessage(
              loginMessage,
              "Le statut de votre compte ne permet pas encore l'accès."
            );
          }

          return;
        }

        if (!["admin", "member"].includes(profile.role)) {
          await supabaseClient.auth.signOut();
          throw new Error("Rôle utilisateur non autorisé.");
        }

        displayWorkspace(data.user, profile);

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

  }

  // =====================================
  // 11. DECONNEXION
  // =====================================

  if (logoutButton) {

    logoutButton.addEventListener("click", async () => {

      if (!supabaseClient) return;

      logoutButton.disabled = true;

      try {

        const { error } = await supabaseClient.auth.signOut();

        if (error) throw error;

        currentProfile = null;

        if (appLayout) appLayout.hidden = true;
        if (authContainer) authContainer.hidden = false;

        openLogin();

        console.log("Déconnexion réussie.");

      } catch (error) {

        console.error("Erreur déconnexion :", error);
        alert("Impossible de se déconnecter : " + error.message);

      } finally {

        logoutButton.disabled = false;

      }

    });

  }

  // =====================================
  // 12. RESTAURATION DE SESSION
  // =====================================

  async function restoreSession() {

    if (!supabaseClient) return;

    try {

      const { data, error } =
        await supabaseClient.auth.getSession();

      if (error) throw error;

      const user = data.session?.user;

      if (!user) return;

      const profile = await getUserProfile(user.id);

      if (
        profile.status !== "approved" ||
        !["admin", "member"].includes(profile.role)
      ) {
        await supabaseClient.auth.signOut();
        return;
      }

      displayWorkspace(user, profile);

      console.log("Session restaurée.");

    } catch (error) {

      console.error("Restauration de session impossible :", error);

    }

  }

  restoreSession();

  // =====================================
  // 13. INITIALISATION
  // =====================================

  console.log(
    "SIMULATEUR IA DE FORMATION : application initialisée."
  );

});


/* =========================================
   GESTION DE LA FENÊTRE DE SIMULATION
========================================= */

const simulationModal = document.getElementById("simulationModal");
const simulationModalOverlay = document.getElementById("simulationModalOverlay");

const closeSimulationModal = document.getElementById("closeSimulationModal");
const cancelSimulation = document.getElementById("cancelSimulation");

function openSimulationModal() {
  if (simulationModal) {
    simulationModal.hidden = false;
  }
}

function hideSimulationModal() {
  if (simulationModal) {
    simulationModal.hidden = true;
  }
}

// Ouvrir avec les boutons Nouvelle simulation
document.querySelectorAll(
  '[data-open-scenario], #newSimulationButton, #startFirstSimulation'
).forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    openSimulationModal();
  });
});

// Fermer avec la croix
if (closeSimulationModal) {
  closeSimulationModal.addEventListener("click", hideSimulationModal);
}

// Fermer avec Annuler
if (cancelSimulation) {
  cancelSimulation.addEventListener("click", hideSimulationModal);
}

// Fermer en cliquant sur le fond sombre
if (simulationModalOverlay) {
  simulationModalOverlay.addEventListener("click", hideSimulationModal);
}

// Fermer avec la touche Échap
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    hideSimulationModal();
  }
});

console.log("Fenêtre de préparation des simulations initialisée.");


/* =========================================
   14. FONCTIONNEMENT DES SIMULATIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const setupForm = document.getElementById("simulationSetupForm");
  const modal = document.getElementById("simulationModal");
  const workspace = document.getElementById("simulationWorkspace");
  const chatForm = document.getElementById("simulationForm");
  const chatMessages = document.getElementById("chatMessages");
  const messageInput = document.getElementById("simulationMessage");
  const endButton = document.getElementById("endSimulation");

  const scenarioSelect = document.getElementById("simulationScenario");
  const difficultySelect = document.getElementById("simulationDifficulty");

  const initialMessage = document.getElementById("initialClientMessage");
  const clientDifficulty = document.getElementById("clientDifficulty");
  const pageTitle = document.getElementById("pageTitle");

  if (!setupForm || !workspace || !chatForm || !chatMessages) {
    console.error("Les éléments de simulation sont introuvables.");
    return;
  }

  let currentDifficulty = "moyen";
  let lastClientReply = -1;

  const difficultyNames = {
    facile: "Facile",
    moyen: "Moyen",
    difficile: "Difficile"
  };

  // Messages de Marc selon la situation choisie.
  // Plusieurs formulations sont proposées pour varier les entraînements.

  const clientMessages = {

    reclamation: [
      "Je vous contacte car j'ai déjà signalé mon problème, mais je n'ai toujours pas reçu de solution.",
      "Cela fait plusieurs jours que j'attends une réponse à ma réclamation. Pouvez-vous m'aider ?",
      "Je suis très déçu de votre service. J'aimerais enfin obtenir une explication."
    ],

    retard: [
      "Ma livraison devait arriver depuis plusieurs jours et je n'ai toujours aucune nouvelle.",
      "Bonjour, ma commande est en retard. Je voudrais savoir quand je vais enfin la recevoir.",
      "J'ai respecté les délais de paiement, mais votre entreprise ne respecte pas les délais annoncés."
    ],

    facturation: [
      "Je viens de consulter ma facture et je constate un montant qui ne correspond pas à ce qui était prévu.",
      "Bonjour, je pense qu'il y a une erreur sur ma dernière facture. Pouvez-vous vérifier ?",
      "Je refuse de payer un montant qui ne correspond pas à notre accord initial."
    ],

    remboursement: [
      "J'ai demandé un remboursement, mais je n'ai toujours rien reçu. Où en est mon dossier ?",
      "Bonjour, je souhaite savoir pourquoi mon remboursement prend autant de temps.",
      "Cela fait trop longtemps que j'attends mon argent. Je veux une réponse précise."
    ],

    information: [
      "J'aimerais obtenir des informations précises sur votre service avant de prendre une décision.",
      "Bonjour, j'ai consulté votre site, mais certains points ne sont pas clairs pour moi.",
      "J'ai déjà demandé des renseignements, mais je n'ai toujours pas obtenu de réponse satisfaisante."
    ]

  };

  // Ton du client selon la difficulté.

  const difficultyOpenings = {
    facile: [
      "Bonjour, pourriez-vous m'aider ? ",
      "Bonjour, j'aurais besoin de votre aide. ",
      "Bonjour, je souhaiterais avoir quelques précisions. "
    ],

    moyen: [
      "Bonjour, je commence à m'impatienter. ",
      "Bonjour, j'attends une réponse claire de votre part. ",
      "Bonjour, cette attente devient vraiment gênante. "
    ],

    difficile: [
      "Bonjour, cette situation est inacceptable ! ",
      "Bonjour, je suis extrêmement mécontent ! ",
      "Bonjour, je commence sérieusement à perdre patience ! "
    ]
  };

  const clientReplies = {

    facile: [
      "Merci pour votre réponse. Pourriez-vous m'expliquer la prochaine étape ?",
      "Je comprends mieux. Que devons-nous faire maintenant ?",
      "Merci pour votre aide. J'espère que nous allons trouver une solution."
    ],

    moyen: [
      "Je comprends, mais j'aimerais obtenir une solution concrète.",
      "Votre explication est intéressante, mais quand mon problème sera-t-il réglé ?",
      "Pourquoi dois-je encore attendre ? Pouvez-vous être plus précis ?"
    ],

    difficile: [
      "Ce n'est pas suffisant ! J'attends une véritable solution.",
      "Vous ne répondez pas vraiment à ma question. Que comptez-vous faire ?",
      "Je suis très déçu. Pourquoi devrais-je encore vous faire confiance ?"
    ]

  };

  function randomItem(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  // Afficher un message dans la conversation.

  function addChatMessage(author, message, type) {

    const messageElement = document.createElement("div");
    messageElement.className = "chat-message " + type;

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = type === "agent-message" ? "👤" : "👨";

    const content = document.createElement("div");
    content.className = "message-content";

    const authorElement = document.createElement("span");
    authorElement.className = "message-author";
    authorElement.textContent = author;

    const textElement = document.createElement("p");
    textElement.textContent = message;

    content.appendChild(authorElement);
    content.appendChild(textElement);

    messageElement.appendChild(avatar);
    messageElement.appendChild(content);

    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Démarrer une nouvelle simulation.

  setupForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const scenario = scenarioSelect.value;
    currentDifficulty = difficultySelect.value;

    const possibleMessages = clientMessages[scenario];

    if (!possibleMessages) {
      alert("Veuillez choisir une situation valide.");
      return;
    }

    const opening = randomItem(difficultyOpenings[currentDifficulty]);
    const situation = randomItem(possibleMessages);

    const formats = [
      opening + situation,
      "Objet : Demande d'assistance\n\n" + opening + situation +
        "\n\nDans l'attente de votre retour,\nMarc",
      opening + situation + " Merci de me répondre rapidement."
    ];

    const firstMessage = randomItem(formats);

    if (initialMessage) {
      initialMessage.textContent = firstMessage;
    }

    if (clientDifficulty) {
      clientDifficulty.textContent =
        "Niveau : " + difficultyNames[currentDifficulty];
    }

    // Réinitialiser la conversation.

    chatMessages.innerHTML = "";
    addChatMessage("Marc", firstMessage, "client-message");

    messageInput.value = "";
    lastClientReply = -1;

    // Fermer la fenêtre de préparation.

    if (modal) {
      modal.hidden = true;
    }

    // Afficher l'espace de conversation.

    document.querySelectorAll(".page-view").forEach(page => {
      page.hidden = true;
    });

    workspace.hidden = false;

    if (pageTitle) {
      pageTitle.textContent = "Simulation en cours";
    }

    workspace.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    console.log("Nouvelle simulation :", scenario, currentDifficulty);

  });

  // Réponse de Marc après chaque message de l'agent.

  chatForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const agentMessage = messageInput.value.trim();

    if (!agentMessage) return;

    addChatMessage("Vous", agentMessage, "agent-message");

    messageInput.value = "";

    const replies = clientReplies[currentDifficulty];

    let replyIndex = Math.floor(Math.random() * replies.length);

    // Éviter de répéter immédiatement la même réponse.

    if (replies.length > 1 && replyIndex === lastClientReply) {
      replyIndex = (replyIndex + 1) % replies.length;
    }

    lastClientReply = replyIndex;

    const clientReply = replies[replyIndex];

    setTimeout(() => {
      addChatMessage("Marc", clientReply, "client-message");
    }, 650);

  });

  // Terminer la conversation et revenir aux simulations.

  if (endButton) {

    endButton.addEventListener("click", () => {

      workspace.hidden = true;

      document.querySelectorAll(".page-view").forEach(page => {
        page.hidden = page.id !== "page-simulations";
      });

      if (pageTitle) {
        pageTitle.textContent = "Mes simulations";
      }

      document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
          "active",
          button.dataset.page === "simulations"
        );
      });

      chatMessages.innerHTML = "";
      messageInput.value = "";

    });

  }

  // Fermer la simulation si l'utilisateur change de page.

  document.querySelectorAll("[data-page]").forEach(button => {

    button.addEventListener("click", () => {
      workspace.hidden = true;
    });

  });

  console.log("Fonctionnement des simulations initialisé.");

});


