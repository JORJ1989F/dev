extends Node2D
## Shots, sparks and score pops, drawn over the level.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

var game = null


func _process(_dt: float) -> void:
	queue_redraw()


func _draw() -> void:
	if game == null:
		return
	for s in game.sparks:
		var c: Color = s.color
		c.a = clampf(s.life * 2, 0, 1)
		draw_rect(Rect2(s.pos - Vector2.ONE * s.size / 2, Vector2.ONE * s.size), c)
	for s in game.shots:
		draw_circle(s.pos, 24, Color("ff6a3c") if s.foe else Color("ffe08a"))
		draw_circle(s.pos, 13, Color.WHITE)
	if game.shield and game.player:
		draw_arc(game.player.position, 110, 0, TAU, 40, Color(0.25, 0.62, 1, 0.8), 10)
	for q in game.pops:
		draw_string_outline(ThemeDB.fallback_font, q.pos - Vector2(200, 0), q.text, HORIZONTAL_ALIGNMENT_CENTER, 400, 54, 14, Color(0, 0, 0, 0.7))
		draw_string(ThemeDB.fallback_font, q.pos - Vector2(200, 0), q.text, HORIZONTAL_ALIGNMENT_CENTER, 400, 54, Color(1, 0.88, 0.54, minf(1, q.life * 2)))
