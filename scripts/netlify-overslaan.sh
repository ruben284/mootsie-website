#!/usr/bin/env bash
# Netlify 'ignore'-script: exit 0 = build overslaan, exit 1 = bouwen.
# Elke build kost 15 credits (gratis plan: 300/maand), dus we bouwen alleen als het nodig is.
# Builds via de build hook (knop "Site publiceren" in Pages CMS) negeren dit script altijd.

# 1. Opslaan in Pages CMS: niet bouwen; publiceren gaat via de knop of 's nachts.
if git log -1 --pretty=%s | grep -q '(via Pages CMS)$'; then
  echo "Opslag via Pages CMS: build overgeslagen (publiceren via de knop of 's nachts)."
  exit 0
fi

# 2. Alleen bestanden gewijzigd die niets aan de site veranderen: niet bouwen.
if [ -n "$CACHED_COMMIT_REF" ] && git cat-file -e "$CACHED_COMMIT_REF^{commit}" 2>/dev/null; then
  gewijzigd=$(git diff --name-only "$CACHED_COMMIT_REF" "$COMMIT_REF")
  if [ -n "$gewijzigd" ] && ! echo "$gewijzigd" | grep -qvE '^(\.pages\.yml|README\.md|\.github/)'; then
    echo "Alleen CMS-configuratie/documentatie gewijzigd: build overgeslagen."
    exit 0
  fi
fi

exit 1
