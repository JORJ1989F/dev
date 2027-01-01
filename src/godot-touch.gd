extends Control
## A stick on the left and buttons on the right. They appear at the first touch.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

var game = null
var stick := -1
var centre := Vector2.ZERO
var knob := Vector2.ZERO
var down := {}
var seen := false


func buttons() -> Array:
	var list := []
	var b := size
	if game.side:
		list.append(["jump", "JUMP", b - Vector2(260, 260), 190.0])
	if game.can_act("fire"):
		list.append(["fire", "FIRE", b - Vector2(700, 230) if game.side else b - Vector2(260, 260), 170.0])
	if game.can_act("dash"):
		list.append(["dash", "DASH", b - Vector2(480, 640), 150.0])
	return list


func _input(e: InputEvent) -> void:
	if game == null or not (e is InputEventScreenTouch or e is InputEventScreenDrag):
		return
	seen = true
	if game.state != "play":
		release()
		return
	var at: Vector2 = e.position * size / get_viewport_rect().size
	if e is InputEventScreenDrag:
		if e.index == stick:
			steer(at)
		return
	if not e.pressed:
		if e.index == stick:
			stick = -1
			steer(centre)
		elif down.has(e.index):
			Input.action_release(down[e.index])
			down.erase(e.index)
		return
	if at.distance_to(Vector2(size.x - 170, 120)) < 170:
		game.toggle_pause()
		return
	for q in buttons():
		if at.distance_to(q[2]) < q[3] * 1.25:
			down[e.index] = q[0]
			Input.action_press(q[0])
			if q[0] == "jump":
				game.jump_pressed()
			elif q[0] == "fire":
				game.R.fire()
			elif q[0] == "dash":
				game.R.player.wantDash = true
			return
	if at.x < size.x * 0.5 and stick < 0:
		stick = e.index
		centre = at
		steer(at)


func steer(at: Vector2) -> void:
	knob = (at - centre).limit_length(210) / 210
	for q in [["left", -knob.x], ["right", knob.x], ["up", -knob.y], ["down", knob.y]]:
		if q[1] > 0.25:
			Input.action_press(q[0], q[1])
		else:
			Input.action_release(q[0])


func release() -> void:
	for i in down:
		Input.action_release(down[i])
	down.clear()
	if stick >= 0:
		stick = -1
		steer(centre)


func _process(_dt: float) -> void:
	visible = seen and game != null and game.state == "play"
	queue_redraw()


func _draw() -> void:
	var c := centre if stick >= 0 else Vector2(420, size.y - 420)
	draw_circle(c, 260, Color(0, 0, 0, 0.28))
	draw_arc(c, 260, 0, TAU, 48, Color(1, 1, 1, 0.55), 8)
	draw_circle(c + (knob * 210 if stick >= 0 else Vector2.ZERO), 110, Color(1, 1, 1, 0.75))
	for q in buttons():
		draw_circle(q[2], q[3], Color(1, 1, 1, 0.35) if down.values().has(q[0]) else Color(0, 0, 0, 0.32))
		draw_arc(q[2], q[3], 0, TAU, 40, Color(1, 1, 1, 0.6), 8)
		draw_string(ThemeDB.fallback_font, q[2] + Vector2(-q[3], 22), tr(q[1]), HORIZONTAL_ALIGNMENT_CENTER, q[3] * 2, 62)
	draw_rect(Rect2(size.x - 200, 70, 24, 100), Color(1, 1, 1, 0.8))
	draw_rect(Rect2(size.x - 160, 70, 24, 100), Color(1, 1, 1, 0.8))
