#!/usr/bin/env bash
# Puts one lane's results (small pictures, short clips, logs) into family-qa/results/{lane} on this branch, where they can
# be read. usage: publish.sh DIR LANE BRANCH   (needs GH_TOKEN with contents: write)
set -e
DIR=$(realpath "$1"); LANE=$2; BRANCH=$3
command -v ffmpeg >/dev/null || { sudo apt-get update -qq; sudo apt-get install -y -qq ffmpeg >/dev/null; }
T=$(mktemp -d); mkdir -p "$T/pics" "$T/clips"
for f in "$DIR"/jpg/*.jpg "$DIR"/shots/*.png; do [ -e "$f" ] && ffmpeg -nostdin -loglevel error -y -i "$f" -vf scale=600:-2 -q:v 4 "$T/pics/$(basename "${f%.*}").jpg"; done
for f in "$DIR"/clips/*.mp4; do [ -e "$f" ] && ffmpeg -nostdin -loglevel error -y -i "$f" -vf scale=540:-2 -c:v libx264 -crf 26 -preset fast -an "$T/clips/$(basename "$f")" || true; done
cp "$DIR"/log.txt "$DIR"/errors.txt "$DIR"/crashes.txt "$DIR"/logcat.txt "$T/" 2>/dev/null || true
R=$(mktemp -d); git clone -q --depth 1 --branch "$BRANCH" "https://x-access-token:$GH_TOKEN@github.com/$GITHUB_REPOSITORY" "$R"; cd "$R"
git config user.name family-qa; git config user.email actions@users.noreply.github.com
for i in 1 2 3 4 5 6 7 8; do
  rm -rf "family-qa/results/$LANE"; mkdir -p family-qa/results; cp -r "$T" "family-qa/results/$LANE"; chmod -R a+rX family-qa/results
  git add -A family-qa/results; git commit -qm "Family QA results: $LANE" || true
  git push -q origin "HEAD:$BRANCH" && exit 0
  sleep $((RANDOM % 6 + 2)); git fetch -q --depth 1 origin "$BRANCH"; git reset -q --hard FETCH_HEAD
done
exit 1
