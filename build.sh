#!/bin/sh
# Joins the source parts into one self-contained page. No bundling or minifying.
set -e
cd "$(dirname "$0")"
{
  cat src/head.html
  printf '<script id="gds-runtime">\n'
  cat src/runtime-art.js src/runtime-game.js
  printf '</script>\n<script id="gds-editor">\n'
  cat src/editor.js
  printf '</script>\n</body>\n</html>\n'
} > index.html
wc -c index.html
