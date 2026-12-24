#!/usr/bin/env bash
# A throwaway Postgres (port 5499, socket in /tmp) with the app's migrations in the template database `base`.
set -euo pipefail
APP=$1; HERE=$(cd "$(dirname "$0")" && pwd); B=$(ls -d /usr/lib/postgresql/*/bin | sort -V | tail -1); D=${2:-/tmp/classdb}
rm -rf "$D"; "$B/initdb" -D "$D" -U postgres -A trust >/dev/null
"$B/pg_ctl" -D "$D" -o "-p ${PGPORT_QA:-5499} -k /tmp -c listen_addresses= -c fsync=off -c max_locks_per_transaction=256" -w -l "$D.log" start >/dev/null
P="psql -h /tmp -p ${PGPORT_QA:-5499} -U postgres -v ON_ERROR_STOP=1 -q"
$P -c 'create database base'; $P -d base -f "$HERE/shim.sql"
for f in "$APP"/supabase/migrations/*.sql; do $P -d base -f "$f" >"$D.out" 2>&1 || { echo "FAIL $(basename "$f")"; grep -m3 ERROR "$D.out"; exit 1; }; done
echo "base ready: $(ls "$APP"/supabase/migrations/*.sql | wc -l) migrations"
