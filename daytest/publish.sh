#!/usr/bin/env bash
# Puts out/<part>/ on the branch char-videos as runs/daytest-<run>/<part>/ (two jobs push: retries with a rebase).
PART=$1; RUN=$2; SHA=$3
[ -d "out/$PART" ] || exit 0
R=https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}
cd /tmp
if ! git clone -q --depth 1 --branch char-videos "$R" res 2>/dev/null; then
  rm -rf res; mkdir res; cd res; git init -q; git checkout -q --orphan char-videos; git remote add origin "$R"; cd ..
fi
cd res; D=runs/daytest-$RUN/$PART; mkdir -p "$D"
cp -r "$GITHUB_WORKSPACE/out/$PART/." "$D/"
echo "app $SHA" > "$D/APP_COMMIT"
git config user.name "daytest"; git config user.email "daytest@users.noreply.github.com"
git add -A && git commit -qm "Everyday stills route run $RUN $PART (app $SHA)"
for i in 1 2 3 4 5; do git push -q origin HEAD:char-videos && break; git pull -q --rebase origin char-videos; sleep 3; done
