
/* =========================================
   SIMULATEUR IA DE FORMATION
   APPLICATION JAVASCRIPT
   VERSION CORRIGEE ET UNIFIEE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  console.log("SIMULATEUR IA DE FORMATION : démarrage.");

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

    console.error(
      "Configuration Supabase manquante. Vérifiez supabase.js."
    );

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
        theme === "dark"
          ? "Activer le mode clair"
          : "Activer le mode sombre"
      );
    }

    try {
      localStorage.setItem("simu-theme", theme);
    } catch (error) {
      console.warn("Impossible de mémoriser le thème.", error);
    }
  }

  function toggleTheme() {

    const currentTheme =
      document.body.getAttribute("data-theme");

    applyTheme(currentTheme === "dark" ? "light" : "dark");
  }

  let savedTheme = "light";

  try {
    savedTheme = localStorage.getItem("simu-theme") || "light";
  } catch (error) {
    console.warn("Lecture du thème impossible.", error);
  }

  applyTheme(savedTheme === "dark" ? "dark" : "light");

  [themeToggle, appThemeToggle, settingsThemeToggle]
    .filter(Boolean)
    .forEach(button => {
      button.addEventListener("click", toggleTheme);
    });

  // =====================================
  // 4. AFFICHAGE DES MESSAGES
  // =====================================

  function showMessage(element, message, success = false) {

    if (!element) return;

    element.style.color = success ? "#279b89" : "#d94c59";
    element.textContent = message;
  }

  // =====================================
  // 5. CONNEXION / INSCRIPTION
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
  // 6. NAVIGATION ENTRE LES PAGES
  // =====================================

  const pageTitles = {
    dashboard: "Tableau de bord",
    simulations: "Mes simulations",
    scenarios: "Scénarios de formation",
    team: "Gestion des membres",
    statistics: "Statistiques",
    notifications: "Notifications",
    settings: "Paramètres",
    help: "Centre d'aide"
  };

  function showPage(pageName) {

    // Sécurité : empêcher un membre d'ouvrir les pages administrateur.
    if (
      currentProfile &&
      currentProfile.role !== "admin" &&
      ["team", "statistics"].includes(pageName)
    ) {
      pageName = "dashboard";
    }

    const selectedPage =
      document.getElementById("page-" + pageName);

    if (!selectedPage) {
      console.warn("Page introuvable :", pageName);
      return;
    }

    document.querySelectorAll(".page-view").forEach(page => {
      page.hidden = true;
    });

    selectedPage.hidden = false;

    const pageTitle = document.getElementById("pageTitle");

    if (pageTitle) {
      pageTitle.textContent =
        pageTitles[pageName] || "Espace de formation";
    }

    document.querySelectorAll(".nav-link").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.page === pageName
      );
    });

    document.title =
      (pageTitles[pageName] || "Formation") +
      " | SIMULATEUR IA";
  }

  document.querySelectorAll("[data-page]").forEach(button => {

    button.addEventListener("click", event => {

      event.preventDefault();

      const pageName = button.dataset.page;

      if (pageName) {
        showPage(pageName);
      }

    });

  });

  // =====================================
  // 7. PROFIL UTILISATEUR
  // =====================================

  async function getUserProfile(userId) {

    if (!supabaseClient) {
      throw new Error("Connexion Supabase indisponible.");
    }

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
  // 8. AFFICHAGE DE L'ESPACE DE TRAVAIL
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
      profile.role === "admin"
        ? "Administrateur"
        : "Membre";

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

    if (welcomeUserName) {
      welcomeUserName.textContent = fullName;
    }

    const adminNavigation =
      document.getElementById("adminNavigation");

    if (adminNavigation) {
      adminNavigation.hidden = profile.role !== "admin";
    }

    if (authContainer) authContainer.hidden = true;
    if (appLayout) appLayout.hidden = false;

    showPage("dashboard");

    console.log("Espace de travail affiché :", roleLabel);
  }

  // =====================================
  // 9. INSCRIPTION SUPABASE
  // =====================================

  if (signupForm) {

    signupForm.addEventListener("submit", async event => {

      event.preventDefault();

      if (!supabaseClient) {
        showMessage(
          signupMessage,
          "La connexion au serveur n'est pas disponible."
        );
        return;
      }

      const nameInput = document.getElementById("signupName");
      const emailInput = document.getElementById("signupEmail");
      const passwordInput = document.getElementById("signupPassword");
      const confirmInput = document.getElementById("confirmPassword");

      if (!nameInput || !emailInput || !passwordInput || !confirmInput) {
        showMessage(signupMessage, "Un champ du formulaire est introuvable.");
        return;
      }

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const password = passwordInput.value;
      const confirmPassword = confirmInput.value;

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
            "Inscription reçue. Vérifiez votre boîte e-mail.",
            true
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

    loginForm.addEventListener("submit", async event => {

      event.preventDefault();

      if (!supabaseClient) {
        showMessage(
          loginMessage,
          "La connexion au serveur n'est pas disponible."
        );
        return;
      }

      const emailInput = document.getElementById("loginEmail");
      const passwordInput = document.getElementById("loginPassword");

      if (!emailInput || !passwordInput) {
        showMessage(loginMessage, "Un champ de connexion est introuvable.");
        return;
      }

      const email = emailInput.value.trim();
      const password = passwordInput.value;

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

      showMessage(loginMessage, "Connexion en cours...", true);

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

      console.error(
        "Restauration de session impossible :",
        error
      );

    }

  }

  // =====================================
  // 13. FENETRE DE PREPARATION
  // =====================================

  const simulationModal =
    document.getElementById("simulationModal");

  const simulationModalOverlay =
    document.getElementById("simulationModalOverlay");

  const closeSimulationModal =
    document.getElementById("closeSimulationModal");

  const cancelSimulation =
    document.getElementById("cancelSimulation");

  function openSimulationModal() {

    if (simulationModal) {
      simulationModal.hidden = false;
    } else {
      console.error("Fenêtre de préparation introuvable.");
    }

  }

  function hideSimulationModal() {

    if (simulationModal) {
      simulationModal.hidden = true;
    }

  }

  document.querySelectorAll(
    '[data-open-scenario], #newSimulationButton, #startFirstSimulation'
  ).forEach(button => {

    button.addEventListener("click", event => {

      event.preventDefault();
      openSimulationModal();

    });

  });

  if (closeSimulationModal) {
    closeSimulationModal.addEventListener(
      "click",
      hideSimulationModal
    );
  }

  if (cancelSimulation) {
    cancelSimulation.addEventListener(
      "click",
      hideSimulationModal
    );
  }

  if (simulationModalOverlay) {
    simulationModalOverlay.addEventListener(
      "click",
      hideSimulationModal
    );
  }

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      hideSimulationModal();
    }

  });

  console.log("Fenêtre de préparation des simulations initialisée.");

  // =====================================
  // 14. ELEMENTS DE LA SIMULATION
  // =====================================

  const setupForm =
    document.getElementById("simulationSetupForm");

  const workspace =
    document.getElementById("simulationWorkspace");

  const chatMessages =
    document.getElementById("chatMessages");

  const chatForm =
    document.getElementById("simulationForm");

  const messageInput =
    document.getElementById("simulationMessage");

  const endButton =
    document.getElementById("endSimulation");

  const evaluationWorkspace =
    document.getElementById("evaluationWorkspace");

  const backToSimulations =
    document.getElementById("backToSimulations");

  const globalScore =
    document.getElementById("globalScore");

  const scoreMessage =
    document.getElementById("scoreMessage");

  const empathyScore =
    document.getElementById("empathyScore");

  const listeningScore =
    document.getElementById("listeningScore");

  const communicationScore =
    document.getElementById("communicationScore");

  const objectionScore =
    document.getElementById("objectionScore");

  const solutionScore =
    document.getElementById("solutionScore");

  const strengthsFeedback =
    document.getElementById("strengthsFeedback");

  const improvementsFeedback =
    document.getElementById("improvementsFeedback");

  const scenarioSelect =
    document.getElementById("simulationScenario");

  const difficultySelect =
    document.getElementById("simulationDifficulty");

  const clientDifficulty =
    document.getElementById("clientDifficulty");

  const initialClientMessage =
    document.getElementById("initialClientMessage");

  const pageTitle =
    document.getElementById("pageTitle");

  // =====================================
  // 15. DONNEES DE LA SIMULATION
  // =====================================

  let conversationHistory = [];

  let activeScenario = "";
  let activeDifficulty = "";

  let previousClientReplies = {};
  let previousOpening = {};

  const difficultyLabels = {
    facile: "Facile",
    moyen: "Moyen",
    difficile: "Difficile"
  };

  // =====================================
  // 16. MESSAGES D'OUVERTURE DE MARC
  // =====================================

  const openingMessages = {

    reclamation: {
      facile: [
        "Bonjour, j'aimerais vous signaler un problème avec votre service. Pourriez-vous m'aider à trouver une solution ?",
        "Bonjour, je rencontre une difficulté et j'espère que vous pourrez m'accompagner pour la résoudre.",
        "Bonjour, je vous contacte au sujet d'une réclamation. J'aimerais comprendre ce qui s'est passé."
      ],
      moyen: [
        "Bonjour, cela fait plusieurs jours que j'attends une réponse à ma réclamation. Où en est mon dossier ?",
        "Bonjour, j'ai déjà contacté votre service, mais mon problème n'est toujours pas résolu. Que comptez-vous faire ?",
        "Bonjour, je suis déçu de votre service. J'aimerais enfin obtenir une explication et une solution concrète."
      ],
      difficile: [
        "Bonjour ! C'est inadmissible. J'ai déjà signalé ce problème et personne ne semble vouloir le résoudre !",
        "Je suis extrêmement mécontent. Combien de fois faudra-t-il vous contacter avant d'obtenir une vraie solution ?",
        "Votre service me fait perdre mon temps. Je veux une réponse claire et une solution immédiate !"
      ]
    },

    retard: {
      facile: [
        "Bonjour, ma livraison semble avoir pris du retard. Pourriez-vous vérifier sa situation ?",
        "Bonjour, je souhaiterais avoir des informations concernant le délai de traitement de ma commande.",
        "Bonjour, je n'ai pas encore reçu ma commande. Pouvez-vous m'aider à comprendre le retard ?"
      ],
      moyen: [
        "Bonjour, ma livraison est en retard et je n'ai reçu aucune explication. Quand vais-je enfin être livré ?",
        "Cela fait plusieurs jours que j'attends. Pourquoi ma commande n'arrive-t-elle toujours pas ?",
        "J'avais besoin de cette livraison à temps. Votre retard me pose un réel problème."
      ],
      difficile: [
        "C'est inadmissible ! Ma livraison est toujours en retard et personne ne me donne de réponse !",
        "J'ai respecté toutes les conditions et vous n'êtes même pas capables de respecter les délais !",
        "Je ne veux plus d'excuses. Je veux savoir immédiatement où est ma commande !"
      ]
    },

    facturation: {
      facile: [
        "Bonjour, je crois avoir remarqué une erreur sur ma facture. Pourriez-vous vérifier cela ?",
        "Bonjour, j'aimerais obtenir quelques explications concernant un montant facturé.",
        "Bonjour, un montant me semble incorrect sur ma dernière facture. Pouvez-vous m'aider ?"
      ],
      moyen: [
        "Bonjour, le montant de ma facture ne correspond pas à ce qui était prévu. Pouvez-vous m'expliquer ?",
        "J'ai été facturé deux fois pour le même service. Comment allez-vous corriger cette erreur ?",
        "Je ne comprends pas ces frais supplémentaires. J'attends une explication précise."
      ],
      difficile: [
        "Vous m'avez facturé un montant injustifié ! Je refuse de payer pour une erreur de votre part !",
        "C'est la deuxième fois que je constate une anomalie sur ma facture. C'est inacceptable !",
        "Je veux que cette facturation soit corrigée immédiatement. Je ne compte pas payer davantage !"
      ]
    },

    remboursement: {
      facile: [
        "Bonjour, je souhaiterais connaître les démarches pour obtenir un remboursement.",
        "Bonjour, j'ai effectué une demande de remboursement et j'aimerais savoir où elle en est.",
        "Bonjour, pourriez-vous m'aider à comprendre les conditions de remboursement ?"
      ],
      moyen: [
        "Bonjour, j'attends toujours mon remboursement. Pourtant, ma demande a été faite depuis plusieurs jours !",
        "Pourquoi mon remboursement n'a-t-il pas encore été effectué ? J'aimerais avoir un délai précis.",
        "J'ai suivi vos démarches, mais je n'ai toujours rien reçu. Que se passe-t-il ?"
      ],
      difficile: [
        "Je veux récupérer mon argent ! Vous avez suffisamment tardé avec cette demande de remboursement !",
        "C'est inadmissible de devoir réclamer plusieurs fois son propre argent !",
        "Je ne quitterai pas cette conversation sans une réponse claire sur mon remboursement !"
      ]
    },

    information: {
      facile: [
        "Bonjour, j'aurais besoin de quelques renseignements sur vos services. Pourriez-vous m'aider ?",
        "Bonjour, je souhaiterais obtenir des informations complémentaires avant de prendre ma décision.",
        "Bonjour, pourriez-vous m'expliquer comment fonctionne votre service ?"
      ],
      moyen: [
        "Bonjour, j'ai consulté vos informations, mais je n'ai toujours pas compris comment fonctionne votre service.",
        "J'ai besoin d'une réponse précise. Les informations disponibles ne répondent pas à ma question.",
        "Pourquoi est-il si difficile d'obtenir une explication claire ? Pouvez-vous m'aider ?"
      ],
      difficile: [
        "Vos explications ne sont pas claires du tout ! Je veux une réponse simple et précise !",
        "Je vous pose une question précise et vous ne semblez pas comprendre ma demande !",
        "Je commence à perdre patience. Est-ce possible d'obtenir enfin une information fiable ?"
      ]
    }

  };

  // =====================================
  // 17. REPONSES DE MARC
  // =====================================

  const clientReplies = {

    facile: [
      "Merci pour votre réponse. Je comprends mieux la situation.",
      "D'accord, votre proposition me semble raisonnable.",
      "Merci pour votre aide. Je suis satisfait de vos explications.",
      "Je vous remercie pour votre écoute. Cela me rassure.",
      "Très bien, je vais suivre votre proposition."
    ],

    moyen: [
      "Je comprends, mais j'aimerais obtenir une solution concrète.",
      "Pourquoi dois-je attendre encore ? Pouvez-vous m'expliquer ?",
      "Votre réponse est intéressante, mais comment allez-vous résoudre mon problème ?",
      "J'espère vraiment que cette fois, ma demande sera prise en charge.",
      "Je veux bien vous faire confiance, mais j'attends des résultats."
    ],

    difficile: [
      "Ce n'est pas acceptable ! J'attends une solution immédiatement.",
      "Vous ne répondez pas vraiment à ma question. Je commence à perdre patience !",
      "Je suis très déçu de votre service. Pourquoi devrais-je vous faire confiance ?",
      "Je ne veux plus de promesses. Je veux des actes !",
      "Votre réponse ne me satisfait pas. Que pouvez-vous faire concrètement ?"
    ]

  };

  // =====================================
  // 18. CHOIX ALEATOIRE SANS REPETITION
  // =====================================

  function randomMessage(messages, key, memory) {

    if (!Array.isArray(messages) || messages.length === 0) {
      return "";
    }

    if (messages.length === 1) {
      return messages[0];
    }

    let index;

    do {
      index = Math.floor(Math.random() * messages.length);
    } while (index === memory[key]);

    memory[key] = index;

    return messages[index];
  }

  // =====================================
  // 19. AJOUTER UN MESSAGE A LA CONVERSATION
  // =====================================

  function addChatMessage(author, message, type) {

    if (!chatMessages) return;

    conversationHistory.push({
      author,
      message,
      type,
      timestamp: Date.now()
    });

    const messageElement = document.createElement("div");
    messageElement.className = "chat-message " + type;

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";

    avatar.textContent =
      type === "client-message" ? "👨" : "🙂";

    const content = document.createElement("div");
    content.className = "message-content";

    const authorElement = document.createElement("span");
    authorElement.className = "message-author";
    authorElement.textContent = author;

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    content.appendChild(authorElement);
    content.appendChild(paragraph);

    messageElement.appendChild(avatar);
    messageElement.appendChild(content);

    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // =====================================
  // 20. ANALYSE PEDAGOGIQUE
  // =====================================

  function analyzeSimulation() {

    const agentMessages = conversationHistory
      .filter(item => item.type === "agent-message")
      .map(item => item.message);

    const fullText = agentMessages
      .join(" ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    const countMatches = patterns => {
      return patterns.filter(pattern => pattern.test(fullText)).length;
    };

    const clamp = (score, max) => {
      return Math.min(max, Math.max(0, score));
    };

    // 1. Empathie et compréhension — 25 points

    const empathyCues = [
      /je comprends/,
      /je suis desole/,
      /je regrette/,
      /votre mecontentement/,
      /je mesure votre/,
      /je comprends votre/
    ];

    const empathy = clamp(
      countMatches(empathyCues) * 5,
      25
    );

    // 2. Écoute et analyse — 20 points

    const listeningCues = [
      /si je comprends bien/,
      /vous indiquez/,
      /vous expliquez/,
      /votre probleme/,
      /votre demande/,
      /pouvez-vous preciser/,
      /pourriez-vous m'expliquer/
    ];

    const listening = clamp(
      countMatches(listeningCues) * 4,
      20
    );

    // 3. Communication professionnelle — 20 points

    const communicationCues = [
      /bonjour/,
      /merci/,
      /s'il vous plait/,
      /je vous remercie/,
      /je reste a votre disposition/,
      /cordialement/,
      /je vous prie/
    ];

    const communication = clamp(
      countMatches(communicationCues) * 4,
      20
    );

    // 4. Gestion des objections — 15 points

    const objectionCues = [
      /je comprends votre inquietude/,
      /je comprends votre frustration/,
      /vous avez raison/,
      /permettez-moi de vous expliquer/,
      /je vais clarifier/,
      /je prends en compte/
    ];

    const objection = clamp(
      countMatches(objectionCues) * 3,
      15
    );

    // 5. Recherche de solution — 20 points

    const solutionCues = [
      /je vous propose/,
      /nous allons/,
      /je vais verifier/,
      /je vais faire le necessaire/,
      /une solution/,
      /dans les meilleurs delais/,
      /je m'engage/,
      /voici ce que je peux faire/
    ];

    const solution = clamp(
      countMatches(solutionCues) * 3,
      20
    );

    const total =
      empathy +
      listening +
      communication +
      objection +
      solution;

    let message;

    if (total >= 85) {
      message =
        "Excellent travail ! Votre gestion de la relation client est très satisfaisante.";
    } else if (total >= 70) {
      message =
        "Bon travail ! Quelques points peuvent encore être améliorés.";
    } else if (total >= 50) {
      message =
        "Résultat encourageant. Continuez à travailler vos techniques de communication.";
    } else {
      message =
        "Des progrès sont nécessaires. Entraînez-vous à mieux écouter et accompagner le client.";
    }

    return {
      total,
      empathy,
      listening,
      communication,
      objection,
      solution,
      message
    };
  }

  // =====================================
  // 21. RETOURS PEDAGOGIQUES
  // =====================================

  function buildFeedback(results) {

    const criteria = [
      {
        name: "Empathie et compréhension",
        score: results.empathy,
        max: 25,
        advice: "Reconnaissez davantage les émotions du client et montrez que vous comprenez son mécontentement."
      },
      {
        name: "Écoute et analyse",
        score: results.listening,
        max: 20,
        advice: "Reformulez la demande du client et posez des questions pour mieux comprendre son problème."
      },
      {
        name: "Communication professionnelle",
        score: results.communication,
        max: 20,
        advice: "Soignez vos formules de politesse et privilégiez un langage clair, respectueux et professionnel."
      },
      {
        name: "Gestion des objections",
        score: results.objection,
        max: 15,
        advice: "Répondez calmement aux objections, reconnaissez les préoccupations du client et expliquez votre démarche."
      },
      {
        name: "Recherche de solution",
        score: results.solution,
        max: 20,
        advice: "Proposez des actions concrètes, expliquez les prochaines étapes et précisez les délais lorsque vous les connaissez."
      }
    ];

    const sorted = [...criteria].sort(
      (a, b) => b.score / b.max - a.score / a.max
    );

    const strengths = sorted
      .filter(item => item.score / item.max >= 0.6)
      .map(item => item.name);

    const weaknesses = [...criteria]
      .sort((a, b) => a.score / a.max - b.score / b.max)
      .filter(item => item.score / item.max < 0.7);

    const strengthText = strengths.length
      ? "Points positifs : " + strengths.join(", ") + "."
      : "Vous devez encore consolider les cinq compétences évaluées.";

    const improvementText = weaknesses.length
      ? weaknesses
          .map(item => item.name + " : " + item.advice)
          .join(" ")
      : "Continuez à maintenir ce niveau sur l'ensemble des compétences.";

    return {
      strengths: strengthText,
      improvements: improvementText
    };
  }

  // =====================================
  // 22. DEMARRER UNE NOUVELLE SIMULATION
  // =====================================

  if (setupForm && workspace && chatForm && chatMessages) {

    setupForm.addEventListener("submit", event => {

      event.preventDefault();

      if (!scenarioSelect || !difficultySelect || !messageInput) {
        alert("Certains éléments du formulaire de simulation sont introuvables.");
        return;
      }

      const scenario = scenarioSelect.value;
      const difficulty = difficultySelect.value;

      if (
        !openingMessages[scenario] ||
        !openingMessages[scenario][difficulty]
      ) {
        alert("Veuillez choisir une situation et une difficulté valides.");
        return;
      }

      activeScenario = scenario;
      activeDifficulty = difficulty;

      conversationHistory = [];

      if (evaluationWorkspace) {
        evaluationWorkspace.hidden = true;
      }

      const opening = randomMessage(
        openingMessages[scenario][difficulty],
        scenario + "-" + difficulty,
        previousOpening
      );

      chatMessages.innerHTML = "";

      if (initialClientMessage) {
        initialClientMessage.textContent = opening;
      }

      addChatMessage("Marc", opening, "client-message");

      if (clientDifficulty) {
        clientDifficulty.textContent =
          "Niveau : " + difficultyLabels[difficulty];
      }

      if (simulationModal) {
        simulationModal.hidden = true;
      }

      document.querySelectorAll(".page-view").forEach(page => {
        page.hidden = true;
      });

      workspace.hidden = false;

      if (pageTitle) {
        pageTitle.textContent = "Simulation en cours";
      }

      messageInput.value = "";
      messageInput.focus();

      console.log(
        "Nouvelle simulation :",
        activeScenario,
        activeDifficulty
      );

    });

  } else {

    console.warn(
      "Simulation non initialisée : vérifiez les identifiants HTML du formulaire."
    );

  }

  // =====================================
  // 23. REPONDRE A MARC
  // =====================================

  if (chatForm && messageInput) {

    chatForm.addEventListener("submit", event => {

      event.preventDefault();

      const userMessage = messageInput.value.trim();

      if (!userMessage) return;

      if (!activeDifficulty || !clientReplies[activeDifficulty]) {
        console.error("Aucune difficulté de simulation sélectionnée.");
        return;
      }

      addChatMessage(
        "Vous",
        userMessage,
        "agent-message"
      );

      messageInput.value = "";

      const replies = clientReplies[activeDifficulty];

      const previousReply =
        previousClientReplies[activeDifficulty];

      const availableReplies = replies.filter(
        message => message !== previousReply
      );

      const clientResponse = availableReplies[
        Math.floor(Math.random() * availableReplies.length)
      ];

      previousClientReplies[activeDifficulty] = clientResponse;

      setTimeout(() => {

        // Ne pas ajouter une réponse si la simulation est terminée.
        if (workspace && !workspace.hidden) {
          addChatMessage(
            "Marc",
            clientResponse,
            "client-message"
          );
        }

      }, 650);

    });

  }

  // =====================================
  // 24. TERMINER ET EVALUER
  // =====================================

  if (endButton) {

    endButton.addEventListener("click", () => {

      const agentMessages = conversationHistory.filter(
        item => item.type === "agent-message"
      );

      if (agentMessages.length === 0) {
        alert(
          "Veuillez répondre au client avant de terminer la simulation."
        );
        return;
      }

      const results = analyzeSimulation();

      // Afficher le score global

      if (globalScore) {
        globalScore.textContent = results.total + "/100";
      }

      if (scoreMessage) {
        scoreMessage.textContent = results.message;
      }

      // Afficher les scores par critère

      if (empathyScore) {
        empathyScore.textContent = results.empathy + "/25";
      }

      if (listeningScore) {
        listeningScore.textContent = results.listening + "/20";
      }

      if (communicationScore) {
        communicationScore.textContent = results.communication + "/20";
      }

      if (objectionScore) {
        objectionScore.textContent = results.objection + "/15";
      }

      if (solutionScore) {
        solutionScore.textContent = results.solution + "/20";
      }

      // Générer les retours pédagogiques

      const feedback = buildFeedback(results);

      if (strengthsFeedback) {
        strengthsFeedback.textContent = feedback.strengths;
      }

      if (improvementsFeedback) {
        improvementsFeedback.textContent = feedback.improvements;
      }

      // Afficher les résultats

      workspace.hidden = true;

      document.querySelectorAll(".page-view").forEach(page => {
        page.hidden = true;
      });

      if (evaluationWorkspace) {
        evaluationWorkspace.hidden = false;
      } else {
        console.error("La zone des résultats est introuvable.");
      }

      if (pageTitle) {
        pageTitle.textContent = "Résultats de la simulation";
      }

      console.log("Évaluation terminée :", results);

    });

  }

  // =====================================
  // 25. RETOUR AUX SIMULATIONS
  // =====================================

  if (backToSimulations) {

    backToSimulations.addEventListener("click", () => {

      if (evaluationWorkspace) {
        evaluationWorkspace.hidden = true;
      }

      document.querySelectorAll(".page-view").forEach(page => {
        page.hidden = true;
      });

      const simulationsPage =
        document.getElementById("page-simulations");

      if (simulationsPage) {
        simulationsPage.hidden = false;
      }

      document.querySelectorAll(".nav-link").forEach(button => {

        button.classList.toggle(
          "active",
          button.dataset.page === "simulations"
        );

      });

      if (pageTitle) {
        pageTitle.textContent = "Mes simulations";
      }

    });

  }

  // =====================================
  // 26. RESTAURATION DE SESSION
  // =====================================

  restoreSession();

  console.log(
    "Conversation avec Marc initialisée."
  );

  console.log(
    "SIMULATEUR IA DE FORMATION : application initialisée."
  );

});
