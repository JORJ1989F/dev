#!/bin/sh
# Joins the source parts into one self-contained page. No bundling or minifying.
set -e
cd "$(dirname "$0")"
{
  cat src/head.html
  printf '<script id="gds-runtime">\n'
  cat src/runtime-art.js src/runtime-art2.js
  for f in src/runtime-art[3-9]*.js; do [ -f "$f" ] && cat "$f"; done
  cat src/runtime-data.js
  for f in src/runtime-data[2-9]*.js; do [ -f "$f" ] && cat "$f"; done
  cat src/runtime-play.js src/runtime-tail.js
  printf '</script>\n'
  for f in src/godot-*.gd; do n=$(basename "$f" .gd); printf '<script type="text/plain" id="%s">\n' "$n"; cat "$f"; printf '</script>\n'; done
  printf '<script id="gds-editor">\n'
  cat src/editor.js
  for f in src/editor-more*.js; do [ -f "$f" ] && cat "$f"; done
  cat src/editor-tail.js
  printf '</script>\n</body>\n</html>\n'
} | sed "s/@BUILD@/$(cat src/version.txt)/" > index.html
wc -c index.html
