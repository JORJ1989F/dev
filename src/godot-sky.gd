extends Control
## The backdrop: a still picture with layers in front that drift as the camera moves.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

var game = null


func _process(_dt: float) -> void:
	queue_redraw()


func _draw() -> void:
	if game == null or game.level == null:
		return
	var level = game.level
	self_modulate = Color(str(level.options.light)) if str(level.options.get("light", "")) != "" else Color.WHITE
	if game.comfort and game.comfort.contrast:
		self_modulate = self_modulate.darkened(0.68)
	if level.backdrop:
		draw_texture_rect(level.backdrop, Rect2(Vector2.ZERO, size), false)
	var view: Rect2 = game.view_box()
	for i in level.layer_art.size():
		var q: Array = level.layer_info[i]          # how fast it drifts, where it sits
		var at := Vector2(float(q[1]) - view.position.x * float(q[0]), float(q[2]) - (view.position.y - float(level.options.get("start_y", 0))) * 0.06 * float(q[3]))
		if q.size() > 4:                                # a picture layer that goes on for ever
			var w := float(q[4])
			var h := float(q[5])
			if at.y > size.y or at.y + h < 0.0:
				continue
			if int(q[6]) == 1:
				at.x = fposmod(at.x, w) - w
			while at.x < size.x:
				draw_texture_rect(level.layer_art[i], Rect2(at, Vector2(w + 1.0, h)), false, Color(1, 1, 1, float(q[7])))
				if int(q[6]) != 1:
					break
				at.x += w
			continue
		if at.x < size.x and at.x + level.layer_art[i].get_width() > 0:
			draw_texture(level.layer_art[i], at)
