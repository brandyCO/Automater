#!/usr/bin/env bash
# Puts a run's log and small pictures (540 px wide) into class-qa/runs/<run>/ on this branch (Marwan, 24 Dec 2026: "yes save
# screenshots show me"). In the repo's checkout, GH_TOKEN set: collect.sh RUN [lane...]
set -e; RUN=$1; shift; D=class-qa/runs/$RUN; T=$(mktemp -d)
command -v ffmpeg >/dev/null || { sudo apt-get update -qq; sudo apt-get install -y -qq ffmpeg >/dev/null; }
for id in $(gh api "repos/$GITHUB_REPOSITORY/actions/runs/$RUN/artifacts?per_page=100" --jq '.artifacts[]|select(.name|startswith("class-"))|"\(.id):\(.name)"'); do
  n=${id#*:}; [ $# -gt 0 ] && ! printf '%s\n' "$@" | grep -qx "${n#class-}" && continue
  gh api "repos/$GITHUB_REPOSITORY/actions/artifacts/${id%%:*}/zip" > "$T/$n.zip"; mkdir -p "$T/$n" "$D/$n"; unzip -qo "$T/$n.zip" -d "$T/$n"
  find "$T/$n" -maxdepth 2 \( -name '*.txt' -o -name '*.json' -o -name '*.log' \) -size -400k -exec cp {} "$D/$n/" \;
  for f in "$T/$n"/jpg/*.jpg; do [ -e "$f" ] && ffmpeg -loglevel error -y -i "$f" -vf scale=540:-2 -q:v 4 "$D/$n/$(basename "$f")"; done
done
git config user.name 'github-actions[bot]'; git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add "$D"; git commit -qm "Class QA: pictures of run $RUN" || { echo 'nothing new'; exit 0; }
for i in 1 2 3 4; do git pull -q --rebase && git push -q && exit 0; sleep $((i * 5)); done; exit 1
