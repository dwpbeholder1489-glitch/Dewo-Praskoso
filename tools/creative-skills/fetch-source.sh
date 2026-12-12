#!/usr/bin/env bash
# Fetch only a pinned, allowlisted upstream repository into an external cache.
# No package installs, upstream scripts, analytics, or paid requests.
set -euo pipefail
if [[ $# -ne 1 ]]; then printf 'Usage: %s <skill-id>\n' "$0" >&2; exit 2; fi
id="$1"
case "$id" in
  fluid-simulation) source_repo='PavelDoGreat/WebGL-Fluid-Simulation'; commit='a2d292931f19d9b3b9f564e23e6c32729d2121c3' ;;
  sakuga-vfx) source_repo='finktheartist/sakuga-vfx'; commit='7528b254aad27dbb60273ad37961457139da6680' ;;
  particle-effects) source_repo='Alchemist0823/three.quarks'; commit='9d0445c5949c7da570f412ad7007efecd0357886' ;;
  sprite-stacking) source_repo='danielwh2/sprite-stacking'; commit='9cdad390731c235c1fab6f743f5e1c0d6647e23d' ;;
  line-art-animation) source_repo='JDhruv14/line-art-animation'; commit='f9be468823ce9efa763be038dca1a90077d2404e' ;;
  anidoodle) source_repo='alexgreensh/anidoodle'; commit='4c782c89199ed27ab6394b9b1a744eb61e9fc159' ;;
  motion-styles) source_repo='Vincentwei1021/mg-styles-15'; commit='16afcb761f071b735852cdbb7de1231239123766' ;;
  cinetic) source_repo='Leonxlnx/cinetic'; commit='95252313ff821e8c450455e13bdf013acb557369' ;;
  manim) source_repo='ManimCommunity/manim'; commit='637c86fd63af247eee6adde55fb9280a8e2ac422' ;;
  motion-canvas) source_repo='motion-canvas/motion-canvas'; commit='7b91435c301d530351dcf5ebb91dd139c002e405' ;;
  babylon-3d) source_repo='BabylonJS/Babylon.js'; commit='2c3be5fdd7b47864b5ac148acca262d921c07065' ;;
  three-3d) source_repo='mrdoob/three.js'; commit='ab9d9c0d294a0c6dcd615af0fa552e56b60fc717' ;;
  hyperframes) source_repo='heygen-com/hyperframes'; commit='3069f96df02f9edb341619387c39e9876accb265' ;;
  audio-reactive) printf 'Hydra uses AGPL-3.0; review obligations and obtain owner approval before fetching.\n' >&2; exit 3 ;;
  *) printf 'Unknown skill: %s\n' "$id" >&2; exit 2 ;;
esac
cache="${XDG_CACHE_HOME:-$HOME/.cache}/dewo-creative-skills"
mkdir -p -- "$cache"
target="$cache/$id-$commit"
if [[ -e "$target" ]]; then
  [[ -d "$target/.git" ]] && [[ "$(git -C "$target" rev-parse HEAD)" == "$commit" ]] && [[ -z "$(git -C "$target" status --porcelain)" ]] || { printf 'Cache exists but is not a clean checkout of pinned commit: %s\n' "$target" >&2; exit 4; }
  printf '%s\n' "$target"; exit 0
fi
tmp="$(mktemp -d "$cache/.fetch-$id.XXXXXXXX")"
trap 'rm -rf -- "$tmp"' EXIT
git -C "$tmp" init -q
git -C "$tmp" -c core.hooksPath=/dev/null -c protocol.file.allow=never fetch --depth=1 "https://github.com/$source_repo.git" "$commit"
git -C "$tmp" -c core.hooksPath=/dev/null -c filter.lfs.smudge= -c filter.lfs.required=false checkout --detach --quiet FETCH_HEAD
[[ "$(git -C "$tmp" rev-parse HEAD)" == "$commit" ]]
# Do not overwrite an existing checkout if another fetch completed.
mv -T --no-clobber -- "$tmp" "$target"
[[ ! -e "$tmp" ]] || { printf 'Concurrent fetch: retry to verify cache.\n' >&2; exit 4; }
printf '%s\n' "$target"
