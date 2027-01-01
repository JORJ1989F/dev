extends Node2D
## Runs the game: menus, levels, controls, camera, music, and showing on screen what the rules say.
## What pieces do is in scripts/rules.gd. Every level is its own scene in levels/, and game.json lists them with the sounds.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

const Rules = preload("res://scripts/rules.gd")
const Piece = preload("res://scripts/piece.gd")
const VIEW := Vector2(3840, 2160)
const KEYS := {"left": "ArrowLeft", "right": "ArrowRight", "up": "ArrowUp", "down": "ArrowDown", "jump": "Space", "dash": "ShiftLeft"}

var data := {}
var R = null                                            ## the rules, and everything in the level
var level: Node2D = null
var opts := {}
var level_ix := 0
var next_ix := -1
var turn := 0                                           ## still pieces take turns: a quarter of them is looked at each frame
var state := "title"
var pieces: Array = []
var kit := {}                                           ## how pieces look that appear during play
var clock := 0.0
var left_over := 0.0
var think := 0.0
var warn := 0.0
var low_said := false
var _plain := {}
var comfort = null
var run: Node = null                                    ## joins 2D and 3D levels, when the game has both

## The numbers other scripts ask for.
var score: float:
	get: return R.score
	set(v): R.score = v
var lives: int:
	get: return int(R.lives)
	set(v): R.lives = float(v)
var coins: int:
	get: return int(R.coinsGot)
	set(v): R.coinsGot = float(v)
var coins_total: int:
	get: return int(R.coinsTotal)
	set(v): R.coinsTotal = float(v)
var level_time: float:
	get: return R.levelTime
	set(v): R.levelTime = v
var side: bool:
	get: return R.side
var god: bool:
	get: return R.cheat.god
	set(v): R.cheat.god = v

const Talk = preload("res://scripts/talk.gd")
const WorldMap = preload("res://scripts/map.gd")
var world_map = null
var saved := {"done": 0, "open": {}}                     ## how far this player got
var talk = null                                         ## the conversation on the screen
var notes := []                                         ## notes that slide in: a quest, an achievement
var won_ach := {}                                       ## achievements this player has
var two := false                                        ## a second player joined on the title screen

@onready var snd := $Sound
@onready var cam := $Camera
@onready var fx := $Effects
@onready var hud := $Hud/Screen
@onready var menu := $Menu/Panel
@onready var menu_title := $Menu/Panel/Box/Title
@onready var menu_text := $Menu/Panel/Box/Text
@onready var menu_box := $Menu/Panel/Box/Buttons


# ---------- start ----------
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
	comfort = get_node_or_null("/root/Comfort")
	if comfort:
		comfort.fresh(false)
		if not comfort.changed.is_connected(_redraw_all):
			comfort.changed.connect(_redraw_all)
	snd.setup(data.audio)
	R = Rules.new()
	R.CAT_BY_ID = data.kit
	R.ROLES = data.roles
	if data.get("tools") is Dictionary:
		R.TOOLS = data.tools
	R.EVENTS = data.audio.events
	R.settings.difficulty = data.get("difficulty", "normal")
	R.project = {"accent": str(data.get("accent", "#f2b233")), "lives": float(data.lives), "hidden": data.get("hidden", []), "scenes": data.music.map(func(m): return {"music": m}), "audio": {"events": data.audio.get("own_events", {}), "stay": float(data.audio.get("stay", 3))}}
	for k in ["counters", "quests", "achs", "endings", "hud"]:
		if data.has(k):
			R.project[k] = data[k]
	talk = Talk.new()
	talk.game = self
	$Hud.add_child(talk)
	R.spoke.connect(func(e, lines): talk.begin(e, lines))
	R.noted.connect(func(head, name): notes.append([head, name, 4.0]))
	R.happened.connect(achievements)
	_read_progress()
	if data.get("map") is Dictionary and data.map.get("on", false):
		world_map = WorldMap.new()
		world_map.game = self
		world_map.visible = false
		var on_top := CanvasLayer.new()
		on_top.layer = 9
		add_child(on_top)
		on_top.add_child(world_map)
		world_map.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	R.countReset()
	R.lives = float(data.lives)
	R.heard.connect(func(sound, own): if state == "play": snd.play(own if own != "" else str(data.audio.get("sounds", {}).get(sound, sound))))
	R.hushed.connect(func(all): snd.quiet() if all else snd.stop_music())
	R.rumbled.connect(func(ms, power): for j in Input.get_connected_joypads(): Input.start_joy_vibration(j, power * 0.6, power, ms / 1000.0))
	R.ended.connect(func(kind): show_menu(kind))
	for n in [hud, fx, $Sky/Picture, $Sky/Weather, $Over/Weather, $Over/Dark, $Look/Filter, $Look/Style, $Touch/Buttons]:
		n.game = self
	if run and run.come_back(self):
		return
	load_level(0)
	show_menu("title")


func _redraw_all() -> void:
	propagate_call("queue_redraw")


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
			if str(data.get("story", "")) != "":
				menu_text.text = str(data.story) + "\n\n" + menu_text.text
			list = [["Play", func(): two = false; begin_run()], ["Quit", func(): get_tree().quit()]]
			if data.get("two", false):
				list.insert(1, ["Two players", func(): two = true; begin_run()])
			if comfort:
				list.insert(list.size() - 1, ["Comfort and keys", func(): comfort.open()])
		"pause":
			menu_title.text = "Paused"
			menu_text.text = level.title
			list = [["Resume", resume], ["Restart level", func(): R.score = R.score0; start(level_ix, false)], ["Quit to title", to_title]]
			if comfort:
				list.insert(2, ["Comfort and keys", func(): comfort.open()])
			if can_zoom():
				list.insert(2, ["Zoom: %d%%" % roundi(R.uz * 100), func(): R.uz = {0.5: 0.75, 0.75: 1.0, 1.0: 1.5, 1.5: 2.0}.get(snappedf(R.uz, 0.25), 0.5); show_menu("pause")])
		"done":
			menu_title.text = "Level complete"
			R.storyEvent("level", str(level_ix), 1)
			menu_text.text = "Score %d   Time %s   Collected %d of %d" % [int(score), clock_text(level_time), coins, coins_total]
			var to: int = next_ix if next_ix >= 0 else int(R.jumpTo) if R.jumpTo >= 0 else int(R.nextIx(level_ix))
			saved.done = maxi(int(saved.get("done", 0)), int(R.nextIx(level_ix)))
			if R.jumpTo >= 0:
				saved.open[str(to)] = true
			_keep()
			list = [["To the map" if world_map else "Next level", func(): show_map(to) if world_map else start(to, false)]]
		"won":
			var end := {"title": "You win", "text": ""}
			for q in data.get("endings", []):
				if str(q.get("count", "")) == "" or R.enough(str(q.count), str(q.get("op", "least")), float(q.get("n", 1))):
					end = q
					break
			menu_title.text = str(end.title) if str(end.title) != "" else "You win"
			menu_text.text = (str(end.text) + "\n\n" if str(end.text) != "" else "") + "Score %d\n\n%s" % [int(score), data.credits]
			list = [["Play again", func(): start(0, true)], ["Quit to title", to_title]]
		"over":
			menu_title.text = "Game over"
			menu_text.text = "You reached " + level.title
			list = [["Try again", func(): come_back() if R.player and R.player.p.get("kit") else try_again()], ["Quit to title", to_title]]
	var own: Dictionary = data.get("screens", {}).get(kind, {})
	_dress(own)
	for q in list:
		var does := str({"Play": "play", "Two players": "two", "Comfort and keys": "settings", "Quit": "full", "Resume": "resume", "Restart level": "restart", "Quit to title": "quit", "Next level": "next", "To the map": "next", "Play again": "again", "Try again": "retry"}.get(q[0], "zoom"))
		if own.get("off", []).has(does) and does != "full":
			continue
		var b = Button.new()
		b.text = str(own.get("names", {}).get(does, q[0]))
		b.custom_minimum_size = Vector2(900, 130)
		b.add_theme_font_size_override("font_size", 64)
		_dress_button(b, own)
		b.pressed.connect(func(): snd.fx("menu"); q[1].call())
		menu_box.add_child(b)
	if menu_box.get_child_count() > 0:
		menu_box.get_child(0).grab_focus.call_deferred()
	if kind != "pause":
		snd.quiet()
		var song = R.eventSong(kind)
		snd.why = kind
		if song != "":
			snd.music(song, kind != "title")
		else:
			snd.stop_music()


## A screen with a look of its own: the picture behind it, where things sit, and the letters. The studio drew the picture.
func _dress(own: Dictionary) -> void:
	var panel: ColorRect = menu
	var box: VBoxContainer = menu_title.get_parent()
	if not _plain.has("panel"):
		_plain = {"panel": panel.color, "title": menu_title.get_theme_color("font_color")}
		_plain.pic = TextureRect.new()
		_plain.pic.set_anchors_preset(Control.PRESET_FULL_RECT)
		_plain.pic.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		_plain.pic.mouse_filter = Control.MOUSE_FILTER_IGNORE
		panel.add_child(_plain.pic)
		panel.move_child(_plain.pic, 0)
	var on := not own.is_empty()
	_plain.pic.visible = on
	panel.color = Color(0, 0, 0, 0) if on else _plain.panel
	var place := str(own.get("place", "mid"))
	box.anchor_left = 0.56 if place == "right" else 0.0
	box.anchor_right = 0.44 if place == "left" else 1.0
	box.offset_left = 230.0 if place == "left" else 0.0
	box.offset_right = -230.0 if place == "right" else 0.0
	box.offset_bottom = -90.0 if place == "low" else 0.0
	box.alignment = BoxContainer.ALIGNMENT_END if place == "low" else BoxContainer.ALIGNMENT_CENTER
	var side := HORIZONTAL_ALIGNMENT_LEFT if place == "left" else HORIZONTAL_ALIGNMENT_RIGHT if place == "right" else HORIZONTAL_ALIGNMENT_CENTER
	menu_title.horizontal_alignment = side
	menu_text.horizontal_alignment = side
	menu_box.size_flags_horizontal = Control.SIZE_SHRINK_BEGIN if place == "left" else Control.SIZE_SHRINK_END if place == "right" else Control.SIZE_SHRINK_CENTER
	for k in ["font", "font_color", "font_outline_color", "font_shadow_color", "outline_size", "shadow_offset_x", "shadow_offset_y", "shadow_outline_size"]:
		if k == "font":
			menu_title.remove_theme_font_override(k)
		elif k.ends_with("color"):
			menu_title.remove_theme_color_override(k)
		else:
			menu_title.remove_theme_constant_override(k)
	menu_title.add_theme_color_override("font_color", _plain.title)
	menu_title.add_theme_font_size_override("font_size", 200)
	menu_title.uppercase = false
	menu_text.remove_theme_color_override("font_color")
	menu_box.add_theme_constant_override("separation", 48 if own.has("btn") else 24)
	if not on:
		return
	_plain.pic.texture = load("res://" + str(own.f))
	if str(own.get("head", "")) != "":
		menu_title.text = str(own.head)
	if str(own.get("text", "")) != "":
		menu_text.text = str(own.text) + "\n\n" + menu_text.text
	if own.has("font"):
		menu_title.add_theme_font_override("font", load("res://" + str(own.font)))
	var k := float(own.get("size", 1))
	menu_title.uppercase = bool(own.get("upper", true))
	menu_title.add_theme_font_size_override("font_size", int(200 * k))
	menu_title.add_theme_color_override("font_color", Color(str(own.col)))
	menu_text.add_theme_color_override("font_color", Color(str(own.words)))
	match str(own.get("style", "plain")):
		"outline":
			menu_title.add_theme_color_override("font_outline_color", Color(str(own.col2)))
			menu_title.add_theme_constant_override("outline_size", 34)
		"glow":
			menu_title.add_theme_color_override("font_outline_color", Color(Color(str(own.col2)), 0.45))
			menu_title.add_theme_constant_override("outline_size", 54)
		"shadow":
			menu_title.add_theme_color_override("font_shadow_color", Color(str(own.col2)))
			menu_title.add_theme_constant_override("shadow_offset_x", 9)
			menu_title.add_theme_constant_override("shadow_offset_y", 11)


func _dress_button(b: Button, own: Dictionary) -> void:
	var q = own.get("btn")
	if not q is Dictionary:
		return
	b.custom_minimum_size = Vector2(q.w, q.h)
	b.add_theme_font_size_override("font_size", int(q.size))
	b.add_theme_font_override("font", load("res://" + str(q.font)))
	for c in ["font_color", "font_hover_color", "font_focus_color", "font_pressed_color", "font_hover_pressed_color"]:
		b.add_theme_color_override(c, Color(str(q.ink)))
	for s in ["normal", "hover", "pressed", "focus"]:
		var x := StyleBoxTexture.new()
		x.texture = load("res://" + str(q.f))
		x.set_expand_margin_all(float(q.m))
		x.modulate_color = Color(1, 1, 1, 1) if s == "normal" else Color(0.86, 0.86, 0.86) if s == "pressed" else Color(1.16, 1.16, 1.16)
		if s == "focus":
			x.draw_center = true
		b.add_theme_stylebox_override(s, x)


func begin_run() -> void:
	if world_map:
		score = 0.0
		R.totalTime = 0.0
		R.countReset()
		lives = int(R.startMax())
		show_map(mini(int(saved.get("done", 0)), data.levels.size() - 1))
	else:
		start(0, true)


func show_map(i: int) -> void:
	menu.get_parent().visible = false
	state = "map"
	world_map.open_map(clampi(i, 0, data.levels.size() - 1))


func _keep() -> void:
	var f := FileAccess.open("user://progress.json", FileAccess.WRITE)
	if f:
		f.store_string(JSON.stringify(saved))


func to_title() -> void:
	load_level(0)
	show_menu("title")


func resume() -> void:
	menu.get_parent().visible = false
	state = "play"
	R.state = "play"
	think = 0.0
	wake_spots()


func start(ix: int, fresh: bool) -> void:
	if fresh:
		score = 0.0
		R.totalTime = 0.0
		R.countReset()
		lives = int(R.startMax())
	next_ix = -1
	if run and run.go(ix, self):
		return
	load_level(ix)
	resume()
	var said := str(data.get("intros", [])[ix]) if ix < data.get("intros", []).size() else ""
	if said != "":
		var lines := []
		for t in said.split("\n\n", false):
			lines.append({"w": "", "a": R.player.o.a if R.player else "", "t": t})
		tell(lines)


## Words in the conversation box that belong to nobody on the stage.
func tell(lines: Array) -> void:
	for l in lines:
		l.merge({"go": "", "count": "", "by": 1, "on": "", "give": "", "quest": "", "c": []})
	R.spoke.emit(R.player, lines)


func try_again() -> void:
	lives = int(R.startMax())
	R.score = R.score0
	start(level_ix, false)


## An adventure goes on from the last lamp post.
func come_back() -> void:
	R.comeBack()
	resume()


func toggle_pause() -> void:
	if state == "play" and not R.ending:
		snd.stop_music()
		snd.quiet()
		show_menu("pause")
	elif state == "pause":
		resume()


func _unhandled_input(e: InputEvent) -> void:
	if e.is_echo():
		return
	if e.is_action_pressed("pause"):
		toggle_pause()
	if state != "play":
		return
	if talk.open:
		if e.is_action_pressed("jump") or e.is_action_pressed("fire"):
			talk.hurry()
		return
	if R.mateMode == "swap" and (e is InputEventKey and e.pressed and e.physical_keycode in [KEY_TAB, KEY_Q, KEY_E] or e is InputEventJoypadButton and e.pressed and e.button_index == JOY_BUTTON_Y):
		R.swapHero()
		return
	if R.player and R.player.p.get("kit") and R.mateMode != "swap" and e.is_pressed() and not e.is_echo():
		if e is InputEventKey and e.physical_keycode in [KEY_TAB, KEY_E, KEY_Q]:
			R.kitNext(-1.0 if e.physical_keycode == KEY_Q else 1.0)
			return
		if e is InputEventJoypadButton and e.button_index in [JOY_BUTTON_LEFT_SHOULDER, JOY_BUTTON_RIGHT_SHOULDER]:
			R.kitNext(-1.0 if e.button_index == JOY_BUTTON_LEFT_SHOULDER else 1.0)
			return
	if R.mateMode == "two" and R.mates.size() > 0 and _second(e):
		return
	if can_zoom():
		if e is InputEventMouseButton and e.pressed and e.button_index in [MOUSE_BUTTON_WHEEL_UP, MOUSE_BUTTON_WHEEL_DOWN]:
			zoom_by(1.1 if e.button_index == MOUSE_BUTTON_WHEEL_UP else 1.0 / 1.1)
		elif e is InputEventKey and e.pressed and e.keycode in [KEY_EQUAL, KEY_PLUS, KEY_KP_ADD]:
			zoom_by(1.2)
		elif e is InputEventKey and e.pressed and e.keycode in [KEY_MINUS, KEY_KP_SUBTRACT]:
			zoom_by(1.0 / 1.2)
		elif e is InputEventKey and e.pressed and e.keycode == KEY_0:
			R.uz = 1.0
	if e.is_action_pressed("jump"):
		jump_pressed()
	if e.is_action_pressed("fire"):
		R.fire()
	if e.is_action_pressed("dash") and R.player:
		R.player.wantDash = true
	if e.is_action_pressed("up") and side and R.player and not R.player.climb and not R.ladderAt(R.player):
		R.pressJump()


## The second player's keys: arrow keys, Enter to fire, right Shift to dash. With two controllers, the last one.
func _second(e: InputEvent) -> bool:
	var q = R.mates[0]
	if e is InputEventKey and e.physical_keycode in [KEY_LEFT, KEY_RIGHT, KEY_UP, KEY_DOWN, KEY_ENTER, KEY_KP_ENTER, KEY_SLASH] or e is InputEventKey and e.physical_keycode == KEY_SHIFT and e.location == KEY_LOCATION_RIGHT:
		if e.pressed:
			if e.physical_keycode == KEY_UP and side:
				q.sincePress = 0.0
			elif e.physical_keycode in [KEY_ENTER, KEY_KP_ENTER, KEY_SLASH]:
				_fire_as(q)
			elif e.physical_keycode == KEY_SHIFT:
				q.wantDash = true
		return true
	var pads := Input.get_connected_joypads()
	if e is InputEventJoypadButton and pads.size() > 0 and e.device == pads[-1]:
		if e.pressed:
			match e.button_index:
				JOY_BUTTON_A: q.sincePress = 0.0
				JOY_BUTTON_X: _fire_as(q)
				JOY_BUTTON_B: q.wantDash = true
		return true
	return false


func _fire_as(q) -> void:
	var was = R.player
	R.player = q
	R.fire()
	R.player = was


## Achievements: kept for this player between games.
func _read_progress() -> void:
	var g := FileAccess.open("user://progress.json", FileAccess.READ)
	if g:
		var k = JSON.parse_string(g.get_as_text())
		if k is Dictionary:
			saved.merge(k, true)
	var f := FileAccess.open("user://achievements.json", FileAccess.READ)
	if f:
		var q = JSON.parse_string(f.get_as_text())
		if q is Dictionary:
			won_ach = q


func achievements(kind: String, key: String, n: float) -> void:
	for a in data.get("achs", []):
		if won_ach.has(a.id):
			continue
		var ok := false
		var here: bool = str(a.key) == "" or str(a.key) == str(data.get("ids", [])[level_ix] if data.get("ids", []).size() > level_ix else "")
		match str(a.when):
			"level": ok = kind == "level" and here and (str(a.key) != "" or level_ix + 1 >= int(a.n))
			"finish": ok = kind == "finish"
			"all": ok = kind == "level" and here and coins_total > 0 and coins >= coins_total
			"nohit": ok = kind == "level" and here and R.hits == 0
			"time": ok = kind == "level" and here and level_time <= float(a.n)
			"score": ok = R.score >= float(a.n)
			"count": ok = kind == "count" and key == str(a.key) and n >= float(a.n)
			"quest": ok = kind == "quest" and (str(a.key) == "" or str(a.key) == key)
		if ok:
			won_ach[a.id] = true
			notes.append(["Achievement", str(a.name), 4.0])
			snd.fx("win")
			var f := FileAccess.open("user://achievements.json", FileAccess.WRITE)
			if f:
				f.store_string(JSON.stringify(won_ach))


## Jump on the ground, fire when seen from above.
func jump_pressed() -> void:
	if side:
		R.pressJump()
	else:
		R.fire()


func can_act(k: String) -> bool:
	var p: Dictionary = R.player.p
	return R.T(p.get("shoot") or p.get("sword") or p.get("bomb") or R.canFire()) if k == "fire" else R.T(p.get("dash") or p.get("blink") or p.get("sprint") or p.get("recall") or p.get("grapple"))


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
	pieces = level.get_children().filter(func(c): return c is Piece)
	var s: Dictionary = opts.duplicate(true)
	s.merge({"id": str(level_ix), "name": level.title, "w": float(level.size.x), "h": float(level.size.y), "objects": pieces.map(func(c): return c.as_placed())}, true)
	R.project.scenes[level_ix] = s
	R.twoOn = two
	R.loadLevel(float(level_ix))
	for e in R.ents:
		e.node = e.o.get("node")
	R.state = "play"
	R.muHold = {}
	R.muKeep = ""
	R.bossSeen = false
	low_said = false
	left_over = 0.0
	place_camera()
	turn = 0
	show_pieces()


# ---------- every frame ----------
func _physics_process(dt: float) -> void:
	if state != "play" or talk.open:
		return
	for q in notes:
		q[2] -= dt
	while notes.size() > 0 and notes[0][2] <= 0.0:
		notes.pop_front()
	if R.freeze > 0:
		R.freeze -= dt
		return
	R.held.clear()
	for a in KEYS:
		if Input.is_action_pressed(a) and a in ["jump", "dash"]:
			R.held[KEYS[a]] = true
	R.stick_x = Input.get_axis("left", "right")
	R.stick_y = Input.get_axis("up", "down")
	if side and Input.is_action_pressed("up") and not Input.is_action_pressed("jump"):
		R.held["ArrowUp"] = true
		R.stick_y = 0.0
	if R.mateMode == "two" and R.mates.size() > 0:
		_two_inputs()
	left_over += dt
	while left_over >= R.STEP - 0.0001 and state == "play":
		left_over -= R.STEP
		R.step(R.STEP)
	if state == "play" and R.kitSaid != "" and R.kitShowT <= 0:
		var k: String = R.kitSaid
		var what: Dictionary = data.get("tools", {}).get(k, {})
		R.kitSaid = ""
		tell([{"w": what.get("n", ""), "a": what.get("a", ""), "t": what.say if str(what.get("say", "")) != "" else "One more heart. You can carry %d now, and all of them are full." % int(R.topHearts())}])
	if state == "play":
		step_sound(dt)


func _two_inputs() -> void:
	for k in {"KeyA": KEY_A, "KeyD": KEY_D, "KeyW": KEY_W, "KeyS": KEY_S, "ArrowLeft": KEY_LEFT, "ArrowRight": KEY_RIGHT, "ArrowUp": KEY_UP, "ArrowDown": KEY_DOWN}.keys():
		R.held.erase(k)
	for k in [["KeyA", KEY_A, "left"], ["KeyD", KEY_D, "right"], ["KeyW", KEY_W, "up"], ["KeyS", KEY_S, "down"], ["ArrowLeft", KEY_LEFT], ["ArrowRight", KEY_RIGHT], ["ArrowUp", KEY_UP], ["ArrowDown", KEY_DOWN]]:
		if comfort.down(k[2], k[1]) if comfort and k.size() > 2 else Input.is_physical_key_pressed(k[1]):
			R.held[k[0]] = true
	var pads := Input.get_connected_joypads()
	R.stick_x = 0.0
	R.stick_y = 0.0
	R.stick2_x = 0.0
	R.stick2_y = 0.0
	R.jump2 = false
	if pads.size() > 0:
		R.stick2_x = Input.get_joy_axis(pads[-1], JOY_AXIS_LEFT_X)
		R.stick2_y = Input.get_joy_axis(pads[-1], JOY_AXIS_LEFT_Y)
		R.jump2 = Input.is_joy_button_pressed(pads[-1], JOY_BUTTON_A)
	if pads.size() > 1:
		R.stick_x = Input.get_joy_axis(pads[0], JOY_AXIS_LEFT_X)
		R.stick_y = Input.get_joy_axis(pads[0], JOY_AXIS_LEFT_Y)


func _process(dt: float) -> void:
	if R == null or level == null:
		return
	if state != "pause":
		clock += dt
	if state == "play":
		R.updateCamera(dt, false, 1.0)
	place_camera()
	show_pieces()


## Whether the player may zoom in this level, and by how much they did.
func can_zoom() -> bool:
	return R.scene.get("cam") is Dictionary and R.T(R.scene.cam.get("zoomable"))


func zoom_by(k: float) -> void:
	R.uz = clampf(R.uz * k, 0.4, 2.5)
	if absf(R.uz - 1.0) < 0.06:
		R.uz = 1.0


func place_camera() -> void:
	cam.zoom = Vector2.ONE * R.zoom
	cam.position = Vector2(R.camX + R.vw / 2.0, R.camY + R.vh / 2.0)
	cam.offset = Vector2(randf_range(-0.5, 0.5), randf_range(-0.5, 0.5)) * 36.0 * R.shake / 0.22 if R.shake > 0 else Vector2.ZERO


## What the camera shows, in level coordinates.
func view_box() -> Rect2:
	return Rect2(R.camX, R.camY, R.vw, R.vh)


func is_dark() -> bool:
	return R.T(R.isDark())


## Moves every picture to where the rules say its piece is, and shows how it is doing.
func show_pieces() -> void:
	var view := view_box().grow(700)
	var centre := view_box().get_center()
	turn += 1
	var i := turn
	for e in R.ents:
		i += 1
		if e.node == null:
			e.node = appear(e)
		elif i % 4 != 0 and e.role in ["none", "solid", "platform", "water", "ladder"] and e.m == null and R.num(e.o.get("depth"), 1.0) == 1.0 and turn > 1:
			continue
		var n: Node2D = e.node
		var hidden: bool = not e.alive or R.N(e.gone) > 0 or e.hid2 or (e == R.player and (e.inCannon or R.T(e.gone) or R.noPlayer)) or (e.role in ["music", "sound"] and not e.p.get("seen"))
		if hidden:
			n.visible = false
			continue
		var d: float = R.num(e.o.get("depth"), 1.0)
		var at := Vector2(e.x, e.y)
		if d != 1.0:
			at += (centre - at) * Vector2(1.0 - d, (1.0 - d) * 0.4 if d < 1.0 else 0.0)
		n.visible = view.has_point(at) or view.intersects(Rect2(at - n.box, n.box * 2.0))
		if n.visible:
			show_piece(e, n, at, d)


func show_piece(e, n: Node2D, at: Vector2, d: float) -> void:
	var s: Dictionary = e.s
	if s.get("shake"):
		at.x += sin(R.tLevel * 70.0) * 5.0
	n.position = at
	n.rotation = deg_to_rad(R.N(e.o.get("rot")) + R.N(s.get("spin")))
	var alpha := 0.6 + d * 0.4 if d < 1.0 and not e.o.get("clear") else 1.0
	var facing := -1.0 if e.o.get("flip") else 1.0
	var frame := 0
	var turn := 0.0
	if e == R.player or R.mates.has(e):
		if side or not (e.p.get("car") or n.asset == "hero-ship"):
			facing = e.facing if e.facing != 0 else 1.0
		else:
			facing = 1.0
			turn = e.aimA
		if e.inv > 0 and int(floorf(e.inv * 12.0)) % 2 == 0:
			alpha *= 0.45
		if n.ways > 0:
			facing = 1.0
			var d4 := (0 if cos(e.aimA) > 0 else 2) if absf(cos(e.aimA)) > 0.72 else (1 if sin(e.aimA) > 0 else 3)
			frame = d4 * 6
			if e.swordT > 0:
				frame += 5
			elif absf(e.vx) + absf(e.vy) > 60:
				frame += 1 + int(R.N(e.walk) * 1.4) % 4
			s["d4"] = d4
		elif n.frames >= 11:
			if side and not e.grounded and not e.climb:
				frame = 9 if e.vy < 0 else 10
			elif absf(e.vx) > 60 or (not side or e.climb) and absf(e.vy) > 60:
				frame = 1 + int(fposmod(R.N(e.walk), TAU) / TAU * 8.0) % 8
	else:
		if s.get("facing") != null:
			facing *= signf(R.num(s.facing, 1.0))
		if s.get("aimA") != null and e.p.get("move") == "turret":
			turn = s.aimA
			facing = 1.0
		if s.get("blink"):
			alpha *= 0.45
		if n.ways > 0:
			var go := Vector2(e.x - e.px, e.y - e.py)
			if go.length() > 0.2:
				s["d4"] = (0 if go.x > 0 else 2) if absf(go.x) > absf(go.y) else (1 if go.y > 0 else 3)
			facing = 1.0
			frame = int(R.num(s.get("d4"), 1.0)) * 6 + (1 + int(clock * 8.0) % 4 if go.length() > 0.2 else 0)
		elif n.frames > 1:
			frame = int(clock * 8.0) % n.frames
	if e.ghosted:
		alpha *= 0.28
	if e.p.get("foeWall") and e.role == "solid":
		alpha *= 0.35
	var look := ""
	if s.get("off") and n.states.has("off"):
		look = "off"
	elif s.get("off") and not s.get("warn") and e.role == "hazard":
		alpha *= 0.25
	if s.get("warn") and n.states.has("warn"):
		look = "warn"
	if R.N(s.get("open")) > 0.5:
		look = "open"
	elif s.get("on"):
		look = "on"
	elif R.N(s.get("charge")) > 0:
		look = "charge"
	if e.role == "gate" and not n.states.has("open"):
		alpha *= 1.0 - 0.85 * R.N(s.get("open"))
	if R.RU.get("tall") and not side:
		n.z_index = 0 if n.flat or e.role == "floor" or e.role == "teleport" and n.flat else 4 + clampi(int((e.y + e.hoy + e.hh) / 6.0), 0, 4000)
		fx.z_index = 4050
	n.modulate.a = alpha * R.num(n.get_meta("clear", 1.0), 1.0)
	var size := Vector2(e.w / n.box.x, e.h / n.box.y)
	var squeeze: float = R.num(s.get("sy"), 1.0) * (1.0 - 0.3 * R.N(s.get("squash")))
	n.change(frame, look, facing < 0, turn, size, squeeze)


## A piece that was not in the level when it started: a coin from a block, a small slime, a cloud under the hero.
func appear(e) -> Node2D:
	var n := Piece.new()
	var from = e.o.get("node")
	if from:
		n.look_like(from.look())
	else:
		var k: Dictionary = kit.get(e.o.a, {})
		if k.is_empty() and data.kit.has(e.o.a):
			var q: Dictionary = data.kit[e.o.a]
			if q.has("art"):
				k = {"art": [load("res://" + str(q.art))], "frames": q.frames, "art_size": Vector2(q.art_w, q.art_h), "box": Vector2(q.w, q.h)}
			else:
				for c in pieces:
					if c.asset == e.o.a:
						k = c.look()
						break
			kit[e.o.a] = k
		n.look_like(k)
	n.role = e.role
	n.asset = str(e.o.a)
	level.add_child(n)
	return n


func clock_text(t: float) -> String:
	return "%d:%04.1f" % [int(t / 60), fmod(t, 60)]


# ---------- music and sound: the rules pick the song that fits the moment ----------
func step_sound(dt: float) -> void:
	think -= dt
	if think > 0 or R.ending or R.T(R.player.gone):
		return
	think = 0.1
	if R.lives == 1 and R.startMax() > 1:
		if not low_said:
			low_said = true
			snd.fx("low")
	else:
		low_said = false
	var m: Array = R.pickMusic()
	snd.why = R.muWhy
	snd.music("" if m[0] == null else str(m[0]), false, -1.0 if m[1] == null else float(m[1]))
	snd.set_ambience(str(opts.get("amb", "none")), R.num(opts.get("ambVol"), 0.5))
	if R.N(opts.get("timeLimit")) > 0 and R.timeLeft < 10 and R.timeLeft > 0:
		warn -= 0.1
		if warn <= 0:
			warn = 0.5 if R.timeLeft < 5 else 1.0
			snd.fx("alarm")
	for e in R.ents:
		if e.role == "enemy" and e.p.get("call") and e.alive and not e.called and Vector2(e.x - R.player.x, e.y - R.player.y).length() < 1100:
			e.called = true
			snd.play(str(e.p.call))
		elif e.role == "sound" and e.p.get("snd"):
			step_spot(e)


func loops(e) -> bool:
	var ref = str(e.p.get("snd", ""))
	return str(e.p.get("mode", "near")) == "near" and (snd.files.has("amb:" + ref) or ref.begins_with("clip:"))


func wake_spots() -> void:
	for e in R.ents:
		if e.role == "sound" and e.p.get("snd") and loops(e) and e.node:
			snd.spot(e.node, str(e.p.snd), maxf(1, R.num(e.p.get("radius"), 8)) * R.TILE, R.num(e.p.get("vol"), 0.7))


func step_spot(e) -> void:
	if loops(e):
		return
	var ref := str(e.p.snd)
	var on: bool = e.alive and not R.N(e.gone) > 0
	if str(e.p.get("mode", "near")) == "enter":
		var now: bool = on and R.T(R.within(e, 0.0))
		if now and not e.inside and not (e.p.get("once") and e.rang):
			e.rang = true
			snd.play(ref, R.num(e.p.get("vol"), 1.0))
		e.inside = now
		return
	var gap := Vector2(maxf(0, absf(R.player.x - e.x) - e.w / 2), maxf(0, absf(R.player.y - e.y) - e.h / 2)).length()
	var loud: float = R.num(e.p.get("vol"), 0.7) * pow(clampf(1 - gap / (maxf(1, R.num(e.p.get("radius"), 8)) * R.TILE), 0, 1), 2)
	if not on or loud < 0.01:
		return
	e.sndT = R.N(e.sndT) - 0.1
	if e.sndT <= 0:
		var every: float = clampf(R.num(e.p.get("every"), 3), 0.2, 120)
		e.sndT = every * randf_range(0.5, 1.5) if str(e.p.get("mode")) == "random" else every
		snd.play(ref, loud)
