extends Node
## Languages: the menus in thirteen languages, and the creator's own words from the studio. Every label and button asks here by itself.
## The choice is kept in user://language.txt. Without one, the language of the computer is used when the game has it.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

class Book extends Translation:
	var own := {}
	var ui := {}
	var seen := {}
	var num := RegEx.create_from_string("\\d+(?:[.:,]\\d+)*")

	func _get_message(src: StringName, _context: StringName) -> StringName:
		var s := str(src)
		if not seen.has(s):
			if seen.size() > 2000:
				seen.clear()
			seen[s] = find(s, 0)
		return StringName(seen[s])

	func exact(x: String) -> String:
		for q in [x, x.left(1).to_lower() + x.substr(1), x.left(1).to_upper() + x.substr(1)]:
			if own.has(q):
				return str(own[q])
			if ui.has(q):
				return str(ui[q])
		return ""

	func find(s: String, deep: int) -> String:
		var t := s.strip_edges()
		if t == "":
			return s
		var v := exact(t)
		if v != "":
			return s.replace(t, v)
		var found := num.search_all(t)
		if found.size() > 0:
			v = exact(num.sub(t, "#", true))
			if v != "":
				for m in found:
					var i := v.find("#")
					if i >= 0:
						v = v.left(i) + m.get_string() + v.substr(i + 1)
				return s.replace(t, v)
		if deep > 3:
			return s
		if t.length() > 1 and t == t.to_upper() and t != t.to_lower():
			for k in own:
				if str(k).to_upper() == t:
					return s.replace(t, str(own[k]).to_upper())
			var low := t.left(1) + t.substr(1).to_lower()
			v = find(low, deep + 1)
			if v != low:
				return s.replace(t, v.to_upper())
		if t.begins_with("You reached ") and ui.has("You reached"):
			return str(ui["You reached"]) + " " + find(t.substr(12), deep + 1)
		for c in ["\n\n", " · ", ": ", ". ", "   ", "  "]:
			var i := t.find(c)
			if i > 0 and i < t.length() - c.length():
				var a := t.left(i)
				var b := t.substr(i + c.length())
				var a2 := find(a, deep + 1)
				var b2 := find(b, deep + 1)
				if a2 != a or b2 != b:
					return s.replace(t, a2 + c + b2)
		return s

var data := {}
var base := "en"
var pick := []
var lang := "en"
var book: Book

func _enter_tree() -> void:
	var j = JSON.parse_string(FileAccess.get_file_as_string("res://languages.json"))
	data = j if j is Dictionary else {}
	base = str(data.get("base", "en"))
	pick = [base]
	for k in data.get("on", []):
		if not pick.has(k):
			pick.append(k)
	var want := FileAccess.get_file_as_string("user://language.txt").strip_edges() if FileAccess.file_exists("user://language.txt") else ""
	wear(want if pick.has(want) else OS.get_locale_language() if pick.has(OS.get_locale_language()) else base)

func wear(k: String) -> void:
	lang = k
	if book:
		TranslationServer.remove_translation(book)
	book = null
	if k != "en" or base != "en":
		book = Book.new()
		book.locale = k
		book.own = data.get("words", {}).get(k, {}) if k != base else {}
		book.ui = data.get("ui", {}).get(k, {})
		TranslationServer.add_translation(book)
	TranslationServer.set_locale(k)

func next() -> void:
	wear(pick[(pick.find(lang) + 1) % pick.size()])
	var f := FileAccess.open("user://language.txt", FileAccess.WRITE)
	if f:
		f.store_string(lang)

func title() -> String:
	return str(data.get("names", {}).get(lang, lang))
