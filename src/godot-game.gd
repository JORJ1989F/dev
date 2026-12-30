extends Node2D
## The game: movement, enemies, pick-ups, switches, music choice, menus.
## Levels are ordinary scenes in the levels folder. Every piece in them can be moved and changed in the editor.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

const TILE := 120.0
const VIEW := Vector2(3840, 2160)
const ACCEL := 10800.0
const STOP := 13200.0
const AIR := 0.65
const TIME_UP := 0.36
const FALL_BOOST := 1.6
const CUT_BOOST := 2.4
const MAX_FALL := 2700.0
const COYOTE := 0.09
const BUFFER := 0.12
const FLYERS := ["fly", "sine", "circle", "chase", "swoop", "bounce", "bomber", "dive", "stalk", "shy", "blink", "rise", "rain", "updown"]
const MUSIC_EVENTS := ["star", "boss", "battle", "hurry", "water", "low", "fast"]

var data := {}
var level: Node2D = null
var opts := {}
var level_ix := 0
var pieces: Array = []
var solids: Array = []
var steps: Array = []
var movers: Array = []
var far_near: Array = []
var player: Node2D = null
var side := true
var state := "title"
var score := 0
var score_start := 0
var lives := 3
var keys := {}
var coins := 0
var coins_total := 0
var hits := 0
var level_time := 0.0
var time_left := 0.0
var channels := {}
var respawn := Vector2.ZERO
var ending := 0.0
var end_kind := ""
var message := ""
var message_time := 0.0
var shake := 0.0
var freeze := 0.0
var frozen_foes := 0.0
var double_points := 0.0
var shots: Array = []
var sparks: Array = []
var pops: Array = []
var hold := {}
var kept_song := ""
var boss_seen := false
var low_said := false
var think := 0.0
var warn := 0.0
var step_left := 0.0
var god := false
var run: Node = null                                    # joins 2D and 3D levels, when the game has both
var next_ix := -1
## the hero
var press := 9.0
var since_ground := 9.0
var jumping := false
var air_jumps := 0
var inv := 0.0
var knock := 0.0
var wall_time := 0.0
var wall_side := 0
var wall_lock := 0.0
var dash := 0.0
var dash_cool := 0.0
var air_dash := true
var climbing := false
var in_water := false
var swim_cool := 0.0
var shoot_cool := 0.0
var aim := 0.0
var walk := 0.0
var shield := false
var star := 0.0
var fast := 0.0
var feather := 0.0
var magnet := 0.0
var blaster := 0.0
var tele_cool := 0.0
var drop_from: Node2D = null
var drop_time := 0.0

@onready var snd := $Sound
@onready var cam := $Camera
@onready var fx := $Effects
@onready var hud := $Hud/Screen
@onready var menu := $Menu/Panel
@onready var menu_title := $Menu/Panel/Box/Title
@onready var menu_text := $Menu/Panel/Box/Text
@onready var menu_box := $Menu/Panel/Box/Buttons


func _ready() -> void:
	randomize()
	data = (load("res://game.json") as JSON).data
	run = get_node_or_null("/root/Run")
	if run:
		run.suit(false)
	for a in [["left", [KEY_LEFT, KEY_A], JOY_BUTTON_DPAD_LEFT], ["right", [KEY_RIGHT, KEY_D], JOY_BUTTON_DPAD_RIGHT], ["up", [KEY_UP, KEY_W], JOY_BUTTON_DPAD_UP], ["down", [KEY_DOWN, KEY_S], JOY_BUTTON_DPAD_DOWN], ["jump", [KEY_SPACE, KEY_Z, KEY_K], JOY_BUTTON_A], ["fire", [KEY_X, KEY_J, KEY_CTRL], JOY_BUTTON_X], ["dash", [KEY_SHIFT, KEY_C, KEY_L], JOY_BUTTON_B], ["pause", [KEY_ESCAPE, KEY_P], JOY_BUTTON_START]]:
		if not InputMap.has_action(a[0]):
			InputMap.add_action(a[0], 0.3)
		for k in a[1]:
			var e = InputEventKey.new()
			e.physical_keycode = k
			InputMap.action_add_event(a[0], e)
		var b = InputEventJoypadButton.new()
		b.button_index = a[2]
		InputMap.action_add_event(a[0], b)
	for a in [["left", JOY_AXIS_LEFT_X, -1.0], ["right", JOY_AXIS_LEFT_X, 1.0], ["up", JOY_AXIS_LEFT_Y, -1.0], ["down", JOY_AXIS_LEFT_Y, 1.0]]:
		var m = InputEventJoypadMotion.new()
		m.axis = a[1]
		m.axis_value = a[2]
		InputMap.action_add_event(a[0], m)
	snd.setup(data.audio)
	for n in [hud, fx, $Sky/Picture, $Over/Weather, $Over/Dark, $Touch/Buttons]:
		n.game = self
	if run and run.come_back(self):
		return
	load_level(0)
	show_menu("title")


# ---------- menus ----------
func show_menu(kind: String) -> void:
	state = kind
	menu.get_parent().visible = true
	for c in menu_box.get_children():
		menu_box.remove_child(c)
		c.queue_free()
	var list = []
	match kind:
		"title":
			menu_title.text = data.name
			menu_text.text = "%d level%s\n\n%s" % [data.levels.size(), "" if data.levels.size() == 1 else "s", data.credits]
			list = [["Play", func(): start(0, true)], ["Quit", func(): get_tree().quit()]]
		"pause":
			menu_title.text = "Paused"
			menu_text.text = level.title
			list = [["Resume", resume], ["Restart level", func(): score = score_start; start(level_ix, false)], ["Quit to title", to_title]]
		"done":
			menu_title.text = "Level complete"
			menu_text.text = "Score %d   Time %s   Collected %d of %d" % [score, clock_text(level_time), coins, coins_total]
			list = [["Next level", func(): start(next_ix if next_ix >= 0 else level_ix + 1, false)]]
		"won":
			menu_title.text = "You win"
			menu_text.text = "Score %d\n\n%s" % [score, data.credits]
			list = [["Play again", func(): start(0, true)], ["Quit to title", to_title]]
		"over":
			menu_title.text = "Game over"
			menu_text.text = "You reached " + level.title
			list = [["Try again", func(): lives = int(data.lives); score = score_start; start(level_ix, false)], ["Quit to title", to_title]]
	for q in list:
		var b = Button.new()
		b.text = q[0]
		b.custom_minimum_size = Vector2(900, 130)
		b.add_theme_font_size_override("font_size", 64)
		b.pressed.connect(func(): snd.fx("menu"); q[1].call())
		menu_box.add_child(b)
	if menu_box.get_child_count() > 0:
		menu_box.get_child(0).grab_focus.call_deferred()
	if kind != "pause":
		snd.quiet()
		var song = event_song(kind)
		snd.why = kind
		if song != "":
			snd.music(song, kind != "title")
		else:
			snd.stop_music()


func to_title() -> void:
	load_level(0)
	show_menu("title")


func resume() -> void:
	menu.get_parent().visible = false
	state = "play"
	think = 0.0
	wake_spots()


func start(ix: int, fresh: bool) -> void:
	if fresh:
		score = 0
		lives = int(data.lives)
	next_ix = -1
	if run and run.go(ix, self):
		return
	load_level(ix)
	menu.get_parent().visible = false
	state = "play"
	think = 0.0
	wake_spots()


func _unhandled_input(e: InputEvent) -> void:
	if e.is_action_pressed("pause") and not e.is_echo():
		toggle_pause()
	if state == "play" and e.is_action_pressed("jump") and not e.is_echo():
		press = 0.0


func toggle_pause() -> void:
	if state == "play" and ending <= 0.0:
		snd.stop_music()
		snd.quiet()
		show_menu("pause")
	elif state == "pause":
		resume()


## What the camera shows, in level coordinates.
func view_box() -> Rect2:
	var s: Vector2 = VIEW / cam.zoom
	return Rect2(cam.position - s / 2, s)


func is_dark() -> bool:
	return bool(opts.get("dark", false)) or float(rule("dayNight")) > 0 and int(level_time / float(rule("dayNight"))) % 2 == 1


func hero_light() -> float:
	return 760.0 * (clampf(player.num("lamp"), 0.3, 4) if player.num("lamp") > 0 else 1.0)


func can_act(k: String) -> bool:
	var p := player
	return p.is_on("shoot") or p.is_on("sword") or p.is_on("bomb") or blaster > 0 if k == "fire" else p.is_on("dash") or p.is_on("blink") or p.is_on("sprint") or p.is_on("recall") or p.is_on("grapple")


# ---------- loading a level ----------
func load_level(ix: int) -> void:
	level_ix = clampi(ix, 0, data.levels.size() - 1)
	if level:
		remove_child(level)
		level.queue_free()
	level = (load(data.levels[level_ix]) as PackedScene).instantiate()
	add_child(level)
	move_child(level, 0)
	opts = level.options
	side = opts.get("side", true)
	pieces.clear()
	for c in level.get_children():
		if "role" in c:
			pieces.append(c)
	player = null
	for e in pieces:
		e.home = e.position
		e.prev = e.position
		e.dir = -1 if e.flipped else 1
		e.hp = maxi(1, int(e.num("hp", 1)))
		e.cool = e.num("rate", 2.2)
		e.clock = randf() * 2.0
		if e.role == "player" and player == null:
			player = e
		elif e.role == "enemy":
			e.flipped = false
			e.face(e.dir)
		if e.role in ["music", "sound"] and not e.is_on("seen"):
			e.visible = false
	if player == null:
		player = Node2D.new()
		player.set_script(load("res://scripts/piece.gd"))
		player.position = level.size / 2
		player.home = player.position
		level.add_child(player)
		pieces.append(player)
	player.flipped = false
	index()
	far_near = pieces.filter(func(e): return e.depth != 1.0 and e.role == "none")
	coins = 0
	hits = 0
	keys = {}
	channels = {}
	shots.clear()
	sparks.clear()
	pops.clear()
	hold = {}
	kept_song = ""
	boss_seen = false
	low_said = false
	level_time = 0.0
	time_left = float(opts.get("timeLimit", 0))
	score_start = score
	respawn = player.position
	ending = 0.0
	message = level.title
	message_time = 2.4
	coins_total = pieces.filter(func(e): return e.role == "coin").size()
	jumping = false
	press = 9.0
	since_ground = 9.0
	inv = 0.0
	knock = 0.0
	dash = 0.0
	climbing = false
	in_water = false
	shield = bool(rule("startShield", false))
	star = 0.0
	fast = 0.0
	feather = 0.0
	magnet = 0.0
	blaster = 0.0
	frozen_foes = 0.0
	double_points = 0.0
	walk = 0.0
	aim = deg_to_rad(player.num("startAngle", 0)) if player.is_on("car") and player.num("startAngle", 0) != 0 else 0.0 if player.facing > 0 else PI
	if player.is_on("car"):
		player.rotation = aim
	cam.zoom = Vector2.ONE * float(opts.get("zoom", 1.0))
	aim_camera(1.0)


func rule(k: String, d = 0):
	var r = opts.get("rules", {}).get(k)
	return d if r == null else r


func index() -> void:
	solids = pieces.filter(func(e): return e.role in ["solid", "door", "gate", "breakable", "crumble", "crate"])
	steps = pieces.filter(func(e): return e.role == "platform")
	movers = pieces.filter(func(e): return e.motion.get("type", "none") != "none")


func blocks(s) -> bool:
	return s.alive and not s.gone and not s.open


func touch(a, b) -> bool:
	return absf(a.position.x - b.position.x) < a.hit.x + b.hit.x - 0.05 and absf(a.position.y + a.hit_y - b.position.y - b.hit_y) < a.hit.y + b.hit.y - 0.05


# ---------- moving and bumping into things ----------
func move_x(e, dx: float) -> int:
	if dx == 0.0:
		return 0
	e.position.x += dx
	var bump = 0
	for s in solids:
		if s == e or not blocks(s) or not touch(e, s):
			continue
		if e == player and s.role == "crate" and grounded_or_top(e):
			s.position.x += dx * 0.6
			for q in solids:
				if q != s and blocks(q) and touch(s, q):
					s.position.x -= dx * 0.6
					break
			if not touch(e, s):
				continue
		e.position.x = s.position.x - s.hit.x - e.hit.x - 0.01 if dx > 0 else s.position.x + s.hit.x + e.hit.x + 0.01
		bump = 1 if dx > 0 else -1
		e.wall = s
	return bump


func grounded_or_top(e) -> bool:
	return e.grounded or not side


func move_y(e, dy: float, top_down := false) -> void:
	var was: float = e.foot()
	e.grounded = false
	e.ground = null
	e.bonk = null
	e.position.y += dy
	for s in solids:
		if s == e or not blocks(s) or not touch(e, s):
			continue
		if dy >= 0:
			e.position.y = s.position.y + s.hit_y - s.hit.y - e.hit.y - e.hit_y - 0.01
			e.grounded = true
			e.ground = s
		else:
			e.position.y = s.position.y + s.hit_y + s.hit.y + e.hit.y - e.hit_y + 0.01
			e.bonk = s
		e.vel.y = 0.0
	if top_down or dy < 0 or not side:
		return
	for s in steps:
		if not s.alive or s.gone or (e == player and s == drop_from):
			continue
		var top: float = s.position.y - s.hit.y
		if absf(e.position.x - s.position.x) < e.hit.x + s.hit.x and was <= top + maxf(6.0, s.moved.y + 6.0) and e.foot() >= top:
			e.position.y = top - e.hit.y - e.hit_y - 0.01
			e.grounded = true
			e.ground = s
			e.vel.y = 0.0


func standing(x: float, y: float) -> bool:
	for s in solids:
		if blocks(s) and absf(x - s.position.x) < s.hit.x and absf(y - s.position.y) < s.hit.y:
			return true
	for s in steps:
		if s.alive and not s.gone and absf(x - s.position.x) < s.hit.x and absf(y - s.position.y) < s.hit.y:
			return true
	return false


func wired(e) -> bool:
	var w = e.opt("wire", "none")
	return w == "none" or w == "" or channels.has(w)


func step_movers(dt: float) -> void:
	for e in movers:
		var m: Dictionary = e.motion
		if e.opt("wire", "none") != "none" and str(e.opt("wireMode", "")) == "":
			e.clock += dt if wired(e) else 0.0
		else:
			e.clock = level_time
		var ph: float = e.clock / maxf(0.2, float(m.get("period", 3))) * TAU
		var to: Vector2 = e.home
		var dx = float(m.get("dx", 0))
		var dy = float(m.get("dy", 0))
		match m.type:
			"slide":
				to += Vector2(dx, dy) * (0.5 - 0.5 * cos(ph))
			"circle":
				var r = dx if dx != 0 else 240.0
				to += Vector2(cos(ph) * r, sin(ph) * (dy if dy != 0 else r))
			"bob":
				to.y += sin(ph) * (dy if dy != 0 else 24.0)
			"spin":
				e.rotation_degrees = fmod(level_time * float(m.get("spin", 90)), 360.0)
			"swing":
				var length = maxf(60.0, absf(dy if dy != 0 else 360.0))
				var a = sin(ph) * asin(clampf(absf(dx if dx != 0 else 240.0) / length, 0, 1))
				to += Vector2(sin(a) * length, cos(a) * length - length)
		e.moved = to - e.position
		e.position = to


# ---------- one step of play ----------
func _physics_process(dt: float) -> void:
	if state != "play":
		return
	for s in sparks:
		s.life -= dt
		s.vel.y += 2400.0 * dt
		s.pos += s.vel * dt
	sparks = sparks.filter(func(s): return s.life > 0)
	for q in pops:
		q.life -= dt
		q.pos.y -= 160.0 * dt
	pops = pops.filter(func(q): return q.life > 0)
	message_time -= dt
	shake = maxf(0.0, shake - dt)
	if ending > 0.0:
		ending -= dt
		if ending <= 0.0:
			show_menu(end_kind)
		return
	if freeze > 0.0:
		freeze -= dt
		return
	level_time += dt
	step_movers(dt)
	step_player(dt)
	for e in pieces:
		if e.alive:
			step_piece(e, dt)
	step_wires(dt)
	if ending <= 0.0:
		touch_pieces(dt)
	if ending <= 0.0:
		step_rules(dt)
	step_shots(dt)
	step_sound(dt)
	aim_camera(1.0 - exp(-dt * 7.0))


func step_player(dt: float) -> void:
	var p = player
	p.prev = p.position
	inv = maxf(0.0, inv - dt)
	knock = maxf(0.0, knock - dt)
	wall_lock = maxf(0.0, wall_lock - dt)
	dash_cool = maxf(0.0, dash_cool - dt)
	swim_cool = maxf(0.0, swim_cool - dt)
	shoot_cool = maxf(0.0, shoot_cool - dt)
	tele_cool = maxf(0.0, tele_cool - dt)
	drop_time -= dt
	if drop_time <= 0.0:
		drop_from = null
	star = maxf(0.0, star - dt)
	fast = maxf(0.0, fast - dt)
	feather = maxf(0.0, feather - dt)
	magnet = maxf(0.0, magnet - dt)
	blaster = maxf(0.0, blaster - dt)
	frozen_foes = maxf(0.0, frozen_foes - dt)
	double_points = maxf(0.0, double_points - dt)
	var g = p.ground if is_instance_valid(p.ground) and p.ground.alive else null
	if g:
		p.position += g.moved
		if g.opt("surface", "") in ["beltR", "beltL"]:
			move_x(p, (320.0 if g.options.surface == "beltR" else -320.0) * dt)
	var ix = 0.0 if knock > 0 else Input.get_axis("left", "right")
	var iy = 0.0 if knock > 0 else Input.get_axis("up", "down")
	if side and p.is_on("autoRun") and knock <= 0:
		ix = 0.0 if ix < 0 else 1.0
	var speed: float = p.num("speed", 840) * (1.45 if fast > 0 else 1.0) * maxf(0.1, float(rule("speedMul", 1)) if float(rule("speedMul", 1)) > 0 else 1.0)
	var surface = str(g.opt("surface", "")) if g else ""
	if not side:
		for e in pieces:
			if e.role == "floor" and touch(p, e):
				surface = str(e.opt("surface", ""))
				if surface == "belt":
					var way = Vector2.RIGHT.rotated(e.rotation) * (-1 if e.flipped else 1)
					move_x(p, way.x * 360 * dt)
					move_y(p, way.y * 360 * dt, true)
	if surface == "sticky":
		speed *= 0.5
	var slip = 0.07 if surface == "ice" or rule("ice", false) else 1.0
	var water = false
	var ladder: Node2D = null
	for e in pieces:
		if e.role == "water" and touch(p, e):
			water = true
		elif e.role == "ladder" and e.alive and absf(p.position.x - e.position.x) < e.hit.x + 6 and p.foot() + 6 > e.position.y - e.hit.y and p.head() < e.position.y + e.hit.y:
			ladder = e
		elif e.role == "fan" and wired(e) and touch(p, e):
			var way = Vector2.UP.rotated(e.rotation)
			var pw: float = clampf(e.num("power", 1), 0.2, 4)
			if side and absf(way.y) > 0.5:
				p.vel.y = move_toward(p.vel.y, way.y * 900 * pw, 15000 * dt)
				jumping = false
			elif side:
				move_x(p, way.x * 560 * pw * dt)
			else:
				move_x(p, way.x * 520 * pw * dt)
				move_y(p, way.y * 520 * pw * dt, true)
	if water != in_water:
		in_water = water
		snd.fx("splash")
		burst(p.position, Color("bfe9ff"), 10)
		if water:
			p.vel.y *= 0.4
	if water:
		speed *= 0.62
	if Input.is_action_just_pressed("fire"):
		shoot()
	if side:
		side_step(p, dt, ix, iy, speed, surface, slip, ladder)
	else:
		top_step(p, dt, ix, iy, speed, slip)
	p.position.x = clampf(p.position.x, p.hit.x, level.size.x - p.hit.x)
	unstick(p)
	if side and p.position.y > level.size.y + 300:
		hurt(true, p.position)
	walk += p.vel.length() * dt * 0.022 if not side else absf(p.vel.x) * dt * 0.022
	if data.audio.get("steps", false) and (p.grounded or not side) and not water:
		step_left -= p.vel.length() * dt
		if step_left < 0:
			step_left = 210
			snd.fx("step")
	p.modulate.a = 0.45 if inv > 0 and int(inv * 20) % 2 == 0 else 1.0
	p.modulate.g = 1.0
	if star > 0:
		p.modulate = Color.from_hsv(fmod(level_time * 2, 1.0), 0.35, 1)
	if p.frames >= 11:
		if side:
			p.show_frame(9 if p.vel.y < -200 and not p.grounded else 10 if not p.grounded and p.vel.y > 200 else 1 + int(walk / TAU * 8) % 8 if absf(p.vel.x) > 60 else 0)
		else:
			p.show_frame(1 + int(walk / TAU * 8) % 8 if p.vel.length() > 60 else 0)


func side_step(p, dt: float, ix: float, iy: float, speed: float, surface: String, slip: float, ladder) -> void:
	var gm = float(opts.get("gravityMul", 1.0))
	var high: float = clampf(p.num("jump", 3.2), 0.5, 14) * TILE
	var grav = 2 * high / (TIME_UP * TIME_UP) * gm
	var up = 2 * high / TIME_UP * sqrt(gm)
	press += dt
	if ladder and not climbing and absf(iy) > 0.3 and dash <= 0 and not (iy > 0 and p.grounded and p.foot() >= ladder.position.y + ladder.hit.y - 4):
		climbing = true
		p.vel = Vector2.ZERO
		jumping = false
	if climbing and not ladder:
		climbing = false
	if climbing:
		p.vel = Vector2(ix * speed * 0.5, iy * 520)
		move_x(p, p.vel.x * dt)
		move_y(p, p.vel.y * dt)
		if p.foot() < ladder.position.y - ladder.hit.y:
			p.position.y = ladder.position.y - ladder.hit.y - p.hit.y - p.hit_y
			p.grounded = true
		if press <= BUFFER:
			climbing = false
			p.vel.y = -up * 0.8
			jumping = true
			press = 9
			snd.fx("jump")
		if ix != 0:
			p.face(1 if ix > 0 else -1)
		return
	if Input.is_action_just_pressed("dash") and p.is_on("dash") and dash_cool <= 0 and (p.grounded or air_dash):
		dash = 0.16
		dash_cool = 0.5
		if not p.grounded:
			air_dash = false
		if ix != 0:
			p.face(1 if ix > 0 else -1)
		snd.fx("dash")
	if dash > 0:
		dash -= dt
		p.vel = Vector2(p.facing * 2500, 0)
		since_ground += dt
		if move_x(p, p.vel.x * dt) != 0:
			if p.wall and p.wall.role == "breakable":
				smash(p.wall)
			else:
				dash = 0
				p.vel.x = 0
		if dash <= 0:
			p.vel.x = p.facing * speed
		return
	var rate = (ACCEL if ix != 0 else STOP) * (1.0 if p.grounded else AIR) * slip * dt
	if knock <= 0 and wall_lock <= 0:
		p.vel.x = move_toward(p.vel.x, ix * speed, rate)
		if ix != 0:
			p.face(1 if ix > 0 else -1)
	since_ground = 0.0 if p.grounded else since_ground + dt
	if p.grounded:
		air_jumps = maxi(1 if p.is_on("doubleJump") else 0, int(p.num("airJumps", 0)))
		air_dash = true
	var leap = up * (1.22 if feather > 0 else 1.0) * (0.75 if surface == "sticky" else 1.0)
	if press <= BUFFER:
		if in_water:
			if swim_cool <= 0:
				p.vel.y = -up * 0.55
				swim_cool = 0.22
				press = 9
				jumping = false
				snd.fx("swim")
		elif iy > 0.6 and p.grounded and p.ground and p.ground.role == "platform":
			drop_from = p.ground
			drop_time = 0.3
			press = 9
		elif since_ground <= COYOTE and not jumping:
			p.vel.y = -leap
			jumping = true
			press = 9
			since_ground = 9
			snd.fx("jump")
			burst(Vector2(p.position.x, p.foot()), Color.WHITE, 3)
		elif p.is_on("wallJump") and wall_time > 0 and not p.grounded:
			p.vel = Vector2(-wall_side * speed * 1.05, -up * 0.92)
			p.face(-wall_side)
			wall_lock = 0.16
			wall_time = 0
			jumping = true
			press = 9
			snd.fx("jump")
		elif not p.grounded and air_jumps > 0:
			air_jumps -= 1
			p.vel.y = -leap * 0.9
			jumping = true
			press = 9
			snd.fx("jump")
			burst(p.position, Color.WHITE, 6)
	var held = Input.is_action_pressed("jump")
	var pull = grav * (FALL_BOOST if p.vel.y > 0 else CUT_BOOST if jumping and not held else 1.0)
	var most = MAX_FALL * sqrt(gm)
	if in_water:
		pull = grav * 0.22
		most = 420
		p.vel.y -= p.vel.y * 2.2 * dt
	elif p.is_on("glide") and held and p.vel.y > 0 and not p.grounded:
		most = 330
	p.vel.y = minf(most, p.vel.y + pull * dt)
	var in_air: bool = not p.grounded
	var fall: float = p.vel.y
	var bump = move_x(p, p.vel.x * dt)
	if bump != 0:
		if star > 0 and p.wall.role == "breakable":
			smash(p.wall)
		p.vel.x = 0
		if in_air:
			wall_side = bump
			wall_time = 0.14
	elif wall_time > 0:
		wall_time -= dt
	if p.is_on("wallJump") and bump != 0 and fall > 340 and signf(ix) == bump and in_air:
		p.vel.y = 340
	move_y(p, p.vel.y * dt)
	if p.bonk and p.bonk.role == "breakable":
		smash(p.bonk)
	if p.grounded:
		jumping = false
		if str(p.ground.opt("surface", "")) == "bouncy" and fall > 420:
			p.vel.y = -minf(fall * 0.95 + 300, up * 1.5)
			p.grounded = false
			since_ground = 9
			snd.fx("spring")
		elif in_air and fall > 1500:
			snd.fx("land")
			burst(Vector2(p.position.x, p.foot()), Color.WHITE, 5)
		if p.ground and p.ground.role == "crumble" and p.ground.timer <= 0:
			p.ground.timer = clampf(p.ground.num("delay", 0.5), 0.05, 10)
			snd.fx("crumble")


func top_step(p, dt: float, ix: float, iy: float, speed: float, slip: float) -> void:
	var want = Vector2(ix, iy).limit_length(1.0)
	press += dt
	if Input.is_action_just_pressed("dash") and p.is_on("dash") and dash_cool <= 0:
		dash = 0.16
		dash_cool = 0.5
		snd.fx("dash")
	if p.is_on("car"):
		var along: float = p.vel.dot(Vector2.from_angle(aim))
		var across: float = p.vel.dot(Vector2.from_angle(aim + PI / 2)) * exp(-dt * (1.0 if slip < 1 else 9.0))
		along = move_toward(along, -iy * speed * (0.45 if iy > 0 else 1.0), (2200.0 if iy != 0 else 900.0) * dt)
		aim += ix * 3.6 * dt * clampf(along / 320, -1, 1)
		p.vel = Vector2.from_angle(aim) * along + Vector2.from_angle(aim + PI / 2) * across
		p.rotation = aim
	elif dash > 0:
		dash -= dt
		p.vel = Vector2.from_angle(aim) * 2400
	else:
		p.vel = p.vel.move_toward(want * speed, (ACCEL if want != Vector2.ZERO else STOP) * 0.55 * slip * dt)
		if want != Vector2.ZERO:
			aim = want.angle()
			if want.x != 0:
				p.face(1 if want.x > 0 else -1)
	if move_x(p, p.vel.x * dt) != 0:
		if dash > 0 and p.wall.role == "breakable":
			smash(p.wall)
		p.vel.x = 0
	move_y(p, p.vel.y * dt, true)
	p.position.y = clampf(p.position.y, p.hit.y, level.size.y - p.hit.y)
	p.grounded = true


func unstick(p) -> void:
	for s in solids:
		if not blocks(s) or not touch(p, s):
			continue
		var gap = Vector2(s.hit.x + p.hit.x - absf(p.position.x - s.position.x), s.hit.y + p.hit.y - absf(p.position.y + p.hit_y - s.position.y - s.hit_y))
		if gap.x < gap.y:
			p.position.x += gap.x * (1 if p.position.x > s.position.x else -1)
		else:
			p.position.y += gap.y * (1 if p.position.y + p.hit_y > s.position.y else -1)


# ---------- enemies and other pieces with a life of their own ----------
func step_piece(e, dt: float) -> void:
	if e.frames > 1 and e != player:
		e.heard += dt * e.frame_rate
		e.show_frame(int(e.heard) % e.frames)
	var mode = str(e.opt("wireMode", ""))
	if mode != "" and str(e.opt("wire", "none")) != "none":
		e.gone = wired(e) == (mode == "hide")
		e.visible = not e.gone
	match e.role:
		"enemy":
			step_enemy(e, dt)
		"crumble":
			if e.timer > 0:
				e.timer -= dt
				if e.timer <= 0:
					e.gone = not e.gone
					e.visible = not e.gone
					if e.gone:
						burst(e.position, Color("c9a06a"), 8)
						e.left = e.num("back", 0)
			elif e.gone and e.left > 0:
				e.left -= dt
				if e.left <= 0 and not touch(player, e):
					e.gone = false
					e.visible = true
		"crate":
			if side:
				e.vel.y = minf(MAX_FALL, e.vel.y + 5600 * dt)
				var from: Vector2 = e.position
				move_y(e, e.vel.y * dt)
				e.moved = e.position - from
		"hazard", "solid", "platform", "coin":
			var a: float = e.num("on", 0)
			var b: float = e.num("off", 0)
			if a > 0 and b > 0:
				e.gone = fmod(level_time + e.num("shift", 0), a + b) >= a
				e.modulate.a = 0.25 if e.gone else 1.0
			if e.role == "hazard" and e.is_on("drop"):
				if e.state == 0 and absf(player.position.x - e.position.x) < e.hit.x + 70 and player.position.y > e.position.y:
					e.state = 1
					e.timer = 0.28
				elif e.state == 1:
					e.timer -= dt
					if e.timer <= 0:
						e.vel.y += 5600 * dt
						e.position.y += e.vel.y * dt
						if standing(e.position.x, e.position.y + e.hit.y) or e.position.y > level.size.y + 300:
							e.alive = false
							e.visible = false
							burst(e.position, Color.WHITE, 8)
			if e.role == "coin" and magnet > 0 and e.position.distance_to(player.position) < 700:
				e.position = e.position.move_toward(player.position, 1500 * dt)
	if e.hurt_time > 0:
		e.hurt_time -= dt
		e.modulate.a = 0.4 if int(e.hurt_time * 20) % 2 == 0 and e.hurt_time > 0 else 1.0


func step_enemy(e, dt: float) -> void:
	if frozen_foes > 0:
		e.modulate = Color(0.6, 0.85, 1)
		return
	e.modulate = Color(1, 1, 1, e.modulate.a)
	var speed: float = clampf(e.num("speed", 0), 0, 3000) * (float(rule("enemySpeed", 1)) if float(rule("enemySpeed", 1)) > 0 else 1.0)
	var kind = str(e.opt("move", "patrol"))
	var to = player.position - e.position
	var far = to.length()
	e.cool -= dt
	if (kind == "turret" or e.is_on("shoots")) and far < 2600 and e.cool <= 0:
		e.cool = clampf(e.num("rate", 2.2), 0.4, 30)
		var way = to.normalized() if e.opt("aim", true) != false else Vector2(e.dir, 0)
		shots.append({"pos": e.position, "vel": way * 900, "life": 4.0, "foe": true})
		snd.fx("zap")
	if kind == "turret" or not e.motion.is_empty() and e.motion.get("type", "none") != "none":
		return
	var from: Vector2 = e.position
	var g = e.ground if is_instance_valid(e.ground) and e.ground.alive else null
	if g:
		e.position += g.moved
	if side and not kind in FLYERS:
		e.vel.y = minf(MAX_FALL, e.vel.y + 5600 * dt)
		move_y(e, e.vel.y * dt)
		if e.position.y > level.size.y + 500:
			e.alive = false
			e.visible = false
			return
	var edge: bool = side and e.grounded and not standing(e.position.x + e.dir * (e.hit.x + 8), e.foot() + 14)
	var reach: float = e.num("range", 0)
	match kind:
		"still":
			pass
		"hop":
			if e.grounded or not side:
				e.timer -= dt
				if side and e.timer <= 0:
					e.vel.y = -1750
					e.timer = 0.8
				elif not side and move_x(e, e.dir * speed * dt) != 0:
					e.dir = -e.dir
			elif move_x(e, e.dir * speed * dt) != 0:
				e.dir = -e.dir
		"fly", "sine", "bomber":
			if reach <= 0:
				reach = 360.0 if kind == "fly" else 600.0
			if move_x(e, e.dir * speed * dt) != 0 or (e.position.x - e.home.x) * e.dir > reach:
				e.dir = -e.dir
			e.position.y = e.home.y + sin(level_time * (2.4 if kind != "sine" else 3.0) + e.home.x * 0.01) * (36.0 if kind != "sine" else e.num("amp", 240))
			if kind == "bomber" and e.timer <= 0 and absf(to.x) < 110 and to.y > 0:
				shots.append({"pos": e.position, "vel": Vector2(0, 700), "life": 4.0, "foe": true})
				snd.fx("zap")
				e.timer = 1.2
			e.timer -= dt
		"circle":
			var r = reach if reach > 0 else 300.0
			var w = (speed if speed > 0 else 300.0) / r
			e.position = e.home + Vector2(cos(level_time * w), sin(level_time * w)) * r
		"updown", "rise", "rain":
			e.position.y = e.home.y + sin(level_time * maxf(60, speed) / 200.0) * (reach if reach > 0 else 360.0)
		"chase", "swoop", "stalk", "shy", "dive":
			var want = far < 1500 if kind != "swoop" else absf(to.x) < 900 and to.y > -60 and to.y < 1000
			if kind == "shy" and signf(e.position.x - player.position.x) == player.facing:
				want = false
				to = Vector2.ZERO
			elif not want:
				to = e.home - e.position
			if to.length() > 4:
				e.position += to.normalized() * speed * (1.0 if want else 0.6) * dt
				if absf(to.x) > 6:
					e.dir = 1 if to.x > 0 else -1
		"walker", "charge", "jumper":
			var sees = absf(to.x) < 1500 and absf(to.y) < 400
			if sees and absf(to.x) > 30:
				e.dir = 1 if to.x > 0 else -1
				var bump = move_x(e, e.dir * speed * (1.6 if kind == "charge" else 1.0) * dt)
				if edge and kind != "jumper":
					e.position.x = from.x
				elif kind == "jumper" and e.grounded and (bump != 0 or edge):
					e.vel.y = -1900
		"bounce":
			if e.vel == Vector2.ZERO:
				e.vel = Vector2(e.dir, 1) * speed
			if move_x(e, e.vel.x * dt) != 0 or e.position.x < e.hit.x or e.position.x > level.size.x - e.hit.x:
				e.vel.x = -e.vel.x
			var fall: float = e.vel.y
			move_y(e, fall * dt, true)
			e.vel.y = -fall if e.ground or e.bonk or e.position.y < e.hit.y or e.position.y > level.size.y - e.hit.y else fall
		_:
			var turn = move_x(e, e.dir * speed * dt) != 0
			if not turn and (edge or (reach > 0 and (e.position.x - e.home.x) * e.dir > reach) or e.position.x < e.hit.x or e.position.x > level.size.x - e.hit.x):
				turn = true
				e.position.x = from.x
			if turn:
				e.dir = -e.dir
	e.face(e.dir)


func smash(b) -> void:
	if b.is_on("tough") or not b.alive:
		return
	b.hp = int(b.num("hits", 1)) if b.state == 0 else b.hp
	b.state = 1
	b.hp -= 1
	if b.hp > 0:
		snd.fx("stomp")
		return
	b.alive = false
	b.visible = false
	snd.fx("break", b)
	add_score(10, b.position)
	burst(b.position, Color("d9a441"), 12)
	match str(b.opt("drop", "none")):
		"coin", "gem":
			add_score(50, b.position)
			snd.fx("coin")
		"heart":
			lives = mini(9, lives + 1)
			snd.fx("life")
		"star":
			star = 8


func beat(e, points := 50) -> void:
	e.hp -= 1
	snd.fx("stomp", e if e.hp <= 0 else null)
	if e.hp > 0:
		e.hurt_time = 0.35
		pops.append({"pos": e.position - Vector2(0, e.hit.y + 40), "text": "%d left" % e.hp, "life": 1.0})
		return
	e.alive = false
	e.visible = false
	freeze = 0.04
	burst(e.position, Color.WHITE, 12)
	add_score(points, e.position)


func shoot() -> void:
	var p = player
	if shoot_cool > 0 or not (p.is_on("shoot") or p.is_on("sword") or blaster > 0):
		return
	if p.is_on("sword") and blaster <= 0:
		shoot_cool = 0.34
		snd.fx("dash")
		burst(p.position + Vector2(p.facing * 130, 0), Color.WHITE, 4)
		for e in pieces:
			if e.alive and absf(e.position.y - p.position.y) < 160 and (e.position.x - p.position.x) * p.facing > -20 and (e.position.x - p.position.x) * p.facing < 260:
				if e.role == "enemy":
					beat(e)
				elif e.role == "breakable":
					smash(e)
		return
	shoot_cool = 0.22
	snd.fx("shoot")
	var way = Vector2(p.facing, 0) if side else Vector2.from_angle(aim)
	shots.append({"pos": p.position + way * 60, "vel": way * 2000, "life": 1.2, "foe": false})


func step_shots(dt: float) -> void:
	for s in shots:
		s.pos += s.vel * dt
		s.life -= dt
		if standing(s.pos.x, s.pos.y):
			s.life = 0.0
			if not s.foe:
				for b in solids:
					if b.role == "breakable" and blocks(b) and absf(b.position.x - s.pos.x) < b.hit.x + 20 and absf(b.position.y - s.pos.y) < b.hit.y + 20:
						smash(b)
						break
		elif s.foe:
			if absf(s.pos.x - player.position.x) < player.hit.x + 16 and absf(s.pos.y - player.position.y) < player.hit.y + 16:
				s.life = 0.0
				hurt(false, s.pos)
		else:
			for e in pieces:
				if e.alive and not e.gone and e.role in ["enemy", "switch"] and absf(e.position.x - s.pos.x) < e.hit.x + 20 and absf(e.position.y - s.pos.y) < e.hit.y + 20:
					s.life = 0.0
					if e.role == "enemy" and not e.is_on("armored"):
						beat(e)
					elif e.role == "switch":
						e.on = not e.on
					break
	shots = shots.filter(func(s): return s.life > 0)


# ---------- switches, gates, pick-ups ----------
func step_wires(dt: float) -> void:
	channels = {}
	for w in pieces:
		if w.role != "switch":
			continue
		var before: bool = w.on
		var mode = str(w.opt("mode", "hold"))
		var down = touch(player, w) if mode != "near" else player.position.distance_to(w.position) < w.num("radius", 360)
		if not down:
			for c in solids:
				if c.role == "crate" and c.alive and touch(c, w):
					down = true
					break
		if mode == "timer":
			if down and not w.was:
				w.left = w.num("secs", 5)
			w.left -= dt
			w.on = w.left > 0
		elif mode in ["toggle", "use"]:
			if down and not w.was:
				w.on = not w.on
		elif mode in ["once", "pound", "charge"]:
			w.on = w.on or down
		elif mode != "shot":
			w.on = down
		w.was = down
		if w.on != before:
			snd.fx("switch", w)
			w.modulate = Color(1.25, 1.25, 1.0) if w.on else Color.WHITE
		if w.on:
			channels[str(w.opt("channel", "A"))] = true
	for g in pieces:
		if g.role != "gate" or not g.alive:
			continue
		var lit = channels.has(str(g.opt("channel", "A")))
		if g.num("need", 0) > 0:
			lit = lit or coins >= int(g.num("need", 0))
		if g.is_on("needFoes"):
			lit = lit or not pieces.any(func(e): return e.alive and e.role == "enemy")
		if g.num("needScore", 0) > 0:
			lit = lit or score >= int(g.num("needScore", 0))
		if g.is_on("invert"):
			lit = not lit
		if lit != g.open:
			g.open = lit
			snd.fx("gate", g)
		g.modulate.a = 0.22 if g.open else 1.0


func use_key(e) -> bool:
	var want = str(e.opt("lock", ""))
	if want == "any":
		want = ""
	if want == "" and int(keys.get("", 0)) <= 0:
		for k in keys:
			if int(keys[k]) > 0:
				want = k
	if int(keys.get(want, 0)) <= 0:
		return false
	keys[want] = int(keys[want]) - 1
	return true


func take(e, sound: String, color := Color("ffd23f")) -> void:
	e.alive = false
	e.visible = false
	snd.fx(sound, e)
	burst(e.position, color, 8)


func touch_pieces(_dt: float) -> void:
	var p = player
	for e in pieces:
		if not e.alive or e.gone or e == p:
			continue
		if e.role == "door":
			if absf(p.position.x - e.position.x) < p.hit.x + e.hit.x + 14 and absf(p.position.y + p.hit_y - e.position.y) < p.hit.y + e.hit.y + 14 and use_key(e):
				take(e, "door")
			continue
		if e.role == "sign":
			var near = absf(p.position.x - e.position.x) < e.box.x / 2 + 260 and absf(p.position.y - e.position.y) < e.box.y / 2 + 300
			if near and not e.inside:
				message = str(e.opt("text", ""))
				message_time = 4.0
				snd.fx("talk")
			e.inside = near
			continue
		if not touch(p, e):
			if e.role in ["teleport", "shop"]:
				e.inside = false
			continue
		match e.role:
			"coin":
				coins += 1
				add_score(int(e.num("points", 10)), e.position)
				take(e, "coin")
			"life":
				lives = mini(9, lives + 1)
				take(e, "life", Color("ff8da3"))
			"key":
				var k = str(e.opt("lock", ""))
				if k == "any":
					k = ""
				keys[k] = int(keys.get(k, 0)) + 1
				take(e, "key")
			"powerup":
				power(str(e.opt("kind", "shield")), e.num("secs", 8))
				take(e, "power")
			"enemy":
				if side and e.is_on("stomp") and p.vel.y > 100 and p.prev.y + p.hit_y + p.hit.y <= e.position.y + e.hit_y - e.hit.y * 0.1:
					p.vel.y = -2 * p.num("jump", 3.2) * TILE / TIME_UP * (0.85 if Input.is_action_pressed("jump") else 0.6)
					jumping = false
					p.grounded = false
					beat(e)
				elif star > 0 or dash > 0:
					if not e.is_on("armored"):
						beat(e)
				else:
					hurt(false, e.position)
			"hazard":
				hurt(false, e.position)
			"spring":
				if (side and p.vel.y < 0 and not e.is_on("radial") and is_zero_approx(e.rotation)) or level_time - e.left < 0.15:
					continue
				e.left = level_time
				var push: float = clampf(e.num("power", 1.7), 0.3, 6) * 2 * p.num("jump", 3.2) * TILE / TIME_UP
				var way = (p.position - e.position).normalized() if e.is_on("radial") else Vector2.UP.rotated(e.rotation)
				p.vel = Vector2(way.x * push if absf(way.x) > 0.2 else p.vel.x, way.y * push) if side else way * 1900 * clampf(e.num("power", 1.7), 0.3, 6) / 1.7
				if absf(way.x) > 0.2 or not side:
					knock = 0.22
				jumping = false
				p.grounded = false
				since_ground = 9
				air_dash = true
				snd.fx("spring", e)
			"checkpoint":
				if not e.on:
					for q in pieces:
						if q.role == "checkpoint":
							q.on = false
							q.modulate = Color.WHITE
					e.on = true
					e.modulate = Color(1.3, 1.3, 1.0)
					respawn = Vector2(e.position.x, e.position.y + e.box.y / 2 - p.hit.y - p.hit_y - 2)
					if e.is_on("heal"):
						lives = maxi(lives, int(data.lives))
					snd.fx("check", e)
			"teleport":
				if tele_cool <= 0 and not e.inside and wired(e) and not e.is_on("exit"):
					for q in pieces:
						if q != e and q.role == "teleport" and q.alive and str(q.opt("channel", "A")) == str(e.opt("channel", "A")):
							burst(p.position, Color("c8a8ff"), 12)
							p.position = Vector2(q.position.x, q.position.y + q.box.y / 2 - p.hit.y - p.hit_y - 2 if side else q.position.y)
							q.inside = true
							tele_cool = 0.5
							snd.fx("tele", e)
							break
			"chest":
				if not e.on and (not e.is_on("locked") or use_key(e)):
					e.on = true
					e.modulate = Color(1.2, 1.2, 0.9)
					add_score(int(e.num("coins", 5)) * 10, e.position)
					if str(e.opt("gives", "none")) != "none":
						power(str(e.options.gives), 8)
					snd.fx("power", e)
			"shop":
				if not e.inside:
					e.inside = true
					var cost = int(e.num("cost", 50))
					if score >= cost:
						score -= cost
						power(str(e.opt("gives", "heart")), 8)
						snd.fx("power")
					else:
						message = "Costs %d points. You have %d" % [cost, score]
						message_time = 2.0
			"goal":
				reach(e)
				if ending > 0:
					return


func power(kind: String, secs: float) -> void:
	if secs <= 0:
		secs = 8
	match kind:
		"shield":
			shield = true
		"speed":
			fast = secs
		"star":
			star = secs
		"feather":
			feather = secs
		"magnet":
			magnet = secs
		"blaster", "spread", "rapid", "pierce", "homing", "bounce":
			blaster = secs
		"freeze":
			frozen_foes = secs
		"double":
			double_points = secs
		"heart":
			lives = mini(9, lives + 1)
		"heal":
			lives = maxi(lives, int(data.lives))
		"time":
			time_left += secs
		"key":
			keys[""] = int(keys.get("", 0)) + 1
		_:
			add_score(50, player.position)


func reach(e) -> void:
	var why = ""
	if e.is_on("needAll") and coins < coins_total:
		why = "Collect everything first: %d left" % (coins_total - coins)
	elif e.is_on("needFoes") and pieces.any(func(q): return q.alive and q.role == "enemy"):
		why = "Beat every enemy first"
	elif e.num("needScore", 0) > score:
		why = "You need %d points" % int(e.num("needScore", 0))
	if why != "":
		message = why
		message_time = 1.0
		return
	finish()


func finish() -> void:
	end_kind = "won" if level_ix >= data.levels.size() - 1 else "done"
	ending = 1.1
	snd.stop_music()
	snd.fx("win")
	add_score(100, player.position)
	burst(player.position, Color("ffd23f"), 26)


func step_rules(dt: float) -> void:
	if float(opts.get("timeLimit", 0)) > 0:
		time_left -= dt
		if time_left <= 0:
			message = "Out of time"
			message_time = 2.0
			hurt(true, player.position)
			time_left = float(opts.timeLimit)
	var foes: Array = pieces.filter(func(e): return e.role == "enemy")
	if float(rule("survive")) > 0 and level_time >= float(rule("survive")) or float(rule("goalCoins")) > 0 and coins >= int(rule("goalCoins")) or float(rule("goalScore")) > 0 and score - score_start >= int(rule("goalScore")) or rule("clearFoes", false) and foes.size() > 0 and not foes.any(func(e): return e.alive) or float(rule("goalFar")) > 0 and player.position.x >= float(rule("goalFar")) * TILE:
		finish()


func add_score(n: int, at: Vector2) -> void:
	n *= 2 if double_points > 0 else 1
	if n == 0:
		return
	score += n
	pops.append({"pos": at - Vector2(0, 60), "text": "+%d" % n, "life": 1.0})


func hurt(pit: bool, from: Vector2) -> void:
	var p = player
	if ending > 0 or (not pit and (inv > 0 or star > 0 or dash > 0 or god)):
		return
	if not pit and shield:
		shield = false
		inv = 1.0
		snd.fx("shieldpop")
		return
	if not god:
		lives -= 1
	hits += 1
	snd.fx("hurt")
	shake = 0.22
	freeze = 0.08
	burst(p.position, Color.WHITE, 12)
	if lives <= 0:
		p.visible = false
		end_kind = "over"
		ending = 0.9
		snd.stop_music()
		snd.quiet()
		snd.fx("over")
		return
	inv = 1.4
	climbing = false
	dash = 0
	if pit:
		p.position = respawn
		p.vel = Vector2.ZERO
		p.ground = null
		aim_camera(1.0)
		return
	knock = 0.2
	jumping = false
	if side:
		p.vel = Vector2(-640 if p.position.x < from.x else 640, -2 * p.num("jump", 3.2) * TILE / TIME_UP * 0.55)
		p.grounded = false
	else:
		p.vel = (p.position - from).normalized() * 900


func burst(at: Vector2, color: Color, n: int) -> void:
	for i in n:
		sparks.append({"pos": at, "vel": Vector2.from_angle(randf() * TAU) * randf_range(200, 700) - Vector2(0, 200), "life": randf_range(0.4, 0.8), "color": color, "size": randf_range(10, 24)})


func aim_camera(k: float) -> void:
	var half: Vector2 = VIEW / cam.zoom / 2
	var to = player.position + (Vector2(player.facing * 240, -120) if side else Vector2.ZERO)
	to.x = clampf(to.x, half.x, level.size.x - half.x) if level.size.x > half.x * 2 else level.size.x / 2      # a small level sits in the middle
	to.y = clampf(to.y, half.y, level.size.y - half.y) if level.size.y > half.y * 2 else level.size.y / 2
	cam.position = cam.position.lerp(to, k)
	for e in far_near:
		e.position.x = e.home.x + (cam.position.x - e.home.x) * (1.0 - e.depth)
		if e.depth < 1.0:
			e.position.y = e.home.y + (cam.position.y - e.home.y) * (1.0 - e.depth) * 0.4
	cam.offset = Vector2(randf_range(-1, 1), randf_range(-1, 1)) * shake * 120


func clock_text(t: float) -> String:
	return "%d:%04.1f" % [int(t / 60), fmod(t, 60)]


# ---------- which music fits this moment: the most pressing reason wins ----------
func event_song(k: String) -> String:
	return str(opts.get("songs", {}).get(k, ""))


func inside(e, extra := 0.0) -> bool:
	return absf(player.position.x - e.position.x) < e.box.x / 2 + extra and absf(player.position.y - e.position.y) < e.box.y / 2 + extra


func held(k: String, e, any := false):
	if e:
		hold[k] = [level_time, e]
	var q = hold.get(k)
	return q[1] if q and level_time - q[0] <= float(data.audio.get("stay", 3)) and (any or q[1].alive) else null


func step_sound(dt: float) -> void:
	think -= dt
	if think > 0 or ending > 0:
		return
	think = 0.1
	var view: Vector2 = VIEW / cam.zoom
	var boss = null
	var foe = null
	var theme = null
	var area = null
	var fight = null
	var small = INF
	for e in pieces:
		if not e.alive or e.gone:
			continue
		if e.role == "enemy":
			var d: Vector2 = (e.position - player.position).abs()
			if d.x < view.x * 0.62 and d.y < view.y * 0.9:
				if str(e.opt("theme", "")) != "":
					theme = e
				if e.is_on("boss"):
					boss = e
			if d.x < 1100 and d.y < 700:
				foe = e
			if str(e.opt("call", "")) != "" and not e.called and e.position.distance_to(player.position) < 1100:
				e.called = true
				snd.play(str(e.options.call))
		elif e.role == "music" and str(e.opt("song", "")) != "" and inside(e, e.num("reach", 0) * TILE):
			if e.is_on("foes"):
				if pieces.any(func(q): return q.alive and q.role == "enemy" and absf(q.position.x - e.position.x) < e.box.x / 2 and absf(q.position.y - e.position.y) < e.box.y / 2):
					fight = e
			elif e.box.x * e.box.y < small:
				small = e.box.x * e.box.y
				area = e
		elif e.role == "sound":
			step_spot(e)
	theme = held("theme", theme)
	boss = held("boss", boss)
	foe = held("battle", foe, true)
	if area and area.is_on("keep"):
		kept_song = str(area.options.song)
	if boss and not boss_seen:
		boss_seen = true
		snd.fx("bossin")
	if lives == 1 and int(data.lives) > 1:
		if not low_said:
			low_said = true
			snd.fx("low")
	else:
		low_said = false
	var timed = float(opts.get("timeLimit", 0)) > 0
	for q in [["star", star > 0, event_song("star")], ["encounter", theme != null, theme.options.theme if theme else ""], ["boss", boss != null, event_song("boss")], ["fight area", fight != null, fight.options.song if fight else ""], ["hurry", timed and time_left < 15, event_song("hurry")], ["area", area != null, area.options.song if area else ""], ["fast", fast > 0, event_song("fast")], ["water", in_water and side, event_song("water")], ["battle", foe != null, event_song("battle")], ["low", lives == 1 and int(data.lives) > 1, event_song("low")], ["area", kept_song != "", kept_song], ["level", true, str(opts.get("music", "none"))]]:
		if q[1] and str(q[2]) != "":
			snd.why = q[0]
			snd.music(str(q[2]), false, float(area.options.fade) if q[0] == "area" and area and area.options.has("fade") else -1.0)
			break
	snd.set_ambience(str(opts.get("amb", "none")), float(opts.get("ambVol", 0.5)))
	if timed and time_left < 10:
		warn -= 0.1
		if warn <= 0:
			warn = 0.5 if time_left < 5 else 1.0
			snd.fx("alarm")


func loops(e) -> bool:
	var ref = str(e.opt("snd", ""))
	return str(e.opt("mode", "near")) == "near" and (snd.files.has("amb:" + ref) or ref.begins_with("clip:"))


func wake_spots() -> void:
	for e in pieces:
		if e.role == "sound" and loops(e):
			snd.spot(e, str(e.options.snd), maxf(1, e.num("radius", 8)) * TILE, e.num("vol", 0.7))


func step_spot(e) -> void:
	if loops(e):
		return
	var ref = str(e.opt("snd", ""))
	if str(e.opt("mode", "near")) == "enter":
		var now = inside(e)
		if now and not e.inside and not (e.is_on("once") and e.rang):
			e.rang = true
			snd.play(ref, e.num("vol", 1.0))
		e.inside = now
		return
	var gap = Vector2(maxf(0, absf(player.position.x - e.position.x) - e.box.x / 2), maxf(0, absf(player.position.y - e.position.y) - e.box.y / 2)).length()
	var loud: float = e.num("vol", 0.7) * pow(clampf(1 - gap / (maxf(1, e.num("radius", 8)) * TILE), 0, 1), 2)
	if loud < 0.01:
		return
	e.left -= 0.1
	if e.left <= 0:
		var every: float = clampf(e.num("every", 3), 0.2, 120)
		e.left = every * randf_range(0.5, 1.5) if str(e.opt("mode")) == "random" else every
		snd.play(ref, loud)
