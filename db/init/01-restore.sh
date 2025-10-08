#!/usr/bin/env bash
set -e

echo "Restoring database from readify-2025_10_08_15_27_59-dump.sql..."

# Dùng psql để import trực tiếp file .sql
psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f /docker-entrypoint-initdb.d/readify-2025_10_08_15_27_59-dump.sql

echo "✅ Restore completed."
