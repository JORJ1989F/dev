extends Control
## Conversations: a portrait, words that type themselves, and answers to pick. The level waits meanwhile.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

var game = null
var who = null                                          ## the piece that speaks
var lines := []
var at := 0
var shown := 0.0
var face := TextureRect.new()
var name_tag := Label.new()
var words := Label.new()
var answers := HBoxContainer.new()
var open := false


func _ready() -> void:
	set_anchors_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	visible = false
	var back := ColorRect.new()
	back.color = Color(0.05, 0.055, 0.07, 0.93)
	back.position = Vector2(420, 1480)
	back.size = Vector2(3000, 600)
	add_child(back)
	var bar := ColorRect.new()
	bar.color = Color(str(game.data.get("accent", "#f2b233")))
	bar.size = Vector2(3000, 14)
	back.add_child(bar)
	face.position = Vector2(50, 80)
	face.size = Vector2(440, 440)
	face.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	face.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	back.add_child(face)
	name_tag.position = Vector2(540, 40)
	name_tag.add_theme_font_size_override("font_size", 72)
	name_tag.add_theme_color_override("font_color", bar.color)
	back.add_child(name_tag)
	words.position = Vector2(540, 140)
	words.size = Vector2(2400, 260)
	words.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	var look = game.data.get("talkbox")
	if look is Dictionary:                               # the box in the style of the game
		back.color = Color(0, 0, 0, 0)
		bar.visible = false
		var pic := TextureRect.new()
		pic.texture = load("res://" + str(look.f))
		pic.position = Vector2(-float(look.m), -float(look.m))
		pic.show_behind_parent = true
		back.add_child(pic)
		name_tag.add_theme_color_override("font_color", Color(str(look.ink)))
		words.add_theme_color_override("font_color", Color(str(look.ink)))
		if str(look.get("font", "")) != "":
			words.add_theme_font_override("font", load("res://" + str(look.font)))
			name_tag.add_theme_font_override("font", load("res://" + str(look.font)))
	words.add_theme_font_size_override("font_size", int(68 * float(game.data.get("hud", {}).get("text", 1))))
	back.add_child(words)
	answers.position = Vector2(540, 440)
	answers.add_theme_constant_override("separation", 30)
	back.add_child(answers)


func begin(e, list: Array) -> void:
	who = e
	lines = list
	at = 0
	open = true
	visible = true
	_line()


func _line() -> void:
	if at >= lines.size():
		finish()
		return
	var l: Dictionary = lines[at]
	shown = 0.0
	name_tag.text = str(l.get("w", ""))
	words.text = tr(str(l.get("t", "")))
	words.visible_characters = 0
	for c in answers.get_children():
		answers.remove_child(c)
		c.queue_free()
	var faces: Dictionary = game.data.get("faces", {})
	var me := str(l.get("w", "")).to_lower() in ["you", "me", "hero"]
	var key := str(l.get("a", ""))
	if key == "":
		key = str(game.R.player.o.a) if me else str(who.o.a)
	face.texture = load("res://" + str(faces[key])) if faces.has(key) else null
	face.flip_h = not me
	_does(l)


func _does(l: Dictionary) -> void:
	var R = game.R
	if str(l.get("count", "")) != "":
		R.addCount(str(l.count), float(l.get("by", 1)), who.x, who.y)
	if str(l.get("on", "")) != "":
		R.coinChan[str(l.on)] = true
	if str(l.get("give", "")) not in ["", "none"]:
		R.give(str(l.give), who)
	if str(l.get("quest", "")) != "":
		R.startQuest(str(l.quest))


func _process(dt: float) -> void:
	if not open:
		return
	shown += dt * 55.0
	words.visible_characters = int(shown)
	if shown >= words.text.length() and answers.get_child_count() == 0:
		words.visible_characters = -1
		var l: Dictionary = lines[at]
		var list: Array = l.get("c", [])
		if list.is_empty():
			list = [{"t": "Bye" if str(l.get("go", "")) == "end" or (str(l.get("go", "")) == "" and at >= lines.size() - 1) else "Next", "go": l.get("go", ""), "plain": true}]
		for q in list:
			var b := Button.new()
			b.text = str(q.get("t", "Next"))
			b.add_theme_font_size_override("font_size", 58)
			b.custom_minimum_size = Vector2(280, 110)
			b.pressed.connect(_pick.bind(q))
			answers.add_child(b)
		(answers.get_child(0) as Button).grab_focus.call_deferred()


## Jump or fire shows the whole line first.
func hurry() -> void:
	if shown < words.text.length():
		shown = 99999.0


func _pick(q: Dictionary) -> void:
	game.snd.fx("menu")
	if not q.get("plain", false):
		_does(q)
	var go := str(q.get("go", "")) if q.get("go") != null else ""
	if go == "end":
		finish()
		return
	at = int(float(go)) - 1 if go.is_valid_float() else at + 1
	_line()


func finish() -> void:
	open = false
	visible = false
	if who and str(who.p.get("gift", "none")) != "none" and who.p.get("gift") != null and not who.gave:
		who.gave = true
		game.R.give(str(who.p.gift), who)
	if game.R.player:
		game.R.player.sincePress = 9.0
