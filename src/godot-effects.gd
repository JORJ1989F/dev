extends Node2D
## Shots, bombs, sparks, points, the things round the hero, and what signs say. Drawn over the level.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

const INK := Color(0.05, 0.05, 0.06, 0.85)
var game = null
var glow := Node2D.new()                                ## light that shines on what is behind it
var spot := GradientTexture2D.new()


func _ready() -> void:
	var g := Gradient.new()
	g.offsets = PackedFloat32Array([0.0, 0.35, 1.0])
	g.colors = PackedColorArray([Color(1, 1, 1, 0.9), Color(1, 1, 1, 0.4), Color(1, 1, 1, 0)])
	spot.gradient = g
	spot.fill = GradientTexture2D.FILL_RADIAL
	spot.fill_from = Vector2(0.5, 0.5)
	spot.fill_to = Vector2(1.0, 0.5)
	spot.width = 128
	spot.height = 128
	var m := CanvasItemMaterial.new()
	m.blend_mode = CanvasItemMaterial.BLEND_MODE_ADD
	glow.material = m
	glow.draw.connect(_glow)
	add_child(glow)


func _process(_dt: float) -> void:
	queue_redraw()
	shade.queue_redraw()
	glow.queue_redraw()


func _glow() -> void:
	if game == null or game.R == null or game.level == null:
		return
	var view: Rect2 = game.view_box().grow(400)
	for e in game.R.ents:
		if not e.alive or e == game.R.player or not view.has_point(Vector2(e.x, e.y)):
			continue
		var l = game.R.lightOf(e)
		if l == null or not l[2]:
			continue
		var c := Color(str(l[1]))
		c.a = l[2] * (0.85 + sin(game.clock * 6 + e.bx) * 0.15)
		if e.o.a in ["lv-lava", "mc-laser"]:
			glow.draw_texture_rect(spot, Rect2(e.x - e.w / 2 - 120, e.y - e.h / 2 - 160, e.w + 240, e.h + 320), false, c)
		else:
			glow.draw_texture_rect(spot, Rect2(e.x - l[0], e.y - l[0], l[0] * 2, l[0] * 2), false, c)
	for s in game.R.ebul:
		glow.draw_texture_rect(spot, Rect2(s.x - 70, s.y - 70, 140, 140), false, Color(1, 0.3, 0.3, 0.6))
	for s in game.R.shots:
		glow.draw_texture_rect(spot, Rect2(s.x - 70, s.y - 70, 140, 140), false, Color(1, 0.82, 0.48, 0.6))


func say(text: String, at: Vector2, size: int, col: Color, wide := 1200.0) -> void:
	var f := ThemeDB.fallback_font
	text = tr(text)
	at += Vector2(-wide / 2, size * 0.36)
	draw_string_outline(f, at, text, HORIZONTAL_ALIGNMENT_CENTER, wide, size, int(size * 0.22), Color(INK, col.a * 0.85))
	draw_string(f, at, text, HORIZONTAL_ALIGNMENT_CENTER, wide, size, col)


var shot_art := {}
var shade := Node2D.new()                               ## the soft shadows under things, drawn behind every piece


func _enter_tree() -> void:
	if shade.get_parent() == null:
		shade.z_index = -60
		add_child(shade)
		shade.draw.connect(_shadows)


func _shadows() -> void:
	if game == null or game.R == null or game.level == null:
		return
	var R = game.R
	var view: Rect2 = game.view_box().grow(200)
	for e in R.ents:
		if not e.alive or not (e.role in ["player", "enemy", "coin", "key", "life", "powerup", "crate"]) or not view.has_point(Vector2(e.x, e.y)):
			continue
		if not R.side:
			_oval(Vector2(e.x + 10, e.y + e.h * 0.34), Vector2(e.w * 0.42, e.h * 0.16))
			continue
		var feet: float = e.y + e.h / 2.0
		var far: float = R.groundBelow(e.x, feet - 10.0) - feet
		if far < 460.0:
			var k := 1.0 - maxf(0.0, far) / 460.0
			_oval(Vector2(e.x, feet + far + 4.0), Vector2(e.w * 0.42 * k, 12.0 * k))


func _oval(at: Vector2, r: Vector2) -> void:
	shade.draw_set_transform(at, 0.0, r)
	shade.draw_circle(Vector2.ZERO, 1.0, Color(0.03, 0.04, 0.06, 0.3))
	shade.draw_set_transform(Vector2.ZERO)


func _draw() -> void:
	if game == null or game.R == null or game.level == null:
		return
	var R = game.R
	var t: float = game.clock
	var view: Rect2 = game.view_box().grow(300)
	for e in R.ents:
		if e.alive and view.has_point(Vector2(e.x, e.y)):
			_piece(R, e, t)
	if R.player and not R.T(R.player.gone) and not R.noPlayer:
		_hero(R, R.player, t)
	for s in R.shots:
		var key := str(s.look) + "|" + str(s.col)
		if game.data.get("shots", {}).has(key):
			if not shot_art.has(key):
				shot_art[key] = load("res://" + str(game.data.shots[key]))
			var turn_it := t * 9.0 if str(s.look) in ["star", "leaf", "bone", "rock", "snow", "bread"] else atan2(s.vy, s.vx) if str(s.look) in ["fire", "arrow", "laser", "bolt", "feather"] else 0.0
			draw_set_transform(Vector2(s.x, s.y), turn_it, Vector2.ONE * R.num(s.k, 1.0))
			draw_texture_rect(shot_art[key], Rect2(-64, -64, 128, 128), false)
			draw_set_transform(Vector2.ZERO)
			continue
		draw_rect(Rect2(s.x - 22, s.y - 9, 44, 18), Color("fff3b0"))
		draw_rect(Rect2(s.x - 22 - signf(s.vx if s.vx != 0 else 1.0) * 16, s.y - 5, 16, 10), Color("ffb13b"))
	for s in R.ebul:
		draw_circle(Vector2(s.x, s.y), 18, Color("ff4d4d"))
		draw_circle(Vector2(s.x - 4, s.y - 4), 8, Color("ffd0d0"))
	for b in R.bombs:
		if b.e or b.bad:
			continue
		draw_circle(Vector2(b.x, b.y), 30, Color("17181a"))
		draw_circle(Vector2(b.x + 18, b.y - 30), 9, Color("ffb13b") if int(b.t * 10) % 2 else Color("ff4d4d"))
	if R.N(R.RU.get("rise")) > 0 and R.side:
		draw_rect(Rect2(R.camX - 50, R.riseY, R.vw + 100, R.scene.h - R.riseY + 900), Color("e5471f"))
		var x := floorf(R.camX / 160) * 160
		while x < R.camX + R.vw + 160:
			draw_circle(Vector2(x + 80, R.riseY + 20 + sin(t * 3 + x) * 8), 60, Color("ffb13b"))
			x += 160
	for q in R.parts:
		var c := Color(str(q.col))
		c.a = clampf(q.life / R.num(q.max, 1.0) * 1.4, 0, 1)
		draw_rect(Rect2(q.x - q.size / 2, q.y - q.size / 2, q.size, q.size), c)
	for q in R.pops:
		var c := Color(str(q.col))
		c.a = clampf(q.life * 2, 0, 1)
		say(str(q.text), Vector2(q.x, q.y), 54, c)
	if not (game.get_node("Look/Filter").visible or game.get_node("Look/Style").visible):
		signs(self)


## What the signs near the hero say. Under a filter the score draws them instead, so the words stay sharp.
func signs(on: CanvasItem) -> void:
	for e in game.R.ents:
		if e.alive and game.R.N(e.get("sayT")) > 0.0 and e.get("saying"):
			_sign(game.R, e, on, str(e.saying))
		elif e.alive and e.role == "sign" and e.s.get("near") and not game.talk.open:
			if e.p.get("talk"):
				if e.told or str(e.p.get("auto", "")) == "press":
					_sign(game.R, e, on, "Press up to talk" if game.side else "X: talk")
			else:
				_sign(game.R, e, on)


func _piece(R, e, t: float) -> void:
	var at := Vector2(e.x, e.y)
	var s: Dictionary = e.s
	if s.get("pivot"):
		var from := Vector2(s.pivot[0], s.pivot[1])
		draw_line(from, at, Color(0.08, 0.09, 0.11, 0.9), 10)
		draw_dashed_line(from, at, Color("8f98a3"), 5, 14)
		draw_rect(Rect2(from - Vector2(16, 16), Vector2(32, 32)), Color("3b4450"))
	if e.role == "coin" and R.N(e.p.get("seq")) > 0:
		say(str(int(R.rnd(R.N(e.p.seq)))), at, int(minf(e.w, e.h) * 0.62), Color.WHITE, 300)
	if e.role != "enemy" or e.dying > 0:
		return
	if s.get("frozen"):
		var b := Rect2(e.x - e.w / 2 - 6, e.y - e.h / 2 - 6, e.w + 12, e.h + 12)
		draw_rect(b, Color(0.63, 0.88, 1, 0.45))
		draw_rect(b, Color("dff4ff"), false, 5)
	if s.get("nap"):
		for i in 3:
			var k := fmod(t * 0.6 + i / 3.0, 1.0)
			say("z", at + Vector2(30 + k * 50 + i * 6, -e.h / 2 - 10 - k * 90), int(34 + k * 22), Color(1, 1, 1, 1 - k), 100)
	if e.p.get("aura"):
		draw_arc(at, maxf(e.w, e.h) * 0.75, 0, TAU, 48, Color(0.48, 0.89, 1, 0.55), 6)
	if e.hp > 1:
		var n := int(minf(e.hp, 8))
		for i in n:
			var b := Rect2(e.x - n * 11 + i * 22, e.y - e.h / 2 - 34, 16, 12)
			draw_rect(b, Color("ff4d6d"))
			draw_rect(b, INK, false, 3)


func _hero(R, p, t: float) -> void:
	var at := Vector2(p.x, p.y)
	for i in (p.trail.size() if p.trail else 0):
		draw_rect(Rect2(p.trail[i][0] - p.w * 0.3, p.trail[i][1] - p.h * 0.45, p.w * 0.6, p.h * 0.9), Color(1, 1, 1, 0.06 + i * 0.03))
	if p.shield:
		var r: float = maxf(p.w, p.h) * 0.62 + sin(t * 5) * 4
		draw_circle(at, r, Color(0.47, 0.75, 1, 0.14))
		draw_arc(at, r, 0, TAU, 48, Color(0.47, 0.75, 1, 0.9), 7)
	if R.has("orbit"):
		var o := at + Vector2.from_angle(R.tLevel * 4) * 170
		draw_circle(o, 33, Color("8a6a10"))
		draw_circle(o, 27, Color("ffd23f"))
	if R.has("buddy"):
		var b := at + Vector2(-p.facing * 90, -120 + sin(t * 3) * 10)
		draw_circle(b, 30, Color("1f5a78"))
		draw_circle(b, 25, Color("7be3ff"))
		for k in [-1, 1]:
			draw_circle(b + Vector2(k * 9 + p.facing * 4, -3), 4, Color("17181a"))
	if p.starT > 0:
		for i in 4:
			var a := t * 5 + i * TAU / 4
			draw_rect(Rect2(p.x + cos(a) * p.w * 0.7 - 9, p.y + sin(a) * p.h * 0.6 - 9, 18, 18), Color.from_hsv(fmod(t * 0.83 + i * 0.25, 1.0), 0.6, 1.0))
	var ring: float = R.N(p.s.get("ring"))
	if ring > 0:
		draw_set_transform(at + Vector2(0, p.h / 2), 0, Vector2(1, 0.3))
		draw_arc(Vector2.ZERO, (0.3 - ring) * 600 + 20, 0, TAU, 40, Color(1, 1, 1, ring / 0.3), 8)
		draw_set_transform(Vector2.ZERO)
	if p.swordT > 0:
		var a: float = (0.0 if p.facing > 0 else PI) if R.side else p.aimA
		var k: float = 1 - p.swordT / 0.16
		draw_arc(at, 130, a - 1 + k * 0.6, a + 1 - k * 0.2, 20, Color(1, 1, 1, 1 - k), 22)
	if p.jetT > 0 or p.featherT > 0 or p.speedT > 0:
		draw_rect(Rect2(p.x - p.facing * (p.w * 0.5 + 14) - 7, p.y + sin(t * 20) * 10, 14, 14), Color(Color("ffb13b") if p.jetT > 0 else Color("7be3ff") if p.featherT > 0 else Color("ff8a3c"), 0.5))
	if p.zip:
		draw_line(at - Vector2(0, 30), Vector2(p.zip.x, p.zip.y + p.hh), Color("c98b4e"), 9)


## Words in one of the fifty styles. The studio drew every box with its words; here it gets its place and its tail.
func _bub(R, e, on: CanvasItem, text: String, style: String, tail: bool) -> bool:
	var q = game.data.get("bubs", {}).get(style + "|" + tr(text))
	if q == null:
		return false
	if not _pics.has(q.f):
		_pics[q.f] = load("res://" + str(q.f))
	var K := float(game.data.get("hud", {}).get("text", 1)) * 1.3
	var w := float(q.w)
	var h := float(q.h)
	var lift := (86.0 if tail else 40.0) * K
	var x := clampf(e.x - w / 2 + (w * 0.12 if tail else 0.0), R.camX + 34, maxf(R.camX + 34, R.camX + R.vw - w - 34))
	var y: float = e.y - e.h / 2 - h - lift
	var under := false
	if y < R.camY + 24:
		if tail and e.y + e.h / 2 + lift + h < R.camY + R.vh - 20:
			y = e.y + e.h / 2 + lift
			under = true
		else:
			y = R.camY + 24
	var a := clampf(float(e.sayA) / 0.16, 0.05, 1.0) if tail else 1.0
	var pop := 0.6 + 0.4 * a + sin(a * PI) * 0.12 if a < 1.0 else 1.0
	var at := Vector2(clampf(e.x, x + 60 * K, x + w - 60 * K), y if under else y + h)
	on.draw_set_transform(at, 0.0, Vector2(pop, pop))
	on.draw_texture_rect(_pics[q.f], Rect2(Vector2(x - float(q.m), y - float(q.m)) - at, Vector2(w + float(q.m) * 2, h + float(q.m) * 2)), false, Color(1, 1, 1, a))
	var t = game.data.get("tails", {}).get(style)
	if tail and t != null:
		if not _pics.has(t.f):
			_pics[t.f] = load("res://" + str(t.f))
		on.draw_set_transform(at, 0.0, Vector2(pop, -pop if under else pop))
		on.draw_texture_rect(_pics[t.f], Rect2(Vector2(-float(t.x), -float(t.y)), Vector2(float(t.s), float(t.s))), false, Color(1, 1, 1, a))
	on.draw_set_transform(Vector2.ZERO)
	return true


var _pics := {}


func _sign(R, e, on: CanvasItem, other := "") -> void:
	if other != "" and float(e.sayT) > 0.0 and other == str(e.saying):
		if _bub(R, e, on, other, str(e.sayB) if e.sayB else str(game.data.get("hud", {}).get("bub", "classic")), true):
			return
	elif other == "" and _bub(R, e, on, str(e.p.get("text") if e.p.get("text") else e.o.get("text", "")), str(game.data.get("hud", {}).get("signbox", "plain")), false):
		return
	var words := tr(other if other != "" else str(e.p.get("text") if e.p.get("text") else e.o.get("text", ""))).split(" ", false)
	var lines := []
	var cur := ""
	for w in words:
		if (cur + " " + w).strip_edges().length() > 26 and cur != "":
			lines.append(cur)
			cur = w
		else:
			cur = (cur + " " + w).strip_edges()
	if cur != "":
		lines.append(cur)
	lines = lines.slice(0, 9)
	if lines.is_empty():
		return
	var f := ThemeDB.fallback_font
	var w2 := 0.0
	for l in lines:
		w2 = maxf(w2, f.get_string_size(l, HORIZONTAL_ALIGNMENT_LEFT, -1, 58).x)
	var b := Rect2(clampf(e.x - w2 / 2 - 48, R.camX + 30, R.camX + R.vw - w2 - 126), e.y - e.h / 2 - lines.size() * 74 - 96, w2 + 96, lines.size() * 74 + 56)
	on.draw_rect(b, Color(0.05, 0.05, 0.06, 0.9))
	on.draw_rect(Rect2(b.position, Vector2(b.size.x, 10)), Color(str(game.data.get("accent", "#f2b233"))))
	for i in lines.size():
		on.draw_string(f, b.position + Vector2(48, 90 + i * 74), lines[i], HORIZONTAL_ALIGNMENT_LEFT, -1, 58, Color("f4f1ea"))
