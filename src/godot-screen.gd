extends Control
## Hearts, score, keys, time and messages.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

var game = null


func _process(_dt: float) -> void:
	queue_redraw()


func say(at: Vector2, text: String, size_px: int, color := Color.WHITE, align := HORIZONTAL_ALIGNMENT_LEFT, width := -1.0) -> void:
	var f := ThemeDB.fallback_font
	draw_string_outline(f, at, text, align, width, size_px, 18, Color(0, 0, 0, 0.75))
	draw_string(f, at, text, align, width, size_px, color)


func heart(at: Vector2, r: float, color: Color) -> void:
	draw_circle(at + Vector2(-r * 0.48, -r * 0.2), r * 0.55, color)
	draw_circle(at + Vector2(r * 0.48, -r * 0.2), r * 0.55, color)
	draw_colored_polygon(PackedVector2Array([at + Vector2(-r * 0.96, 0.02 * r), at + Vector2(r * 0.96, 0.02 * r), at + Vector2(0, r)]), color)


func _draw() -> void:
	if game == null or game.state == "title" or game.level == null:
		return
	for i in game.lives:
		heart(Vector2(110 + i * 110, 110), 52, Color(0, 0, 0, 0.6))
		heart(Vector2(110 + i * 110, 106), 44, Color("ff4d6d"))
	var edge := 1240.0 if game.get_node("Touch/Buttons").visible else 1000.0          # room for the pause button
	say(Vector2(size.x - edge, 130), str(game.score), 96, Color.WHITE, HORIZONTAL_ALIGNMENT_RIGHT, 920)
	if game.coins_total > 0:
		say(Vector2(size.x - edge, 220), "%d / %d" % [game.coins, game.coins_total], 60, Color("ffd23f"), HORIZONTAL_ALIGNMENT_RIGHT, 920)
	if float(game.opts.get("timeLimit", 0)) > 0:
		say(Vector2(size.x / 2 - 400, 130), game.clock_text(maxf(0, game.time_left)), 90, Color("ff6a5c") if game.time_left < 10 else Color("ffe08a"), HORIZONTAL_ALIGNMENT_CENTER, 800)
	var n := 0
	for k in game.keys:
		n += int(game.keys[k])
	if n > 0:
		say(Vector2(70, 250), "Keys: %d" % n, 60, Color("ffd23f"))
	if game.message_time > 0:
		say(Vector2(200, size.y - 170), game.message, 72, Color(1, 1, 1, minf(1, game.message_time * 2)), HORIZONTAL_ALIGNMENT_CENTER, size.x - 400)
