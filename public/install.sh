#!/usr/bin/env bash
# skills.ws installer — install agent skills from Commit Media
# Download and inspect this script, then run: bash install.sh --skill seo-geo
set -euo pipefail

GREEN='\033[0;32m'
DIM='\033[2m'
RESET='\033[0m'
BOLD='\033[1m'

# Detect target directory
detect_target() {
  local candidate
  for candidate in .claude/skills .cursor/skills .agents/skills skills "$HOME/.claude/skills" "$HOME/.cursor/skills" "$HOME/.agents/skills" "$HOME/.openclaw/skills"; do
    if [[ -d "$candidate" ]]; then echo "$candidate"; return; fi
  done
  echo "$HOME/.agents/skills"
}

TARGET_DIR=$(detect_target)
SPECIFIC_SKILL=""

# Parse args
while [[ $# -gt 0 ]]; do
  case $1 in
    --skill)
      if [[ $# -lt 2 ]]; then echo "Error: --skill requires a value"; exit 1; fi
      if [[ ! "$2" =~ ^[a-z0-9][a-z0-9-]*$ ]]; then
        echo "Error: invalid skill name." >&2
        exit 1
      fi
      SPECIFIC_SKILL="$2"
      shift 2
      ;;
    --dir)
      if [[ $# -lt 2 ]]; then echo "Error: --dir requires a value"; exit 1; fi
      if [[ -z "$2" || "$2" == /* || "$2" == *..* || "$2" == -* ]]; then
        echo "Error: --dir must be a relative path without '..' components."
        exit 1
      fi
      TARGET_DIR="$2"
      shift 2
      ;;
    *)
      echo "Error: Unknown argument '$1'. Valid options: --skill <name>, --dir <path>"
      exit 1
      ;;
  esac
done

echo -e "${GREEN}${BOLD}skills.ws${RESET} — installing agent skills"
echo -e "${DIM}Target: ${TARGET_DIR}${RESET}"
echo ""

# Fetch one revision so every entry point and its references come from the same tree.
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
curl --proto '=https' -fsSL "https://codeload.github.com/san-npm/skills-ws/tar.gz/refs/heads/main" -o "$stage/source.tar.gz"
tar -xzf "$stage/source.tar.gz" -C "$stage" skills-ws-main/skills
bundles="$stage/skills-ws-main/skills"
skills=("$bundles"/*)
if [[ -n "$SPECIFIC_SKILL" ]]; then skills=("$bundles/$SPECIFIC_SKILL"); fi

# Validate parents under the chosen project or home before creating directories.
ensure_dir() {
  local dir=$1
  case "$dir" in .|"$HOME") return ;; esac
  if [[ -L "$dir" || ( -e "$dir" && ! -d "$dir" ) ]]; then
    echo "Error: expected a directory at $dir" >&2
    return 1
  fi
  local parent
  parent=$(dirname "$dir")
  if [[ "$parent" != "$dir" ]]; then ensure_dir "$parent"; fi
  mkdir -p "$dir"
}

installed=0
for src in "${skills[@]}"; do
  name=${src##*/}
  dest="$TARGET_DIR/$name"
  if [[ ! "$name" =~ ^[a-z0-9][a-z0-9-]*$ || ! -f "$src/SKILL.md" ]]; then
    echo "Error: missing or invalid skill: $name" >&2
    exit 1
  fi
  ensure_dir "$TARGET_DIR"
  if [[ -L "$dest" || ( -e "$dest" && ! -d "$dest" ) ]]; then
    echo "Error: expected a skill directory at $dest" >&2
    exit 1
  fi
  while IFS= read -r -d '' entry; do
    target="$dest/${entry#"$src"/}"
    if [[ -L "$entry" || -L "$target" || ( -e "$target" && ( ( -d "$entry" && ! -d "$target" ) || ( -f "$entry" && ! -f "$target" ) ) ) ]]; then
      echo "Error: conflicting skill resource at $target" >&2
      exit 1
    fi
  done < <(find "$src" -mindepth 1 -print0)
  mkdir -p "$dest"
  while IFS= read -r -d '' entry; do
    target="$dest/${entry#"$src"/}"
    mkdir -p "$(dirname "$target")"
    staged=$(mktemp "$dest/.skills-ws-XXXXXX")
    if ! cp -p "$entry" "$staged" || ! mv -f "$staged" "$target"; then
      rm -f "$staged"
      exit 1
    fi
  done < <(find "$src" -type f ! -path "$src/SKILL.md" -print0; printf '%s\0' "$src/SKILL.md")
  installed=$((installed + 1))
done
echo "Installed $installed skill(s) to $TARGET_DIR"
