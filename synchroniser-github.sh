#!/usr/bin/env bash
# Script portable pour localiser le zip du portfolio et synchroniser avec GitHub

# Encapsule tout le script dans une fonction pour ne jamais fermer votre terminal en cas d'erreur
synchroniser_portfolio() {
  # Adresse du dépôt distant GitHub
  local REPO_URL="https://github.com/Dryame/yameogo-potfolio.git"
  # Nom exact attendu du fichier téléchargé
  local ZIP_EXACT="idrissa-yaméogo-—-portfolio.zip"
  # Dossier local où sera cloné ou mis à jour le dépôt
  local REPO_DIR="$HOME/yameogo-potfolio"
  # Dossier temporaire pour extraire l'archive sans écraser .git
  local TMP_DIR=""
  # Chemin complet du fichier zip détecté
  local ZIP_PATH=""
  # Branche Git utilisée pour l'envoi
  local BRANCH=""
  # Dossier source contenant les fichiers extraits
  local SRC_DIR=""

  # Crée un dossier temporaire compatible Linux, macOS et Git Bash Windows
  TMP_DIR="$(mktemp -d 2>/dev/null || mktemp -d -t portfolio_sync)"
  if [[ -z "$TMP_DIR" || ! -d "$TMP_DIR" ]]; then
    echo "Erreur : impossible de créer un dossier temporaire."
    return 1
  fi

  # Liste des dossiers où rechercher l'archive téléchargée
  local SEARCH_DIRS=(
    "."
    "$HOME/Téléchargements"
    "$HOME/Downloads"
    "$HOME/Desktop"
    "$HOME/Bureau"
  )

  # Ajoute le dossier Téléchargements Windows si Git Bash est utilisé
  if [[ -n "${USERPROFILE:-}" ]]; then
    SEARCH_DIRS+=("$USERPROFILE/Downloads")
  fi

  # Ajoute les dossiers Téléchargements Windows si WSL est utilisé
  for wsl_dir in /mnt/c/Users/*/Downloads; do
    if [[ -d "$wsl_dir" ]]; then
      SEARCH_DIRS+=("$wsl_dir")
    fi
  done

  echo "[1/5] Recherche de l'archive zip..."

  # Cherche d'abord le fichier avec le nom exact
  for dir in "${SEARCH_DIRS[@]}"; do
    if [[ -f "$dir/$ZIP_EXACT" ]]; then
      ZIP_PATH="$dir/$ZIP_EXACT"
      break
    fi
  done

  # Si le nom exact n'est pas trouvé, cherche un fichier contenant "portfolio" (.zip)
  if [[ -z "$ZIP_PATH" ]]; then
    for dir in "${SEARCH_DIRS[@]}"; do
      [[ -d "$dir" ]] || continue
      local CANDIDATE=""
      CANDIDATE="$(find "$dir" -maxdepth 2 -type f -iname "*portfolio*.zip" 2>/dev/null | head -n 1 || true)"
      if [[ -n "$CANDIDATE" ]]; then
        ZIP_PATH="$CANDIDATE"
        break
      fi
    done
  fi

  # Vérifie qu'une archive a bien été trouvée
  if [[ -z "$ZIP_PATH" ]]; then
    echo "Erreur : fichier '$ZIP_EXACT' introuvable dans Téléchargements, Downloads, Bureau ou le dossier courant."
    rm -rf "$TMP_DIR"
    return 1
  fi

  echo "Archive trouvée : $ZIP_PATH"

  # Vérifie que git est installé sur l'ordinateur
  if ! command -v git >/dev/null 2>&1; then
    echo "Erreur : git n'est pas installé sur cet ordinateur."
    rm -rf "$TMP_DIR"
    return 1
  fi

  echo "[2/5] Extraction de l'archive..."

  # Décompresse le zip avec le premier outil disponible sur le système
  if command -v unzip >/dev/null 2>&1; then
    if ! unzip -q -o "$ZIP_PATH" -d "$TMP_DIR"; then
      echo "Erreur lors de l'extraction avec unzip."
      rm -rf "$TMP_DIR"
      return 1
    fi
  elif command -v tar >/dev/null 2>&1; then
    if ! tar -xf "$ZIP_PATH" -C "$TMP_DIR"; then
      echo "Erreur lors de l'extraction avec tar."
      rm -rf "$TMP_DIR"
      return 1
    fi
  elif command -v powershell.exe >/dev/null 2>&1; then
    local WIN_ZIP="$ZIP_PATH"
    local WIN_TMP="$TMP_DIR"
    if command -v cygpath >/dev/null 2>&1; then
      WIN_ZIP="$(cygpath -w "$ZIP_PATH")"
      WIN_TMP="$(cygpath -w "$TMP_DIR")"
    fi
    if ! powershell.exe -NoProfile -Command "Expand-Archive -LiteralPath '$WIN_ZIP' -DestinationPath '$WIN_TMP' -Force"; then
      echo "Erreur lors de l'extraction avec PowerShell."
      rm -rf "$TMP_DIR"
      return 1
    fi
  elif command -v python3 >/dev/null 2>&1; then
    if ! python3 -m zipfile -e "$ZIP_PATH" "$TMP_DIR"; then
      echo "Erreur lors de l'extraction avec Python."
      rm -rf "$TMP_DIR"
      return 1
    fi
  else
    echo "Erreur : aucun outil d'extraction trouvé (unzip, tar, PowerShell ou python3)."
    rm -rf "$TMP_DIR"
    return 1
  fi

  # Active nullglob temporairement pour inspecter sans erreur les dossiers extraits
  shopt -s nullglob
  local TOP_ITEMS=("$TMP_DIR"/*)
  shopt -u nullglob

  # Détecte si l'archive contient un seul dossier englobant à sa racine
  SRC_DIR="$TMP_DIR"
  if [[ ${#TOP_ITEMS[@]} -eq 1 && -d "${TOP_ITEMS[0]}" ]]; then
    SRC_DIR="${TOP_ITEMS[0]}"
  fi

  echo "[3/5] Préparation du dépôt local ($REPO_DIR)..."

  # Clone le dépôt GitHub s'il n'est pas encore présent localement
  if [[ ! -d "$REPO_DIR/.git" ]]; then
    if ! git clone "$REPO_URL" "$REPO_DIR"; then
      echo "Erreur : impossible de cloner $REPO_URL (vérifiez votre connexion ou vos accès GitHub)."
      rm -rf "$TMP_DIR"
      return 1
    fi
  fi

  # Se place dans le dossier du dépôt local
  if ! cd "$REPO_DIR"; then
    echo "Erreur : impossible d'accéder au dossier $REPO_DIR."
    rm -rf "$TMP_DIR"
    return 1
  fi

  # S'assure que le dépôt distant origin pointe bien vers votre dépôt GitHub
  if git remote get-url origin >/dev/null 2>&1; then
    git remote set-url origin "$REPO_URL"
  else
    git remote add origin "$REPO_URL"
  fi

  # Récupère l'état du dépôt distant sans bloquer si le dépôt est vide
  git fetch origin >/dev/null 2>&1 || true

  # Détecte le nom de la branche locale actuelle ou crée la branche main si le dépôt est vide
  BRANCH="$(git branch --show-current 2>/dev/null || true)"
  if [[ -z "$BRANCH" ]]; then
    BRANCH="main"
    git checkout -b "$BRANCH" >/dev/null 2>&1 || git checkout "$BRANCH" >/dev/null 2>&1 || true
  fi

  # Met à jour la branche locale avant d'appliquer le code du zip si la branche existe sur GitHub
  if git ls-remote --exit-code --heads origin "$BRANCH" >/dev/null 2>&1; then
    if ! git pull --rebase origin "$BRANCH"; then
      echo "Erreur : conflit ou échec lors de la récupération depuis GitHub ($BRANCH)."
      rm -rf "$TMP_DIR"
      return 1
    fi
  fi

  echo "[4/5] Copie des fichiers extraits vers le dépôt..."

  # Remplace les fichiers du dépôt par ceux du zip en conservant uniquement .git
  if command -v rsync >/dev/null 2>&1; then
    rsync -a --delete --exclude='.git' "$SRC_DIR"/ "$REPO_DIR"/
  else
    find "$REPO_DIR" -mindepth 1 -maxdepth 1 ! -name '.git' -exec rm -rf {} +
    cp -a "$SRC_DIR"/. "$REPO_DIR"/
  fi

  # Supprime le dossier temporaire devenu inutile
  rm -rf "$TMP_DIR"

  # Ajoute tous les changements dans l'index Git
  git add -A

  # Vérifie s'il y a des modifications à envoyer sur GitHub
  if [[ -z "$(git status --porcelain)" ]]; then
    echo "Aucune différence détectée : le dépôt GitHub est déjà à jour."
    return 0
  fi

  echo "[5/5] Création du commit et envoi vers GitHub..."

  # Crée le commit avec la date et l'heure
  if ! git commit -m "Synchronisation du portfolio ($(date '+%Y-%m-%d %H:%M'))"; then
    echo "Erreur lors de la création du commit (vérifiez git config user.name et user.email)."
    return 1
  fi

  # Pousse les modifications vers votre dépôt GitHub
  if ! git push -u origin "$BRANCH"; then
    echo "Erreur lors de l'envoi vers GitHub (authentification requise ou refusée)."
    return 1
  fi

  # Affiche la confirmation finale
  echo "Succès : le code a été synchronisé sur $REPO_URL (branche $BRANCH)."
}

# Exécute la fonction sans fermer le terminal appelant
synchroniser_portfolio

# Garde la fenêtre ouverte si le script est lancé par double-clic sur un fichier
if [[ -t 0 && "${BASH_SOURCE[0]:-}" == "${0:-}" ]]; then
  read -r -p "Appuyez sur Entrée pour terminer..."
fi
