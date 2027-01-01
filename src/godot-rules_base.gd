extends RefCounted
## What rules.gd stands on: the sizes of the world, small helpers, and the ground sorted by columns so big levels stay fast.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

signal heard(sound: String, own: String)                ## a sound effect to play
signal ended(kind: String)                              ## the level is over: done, won or over
signal rumbled(ms: float, power: float)
signal spoke(who, lines: Array)                       ## somebody starts a conversation
signal noted(head: String, name: String)                ## a new quest, a quest done, an achievement
signal happened(kind: String, key: String, n: float)    ## what achievements listen for
signal hushed(all: bool)                               ## the music stops, or everything does

const Thing = preload("res://scripts/thing.gd")
const TILE := 120.0
const VW := 3840.0
const VH := 2160.0
const STEP := 1.0 / 120.0
const COLUMN := 600.0
const LIGHTS := {"sc-torch": 2, "sc-lamp": 2, "sc-campfire": 2, "lv-lava": 1, "lv-portal": 1, "sc-neon": 1, "sc-pumpkin": 1, "t-lavarock": 1, "mc-laser": 1, "sc-crystal": 1, "sc-terminal": 1, "sc-lighthouse": 2, "mc-tele": 1}
const CH := {"A": "#f2b233", "B": "#35c3e8", "C": "#e85fd0", "D": "#57c27a", "E": "#ff7a4d", "F": "#8e7bff", "G": "#c6e04a", "H": "#ff5a6e", "I": "#4ad9b6", "J": "#c9a27a", "K": "#9fb4c8", "L": "#f7f2e4"}
const JUMP := ["Space", "ArrowUp", "KeyW", "KeyZ"]

var project := {"lives": 3, "scenes": [], "audio": {"events": {}, "stay": 3.0}, "counters": [], "quests": [], "achs": [], "endings": [], "hud": {"size": 1.0, "text": 1.0, "icon": "own", "says": "above"}}
var settings := {"effects": true, "shake": true, "difficulty": "normal"}
var TOOLS := {}                                         ## tools a hero can find and keep: name, words, picture
var TOOLKEYS := ["sword", "bow", "bombs", "lamp", "glove", "fins"]
var CAT_BY_ID := {}                                     ## pieces that can appear during play: size, colours, options
var ROLES := {}                                         ## what each kind of piece starts with
var EVENTS := []
var held := {}                                          ## keys that are down
var stick_x := 0.0
var stick_y := 0.0
var stick2_x := 0.0
var stick2_y := 0.0
var jump2 := false
var luck := -1.0                                        ## tests set this, so every roll of the dice comes out the same
var cheat := {"god": false}
var _expr := {}
var _cols := []
var _plat_cols := []
var _live := []


# ---------- small helpers ----------
func N(v) -> float:
	match typeof(v):
		TYPE_FLOAT, TYPE_INT, TYPE_BOOL:
			return float(v)
		TYPE_STRING:
			return v.to_float()
	return 0.0


func T(v) -> bool:
	return true if v else false


func num(v, d: float) -> float:
	var n := N(v)
	return n if n != 0.0 else d


func S(v) -> String:
	if v is float and is_equal_approx(v, roundf(v)) and absf(v) < 1e15:
		return str(int(roundf(v)))
	return "" if v == null else str(v)


func orr(a, b) -> Variant:
	return a if a or (a is Dictionary) or (a is Array) else b


func same(a, b) -> bool:
	return typeof(a) == typeof(b) and a == b


func at(list, i) -> Variant:
	if list is Dictionary:
		return list.get(i)
	if list == null:
		return null
	var k := int(i)
	return list[k] if k >= 0 and k < list.size() else null


func find_in(list: Array, f: Callable) -> Variant:
	for q in list:
		if f.call(q):
			return q
	return null


func cut(list: Array, from: float, n: float) -> void:
	for i in int(n):
		if list.size() > int(from):
			list.remove_at(int(from))


func less(t, k: String, by) -> float:
	var v := N(t.get(k)) - N(by)
	t.set(k, v)
	return v


func thing(d: Dictionary):
	var t = Thing.new()
	for k in d:
		t.set(k, d[k])
	return t


func merged(list: Array) -> Dictionary:
	var d := {}
	for q in list:
		if q:
			d.merge(q, true)
	return d


func rnd(v: float) -> float:
	return floorf(v + 0.5)


func hyp(a: float, b: float) -> float:
	return sqrt(a * a + b * b)


func dice() -> float:
	return luck if luck >= 0.0 else randf()


func rx(pattern: String, s) -> bool:
	if not _expr.has(pattern):
		_expr[pattern] = RegEx.create_from_string(pattern)
	return _expr[pattern].search(S(s)) != null


func uid() -> String:
	return "o" + str(randi())


# ---------- pieces ----------
func makeObject(a, x, y, extra = null) -> Dictionary:
	var d: Dictionary = CAT_BY_ID.get(a, {})
	var o := {"id": uid(), "a": a, "x": x, "y": y, "w": 120.0, "h": 120.0, "rot": 0.0, "flip": false, "color": "#ffffff", "color2": "#ffffff", "role": "none", "p": {}, "m": null, "text": null, "name": null}
	o.merge(d.duplicate(true), true)
	if extra:
		o.merge(extra, true)
	return o


func counterOf(id):
	for c in project.get("counters", []):
		if c.id == id:
			return c
	return null


## Somebody has something to say: the set of lines that fits what has happened so far.
func startTalk(e) -> void:
	var t = JSON.parse_string(str(e.p.get("talk", "")))
	if not (t is Dictionary) or not (t.get("sets") is Array):
		return
	for q in t.sets:
		var need := str(q.get("count", ""))
		if need != "" and need != "none" and not call("enough", need, str(q.get("op", "least")), N(q.get("n", 0))):
			continue
		if str(q.get("on", "")) != "" and not self.chanOn.get(str(q.on), false):
			continue
		if not e.told:
			call("tally", e)
		e.told = true
		e.useWas = true
		spoke.emit(e, q.get("lines", []))
		return


func storyNote(head, name, _icon = "") -> void:
	noted.emit(str(head), str(name))


func storyEvent(kind, key, n) -> void:
	happened.emit(str(kind), str(key), N(n))


## The line of sloped ground: heights below the top of the box, from left to right.
func hillLine(p: Dictionary, w0, h0) -> Array:
	var w := N(w0)
	var h := N(h0)
	var out := []
	if str(p.get("hs", "")) != "":
		for v in str(p.hs).split(","):
			out.append(float(v))
		if out.size() == 1:
			out.append(out[0])
		return out
	var n := clampi(roundi(w / 40.0), 2, 240)
	var r := minf(float(p.get("rise", 0)) if float(p.get("rise", 0)) > 0.0 else h * 0.5, h - 20.0)
	for i in n + 1:
		var u := i / float(n)
		var ease_u := u * u * (3.0 - 2.0 * u)
		var k := 0.0
		match str(p.get("shape", "hill")):
			"up": k = 1.0 - ease_u
			"down": k = ease_u
			"ramp": k = 1.0 - u
			"ramp2": k = u
			"dip": k = pow(sin(u * PI), 2.0)
			"waves": k = 0.5 - 0.5 * cos(u * TAU * maxf(1.0, roundf(w / 1400.0)))
			"flat": k = 0.0
			_: k = 1.0 - pow(sin(u * PI), 2.0)
		out.append(roundf(r * k))
	return out


## The upright box a piece uses for touching. The hero and dangers are a little smaller than they look, pick-ups a little bigger.
func hitboxOf(o: Dictionary):
	var role = o.get("role", "none")
	var a = o.get("a", "")
	var turned: bool = absf(fmod(fmod(N(o.get("rot")), 180.0) + 180.0, 180.0) - 90.0) < 1.0
	var w := N(o.h) if turned else N(o.w)
	var h := N(o.w) if turned else N(o.h)
	var b := [w / 2.0, h / 2.0, 0.0]
	match role:
		"player":
			b = [w * 0.3, h * 0.46, h * 0.04]
		"enemy":
			b = [w * 0.36, h * 0.38, h * 0.12]
		"hazard":
			if a == "lv-saw" or a == "mc-mine":
				b = [w * 0.36, h * 0.36, 0.0]
			elif a == "lv-lava":
				b = [w / 2.0, maxf(4.0, h / 2.0 - 16.0), 16.0]
			elif a == "mc-laser":
				b = [w / 2.0, maxf(4.0, h * 0.22), 0.0] if w >= h else [maxf(4.0, w * 0.22), h / 2.0, 0.0]
			elif a == "mc-pit":
				b = [w * 0.3, h * 0.3, 0.0]
			elif turned:
				b = [w * 0.34, maxf(4.0, h / 2.0 - minf(16.0, h * 0.12)), 0.0]
			else:
				b = [maxf(4.0, w / 2.0 - minf(16.0, w * 0.12)), h * 0.34, h * 0.16]
		"coin", "life", "key", "powerup":
			b = [w / 2.0 + 12.0, h / 2.0 + 12.0, 0.0]
		"water":
			b = [w / 2.0, maxf(4.0, h / 2.0 - 10.0), 10.0]
		"switch":
			if a == "mc-switch" and not turned:
				b = [w / 2.0, h * 0.6, -h * 0.1]
	var P: Dictionary = o.get("p", {}) if o.get("p") is Dictionary else {}
	if N(P.get("sw", 0)) > 0.0:
		b[0] = w / 2.0 * clampf(N(P.sw), 5.0, 200.0) / 100.0
	if N(P.get("sh", 0)) > 0.0:
		b[1] = h / 2.0 * clampf(N(P.sh), 2.0, 200.0) / 100.0
	if N(P.get("sy", 0)) != 0.0:
		b[2] += h * clampf(N(P.sy), -100.0, 100.0) / 100.0
	return thing({"hw": b[0], "hh": b[1], "hoy": b[2]})


# ---------- the ground, sorted by columns ----------
func moves(s) -> bool:
	return s.m != null or s.role == "crate" or N(s.p.get("fall")) > 0.0 or s.p.get("sinks") or s.dropIn or N(s.p.get("swell")) > 1.0 or s.w > 6000.0


func columns(list: Array, wide: float) -> Array:
	var out := []
	for i in int(wide / COLUMN) + 3:
		out.append([])
	for s in list:
		var a := 0
		var b := out.size() - 1
		if not moves(s):
			a = clampi(int(floorf((s.x - s.hw - 300.0) / COLUMN)) + 1, 0, b)
			b = clampi(int(floorf((s.x + s.hw + 300.0) / COLUMN)) + 1, 0, b)
		for i in range(a, b + 1):
			out[i].append(s)
	return out


func near(x: float, hw: float) -> Array:
	if hw > 290.0 or _cols.is_empty():
		return self.solids
	return _cols[clampi(int(floorf(x / COLUMN)) + 1, 0, _cols.size() - 1)]


func nearPlats(x: float, hw: float) -> Array:
	if hw > 290.0 or _plat_cols.is_empty():
		return self.plats
	return _plat_cols[clampi(int(floorf(x / COLUMN)) + 1, 0, _plat_cols.size() - 1)]


## Ground, scenery, water and the like never change by themselves, so they are left out here.
func live() -> Array:
	return _live


func still(e) -> bool:
	return e.role in ["none", "solid", "hill", "platform", "ladder", "water", "fan", "floor", "field", "valve", "music", "sound"] and e.m == null and not (e.ttl > 0.0 or e.hop > 0.0 or e.dropIn or e.kid or e == self.floodE) and not (e.p.get("fall") or e.p.get("sinks") or e.p.get("back") or e.p.get("swell")) and (not e.p.get("wire") or e.p.get("wire") == "none") and (not e.p.get("ifCount") or e.p.get("ifCount") == "none")


func sort_ground() -> void:
	_live = self.ents.filter(func(e): return not still(e))
	var wide := N(self.scene.get("w")) + 1200.0
	_cols = columns(self.solids, wide)
	_plat_cols = columns(self.plats, wide)


# ---------- what the game around the rules takes care of ----------
func sfx(sound, own = null) -> void:
	heard.emit(S(sound), S(own))


func audio_stopMusic() -> void:
	hushed.emit(false)


func audio_quiet() -> void:
	hushed.emit(true)


func rumble(ms: float, power: float) -> void:
	rumbled.emit(ms, power)


func startMax() -> float:
	return 1.0 if settings.difficulty == "hard" else N(project.lives)


func eventSong(k: String) -> String:
	var mus = self.scene.get("mus")
	if mus and mus.get(k):
		return mus[k]
	var own = project.audio.events.get(k)
	if own != null:
		return own
	var d = find_in(EVENTS, func(q): return q[0] == k)
	var last: Variant = d[2] if d else ""
	var any: bool = project.scenes.any(func(q): return q.get("music") != "none") if k in ["won", "over"] else self.scene.get("music") != "none"
	return last if any else ""


func soundStep(_dt) -> void:
	pass


func finish() -> void:
	self.state = self.endKind
	ended.emit(self.endKind)


func readInput() -> void:
	var x := stick_x
	var y := stick_y
	var duo: bool = self.mateMode == "two" and self.mates.size() > 0
	if duo:                                             # the second player: arrow keys or the last controller
		var j = self.input2
		var x2 := stick2_x + (1.0 if held.has("ArrowRight") else 0.0) - (1.0 if held.has("ArrowLeft") else 0.0)
		var y2 := stick2_y + (1.0 if held.has("ArrowDown") else 0.0) - (1.0 if held.has("ArrowUp") else 0.0)
		j.x = 0.0 if absf(x2) < 0.3 else clampf(x2, -1.0, 1.0)
		j.y = 0.0 if absf(y2) < 0.3 else clampf(y2, -1.0, 1.0)
		if self.side:
			j.x = signf(j.x)
		j.jumpHeld = held.has("ArrowUp") or jump2
		j.dashHeld = held.has("ShiftRight")
		x = stick_x + (1.0 if held.has("KeyD") else 0.0) - (1.0 if held.has("KeyA") else 0.0)
		y = stick_y + (1.0 if held.has("KeyS") else 0.0) - (1.0 if held.has("KeyW") else 0.0)
	elif held.has("ArrowLeft") or held.has("KeyA"):
		x -= 1.0
	if not duo and (held.has("ArrowRight") or held.has("KeyD")):
		x += 1.0
	if not duo and (held.has("ArrowUp") or held.has("KeyW")):
		y -= 1.0
	if not duo and (held.has("ArrowDown") or held.has("KeyS")):
		y += 1.0
	var i = self.input
	i.x = 0.0 if absf(x) < 0.3 else clampf(x, -1.0, 1.0)
	i.y = 0.0 if absf(y) < 0.3 else clampf(y, -1.0, 1.0)
	if self.side:
		i.x = signf(i.x)
	var on_ladder: bool = self.side and self.player != null and self.player.climb
	i.dashHeld = held.has("ShiftLeft") or held.has("ShiftRight")
	i.jumpHeld = (held.has("Space") or held.has("KeyZ")) if on_ladder else JUMP.any(func(k): return held.has(k) and not (duo and k == "ArrowUp"))


# ---------- a run ----------
func start_level(ix: int, fresh := false) -> void:
	if fresh:
		self.score = 0.0
		self.score0 = 0.0
		self.totalTime = 0.0
		self.lives = startMax()
		call("countReset")
	call("loadLevel", float(ix))
	self.state = "play"
	self.muHold = {}
	self.muKeep = ""
	self.bossSeen = false


func advance(secs: float) -> void:
	for i in int(rnd(secs / STEP)):
		if self.state != "play":
			break
		call("step", STEP)
	call("updateCamera", 0.0, true)


## Is this level one that only a secret exit leads to?
func onlySecret(j) -> bool:
	return project.get("hidden", []).has(float(j))
