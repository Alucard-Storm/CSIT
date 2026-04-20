#!/bin/bash

USERNAME="Alucard-Storm"

# Fetch repo list → filter → clone
curl -s "https://api.github.com/users/$USERNAME/repos?per_page=100" |
jq -r '.[].clone_url' |
grep "CSIT_" |
while read repo; do
    echo "Cloning $repo ..."
    git clone "$repo"
done
