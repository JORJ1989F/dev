extends Node
## Joins the 2D and the 3D levels into one run: whose turn it is, and the score, hearts and items they share.
## 2D levels are played by scripts/game.gd, 3D levels by world3d/scripts/game.gd.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

const HOME := "res://main.tscn"
const ACTIONS := ["left", "right", "up", "down", "jump", "pause", "fire", "dash", "restart", "go", "back", "hit", "use", "run", "seed", "reset"]

var worlds := {}                 ## For each 3D level: its scene, and the game it came from.
var at := -1                     ## The 3D level being played, or -1.
var score := 0
var hearts := 3
var full := 3
var bag := {}                    ## Items kept between 3D levels of the same game.
var bag_from := ""
var had := {}
var result := {}                 ## How the last 3D level ended.
var filters := []                ## The filter of every level, or null.
var free := []                   ## Whether the player may zoom, for every level.
var near := 0.0                  ## The camera distance the level started with.


## The picture size, physics speed and controls each kind of level was made for.
func suit(three: bool) -> void:
	var w := get_tree().root
	w.content_scale_size = Vector2i(1920, 1080) if three else Vector2i(3840, 2160)
	w.content_scale_aspect = Window.CONTENT_SCALE_ASPECT_EXPAND if three else Window.CONTENT_SCALE_ASPECT_KEEP
	Engine.physics_ticks_per_second = 60 if three else 120
	Engine.time_scale = 1.0
	for a in ACTIONS:
		if InputMap.has_action(a):
			InputMap.erase_action(a)
	if three:
		Game._keys()
		var e := InputEventKey.new()
		e.physical_keycode = KEY_ESCAPE
		InputMap.action_add_event("pause", e)


## Called by the 2D game when a level starts. Gives back true when it is a 3D one.
func go(ix: int, two: Node) -> bool:
	if worlds.is_empty():
		worlds = two.data.get("worlds", {})
	if not worlds.has(str(ix)):
		return false
	filters = two.data.get("filters", [])
	free = two.data.get("free", [])
	var d: Dictionary = worlds[str(ix)]
	at = ix
	score = two.score
	hearts = two.lives
	full = maxi(1, int(two.data.lives))
	had = bag.duplicate() if d.from != "" and d.from == bag_from else {}
	bag_from = d.from
	Game.carried = {"items": had.duplicate(), "score": score, "health": 0, "ammo": 0}
	suit(true)
	get_tree().change_scene_to_file.call_deferred(d.scene)
	return true


## Called by the 3D game once its level stands.
func begun() -> void:
	if at < 0:
		return
	near = Game.main.camera_distance
	if at < filters.size() and filters[at] != null:
		var layer := CanvasLayer.new()
		layer.layer = 0
		var f := ColorRect.new()
		f.set_script(load("res://scripts/filter.gd"))
		layer.add_child(f)
		Game.main.add_child(layer)
		f.look(filters[at])
	var p = Game.player
	if p and "health" in p and "max_health" in p and hearts < full:
		p.health = maxi(1, roundi(float(p.max_health) * hearts / full))
	Game.say(Game.main.title + ". " + Game._help(), 6.0)


## The player's own zoom in a 3D level, where the level lets them: the wheel, plus and minus, 0 to go back.
func _unhandled_input(e: InputEvent) -> void:
	if at < 0 or at >= free.size() or not free[at] or Game.main == null or not e.is_pressed():
		return
	var k := 0.0
	if e is InputEventMouseButton:
		k = 1.1 if e.button_index == MOUSE_BUTTON_WHEEL_UP else 1.0 / 1.1 if e.button_index == MOUSE_BUTTON_WHEEL_DOWN else 0.0
	elif e is InputEventKey:
		k = 1.2 if e.keycode in [KEY_EQUAL, KEY_PLUS, KEY_KP_ADD] else 1.0 / 1.2 if e.keycode in [KEY_MINUS, KEY_KP_SUBTRACT] else -1.0 if e.keycode == KEY_0 else 0.0
	if k < 0.0:
		Game.main.camera_distance = near
	elif k > 0.0:
		Game.main.camera_distance = clampf(Game.main.camera_distance / k, near / 2.5, near / 0.4)


## Called by the 3D game when its level ends. The menus are the ones of the 2D game.
func over(won: bool, text: String, to := -1) -> void:
	var g := Game
	var part := float(hearts) / full
	if g.player and "health" in g.player and "max_health" in g.player and g.player.max_health > 0:
		part = float(g.player.health) / g.player.max_health
	var got := 0
	for k in g.items:
		got += maxi(0, int(g.items[k]) - int(had.get(k, 0)))
	bag = g.items.duplicate()
	result = {"won": won, "text": text, "to": to, "score": int(g.score) + got * 10, "lives": clampi(ceili(part * full), 1, 9) if won else 0,
		"time": g.time, "coins": g.has(g.main.main_item) if g.main.main_item != "" else 0, "total": g.main.main_total if g.main.main_item != "" else 0}
	home()


## Back to the 2D side.
func home() -> void:
	var g := Game
	get_tree().paused = false
	g.uncard()
	if g.hud:
		g.hud.queue_free()
	g.hud = null
	g.main = null
	g.player = null
	g.state = "intro"
	g.audio.reset()
	for p in g.audio.players + g.audio.voices:
		p.stop()
	g.audio.now = ""
	Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
	get_tree().change_scene_to_file.call_deferred(HOME)


## Called by the 2D game when it opens. Shows how the 3D level went, if there was one.
func come_back(two: Node) -> bool:
	worlds = two.data.get("worlds", {})
	if at < 0:
		return false
	var ix := at
	at = -1
	two.score = score
	if result.is_empty():
		two.to_title()
		return true
	two.load_level(ix)
	var r := result
	result = {}
	two.score = r.score
	two.lives = r.lives
	two.coins = r.coins
	two.coins_total = r.total
	two.level_time = r.time
	two.next_ix = r.to if r.to >= 0 and r.to < two.data.levels.size() and r.to != ix else -1
	two.show_menu("over" if not r.won else "won" if two.next_ix < 0 and ix >= two.data.levels.size() - 1 else "done")
	if r.text != "":
		two.menu_text.text = str(r.text) + "\n\n" + two.menu_text.text
	return true


## The other choices on the pause card of a 3D level.
func more(card: Control) -> void:
	if at < 0:
		return
	var v := card.get_child(0).get_child(0)
	for q in [["Restart level", func(): get_tree().paused = false; Game.restart()], ["Quit to title", func(): home()]]:
		var b := Button.new()
		b.text = "  " + q[0] + "  "
		b.add_theme_font_size_override("font_size", 34)
		b.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
		b.pressed.connect(q[1])
		v.add_child(b)
		v.move_child(b, v.get_child_count() - 2)
