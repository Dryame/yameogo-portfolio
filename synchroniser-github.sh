#!/usr/bin/env bash
# Script pour localiser le zip du portfolio et synchroniser avec Dryame/yameogo-portfolio

# Encapsule tout le script dans une fonction pour ne jamais fermer votre terminal en cas d'erreur
synchroniser_portfolio() {
  # Adresse exacte du dépôt GitHub existant
  local REPO_URL="https://github.com/Dryame/yameogo-portfolio.git"
  # Nom exact attendu de l'archive téléchargée
  local ZIP_EXACT="idrissa-yaméogo-—-portfolio.zip"
  # Dossier local où sera cloné ou mis à jour le dépôt
  local REPO_DIR="$HOME/yameogo-portfolio"
  # Dossier temporaire pour extraire l'archive sans écraser .git
  local TMP_DIR=""
  # Chemin complet du fichier zip trouvé
  local ZIP_PATH=""
  # Nom de la branche principale distante détectée automatiquement
  local BRANCH=""
  # Dossier source des fichiers extraits
  local SRC_DIR=""

  # Crée un dossier temporaire compatible Linux, macOS, WSL et Git Bash
  TMP_DIR="$(mktemp -d 2>/dev/null || mktemp -d -t portfolio_sync)"
  if [[ -z "$TMP_DIR" || ! -d "$TMP_DIR" ]]; then
    echo "Erreur : impossible de créer un dossier temporaire."
    return 1
  fi

  # Liste des emplacements courants où chercher le fichier téléchargé
  local SEARCH_DIRS=(
    "."
    "$HOME/Téléchargements"
    "$HOME/Downloads"
    "$HOME/Desktop"
    "$HOME/Bureau"
  )

  # Ajoute le dossier Downloads Windows sous Git Bash
  if [[ -n "${USERPROFILE:-}" ]]; then
    SEARCH_DIRS+=("$USERPROFILE/Downloads")
  fi

  # Ajoute les dossiers Downloads Windows sous WSL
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

  # Si le nom exact n'est pas trouvé, cherche le fichier le plus récent contenant "portfolio"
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

  # Arrête proprement si aucune archive n'est trouvée
  if [[ -z "$ZIP_PATH" ]]; then
    echo "Erreur : fichier '$ZIP_EXACT' introuvable dans Downloads, Téléchargements ou le dossier courant."
    rm -rf "$TMP_DIR"
    return 1
  fi

  echo "Archive trouvée : $ZIP_PATH"

  # Vérifie que git est installé sur la machine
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

  # Active nullglob temporairement pour inspecter le contenu extrait sans erreur
  shopt -s nullglob
  local TOP_ITEMS=("$TMP_DIR"/*)
  shopt -u nullglob

  # Détecte si l'archive contient un unique dossier englobant à sa racine
  SRC_DIR="$TMP_DIR"
  if [[ ${#TOP_ITEMS[@]} -eq 1 && -d "${TOP_ITEMS[0]}" ]]; then
    SRC_DIR="${TOP_ITEMS[0]}"
  fi

  echo "[3/5] Synchronisation avec le dépôt existant ($REPO_DIR)..."

  # Clone le dépôt s'il n'existe pas encore localement
  if [[ ! -d "$REPO_DIR/.git" ]]; then
    if ! git clone "$REPO_URL" "$REPO_DIR"; then
      echo "Erreur : impossible de cloner $REPO_URL."
      rm -rf "$TMP_DIR"
      return 1
    fi
  fi

  # Entre dans le dossier du dépôt Git local
  if ! cd "$REPO_DIR"; then
    echo "Erreur : impossible d'accéder à $REPO_DIR."
    rm -rf "$TMP_DIR"
    return 1
  fi

  # S'assure que origin pointe vers yameogo-portfolio
  if git remote get-url origin >/dev/null 2>&1; then
    git remote set-url origin "$REPO_URL"
  else
    git remote add origin "$REPO_URL"
  fi

  # Récupère les dernières branches et commits depuis GitHub
  if ! git fetch origin; then
    echo "Erreur : impossible de contacter $REPO_URL."
    rm -rf "$TMP_DIR"
    return 1
  fi

  # Détecte automatiquement le vrai nom de la branche par défaut sur GitHub (ex : main ou principal)
  BRANCH="$(git ls-remote --symref origin HEAD 2>/dev/null | awk '/^ref:/ {sub("refs/heads/", "", $2); print $2; exit}')"
  if [[ -z "$BRANCH" ]]; then
    BRANCH="$(git branch --show-current 2>/dev/null || true)"
  fi
  if [[ -z "$BRANCH" ]]; then
    BRANCH="main"
  fi

  # Se place sur la branche détectée et la met à jour avec les derniers commits distants
  if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
    git checkout "$BRANCH" >/dev/null 2>&1
  else
    git checkout -b "$BRANCH" "origin/$BRANCH" >/dev/null 2>&1 || git checkout -b "$BRANCH"
  fi

  # Aligne exactement la branche locale sur origin/$BRANCH pour éviter tout conflit avant copie
  git reset --hard "origin/$BRANCH" >/dev/null 2>&1 || true

  echo "[4/5] Remplacement des fichiers tout en conservant .git et la licence..."

  # Synchronise les fichiers extraits du zip tout en conservant .git et LICENCE
  if command -v rsync >/dev/null 2>&1; then
    rsync -a --delete --exclude='.git' --exclude='LICENCE' --exclude='LICENSE' "$SRC_DIR"/ "$REPO_DIR"/
  else
    find "$REPO_DIR" -mindepth 1 -maxdepth 1 ! -name '.git' ! -name 'LICENCE' ! -name 'LICENSE' -exec rm -rf {} +
    cp -a "$SRC_DIR"/. "$REPO_DIR"/
  fi

  # Nettoie le dossier temporaire
  rm -rf "$TMP_DIR"

  # Indexe toutes les modifications (ajouts, mises à jour, suppressions d'anciens fichiers)
  git add -A

  # Vérifie s'il existe des différences par rapport aux 5 commits existants
  if [[ -z "$(git status --porcelain)" ]]; then
    echo "Aucune différence détectée : le dépôt GitHub est déjà synchronisé."
    return 0
  fi

  echo "[5/5] Création du commit et envoi sur GitHub ($BRANCH)..."

  # Enregistre le commit de mise à jour
  if ! git commit -m "Mise à jour du portfolio ($(date '+%Y-%m-%d %H:%M'))"; then
    echo "Erreur lors du commit (vérifiez git config user.name et user.email)."
    return 1
  fi

  # Envoie le nouveau commit vers la branche distante sur GitHub
  if ! git push -u origin "$BRANCH"; then
    echo "Erreur lors du push vers GitHub (vérifiez votre authentification)."
    return 1
  fi

  # Confirme la synchronisation et l'URL de déploiement GitHub Pages
  echo "Succès : dépôt $REPO_URL ($BRANCH) mis à jour."
  echo "Déploiement automatique disponible sur : https://dryame.github.io/yameogo-portfolio/"
}

# Exécute la fonction sans fermer votre terminal
synchroniser_portfolio

# Garde la fenêtre ouverte si le script est exécuté directement comme fichier
if [[ -t 0 && "${BASH_SOURCE[0]:-}" == "${0:-}" ]]; then
  read -r -p "Appuyez sur Entrée pour terminer..."
fi
