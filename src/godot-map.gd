extends Control
## The world map between levels: pick where to go.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

var game = null
var at := 0
var picture: Texture2D = null


func round_box(fill: Color) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = fill
	s.border_color = Color(0.08, 0.07, 0.12)
	s.set_border_width_all(12)
	s.set_corner_radius_all(95)
	return s


func spot(i: int) -> Vector2:
	var ids: Array = game.data.get("ids", [])
	for q in game.data.map.nodes:
		if i < ids.size() and str(q.id) == str(ids[i]):
			return Vector2(float(q.x) * size.x, float(q.y) * size.y)
	var n: int = game.data.levels.size()
	var per := maxi(3, ceili(sqrt(n * 1.8)))
	var row := i / per
	var rows := ceili(n / float(per))
	var col := per - 1 - i % per if row % 2 else i % per
	return Vector2((0.1 + 0.8 * (col / float(per - 1) if per > 1 else 0.5)) * size.x, ((0.22 + 0.5 * row / float(rows - 1) + (0.05 if col % 2 else 0.0)) if rows > 1 else 0.45 + (0.1 if col % 2 else -0.04)) * size.y)


func is_open(i: int) -> bool:
	return i <= int(game.saved.get("done", 0)) or game.saved.get("open", {}).has(str(i))


func open_map(i: int) -> void:
	at = i
	visible = true
	for c in get_children():
		remove_child(c)
		c.queue_free()
	var first: Button = null
	for k in game.data.levels.size():
		if game.data.map.get("hidden", []).has(float(k)) and not is_open(k):
			continue
		var b := Button.new()
		b.text = str(k + 1)
		b.tooltip_text = str(game.data.names[k])
		b.custom_minimum_size = Vector2(190, 190)
		b.size = b.custom_minimum_size
		b.position = spot(k) - b.size / 2.0
		b.disabled = not is_open(k)
		b.add_theme_font_size_override("font_size", 90)
		var done: bool = k < int(game.saved.get("done", 0))
		b.add_theme_stylebox_override("normal", round_box(Color("ffd23f") if done else Color("fff6dc")))
		b.add_theme_stylebox_override("hover", round_box(Color("ffe27a")))
		b.add_theme_stylebox_override("pressed", round_box(Color("f2b233")))
		b.add_theme_stylebox_override("focus", round_box(Color("7fe0ff")))
		b.add_theme_stylebox_override("disabled", round_box(Color("6b6f78")))
		for w in ["font_color", "font_hover_color", "font_pressed_color", "font_focus_color"]:
			b.add_theme_color_override(w, Color(0.08, 0.07, 0.12))
		b.add_theme_color_override("font_disabled_color", Color(0.2, 0.2, 0.24))
		b.pressed.connect(func(): visible = false; game.start(k, false))
		add_child(b)
		if not b.disabled and (first == null or k == at):
			first = b
	if first:
		first.grab_focus.call_deferred()
	queue_redraw()


func _draw() -> void:
	draw_rect(Rect2(Vector2.ZERO, size), Color(0.05, 0.055, 0.07))
	if game.data.map.get("art", "") != "":
		if picture == null:
			picture = load("res://" + str(game.data.map.art))
		draw_texture_rect(picture, Rect2(Vector2.ZERO, size), false)
	for k in range(1, game.data.levels.size()):
		if game.data.map.get("hidden", []).has(float(k)):
			continue
		draw_line(spot(k - 1), spot(k), Color(0.08, 0.07, 0.12, 0.6), 40)
		draw_line(spot(k - 1), spot(k), Color("ffe9b0") if is_open(k) else Color(1, 1, 1, 0.5), 20)
	var f := ThemeDB.fallback_font
	draw_string_outline(f, Vector2(120, size.y - 90), "%d. %s" % [at + 1, tr(game.data.names[at])], HORIZONTAL_ALIGNMENT_LEFT, -1, 90, 20, Color(0, 0, 0, 0.8))
	draw_string(f, Vector2(120, size.y - 90), "%d. %s" % [at + 1, tr(game.data.names[at])], HORIZONTAL_ALIGNMENT_LEFT, -1, 90)


func _process(_dt: float) -> void:
	if not visible:
		return
	for c in get_children():
		if c is Button and c.has_focus() and int(c.text) - 1 != at:
			at = int(c.text) - 1
			queue_redraw()
