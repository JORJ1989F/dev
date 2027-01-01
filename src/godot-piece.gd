@tool
extends Node2D
## One piece of a level. Move it, change its options or give it another picture right here in the Godot editor.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

@export var role := "none"                              ## What it does: solid, platform, coin, enemy, player, goal, music, sound ...
@export var asset := ""                                 ## Which piece of the studio it came from.
@export var art: Array[Texture2D] = []                  ## Its picture. Very wide or tall pieces are made of several parts.
@export var art_columns := 1
@export var ways := 0                                   ## Pictures for each of the four directions, for pieces seen from above.
@export var flat := false                               ## Lies on the ground: everything else is drawn over it.
@export var frames := 1                                 ## Pictures side by side in one file, for animation.
@export var art_size := Vector2(120, 120)               ## Drawn size, margin included.
@export var states := {}                                ## Other pictures: on, open, off, warn, charge.
@export var box := Vector2(120, 120)                    ## Its size in the level.
@export var flipped := false
@export var depth := 1.0                                 ## Under 1 is far away and drifts slowly. Over 1 is right in front.
@export var colour := "#ffffff"
@export var colour2 := "#ffffff"
@export var text := ""
@export var options := {}                               ## Speed, points, channel, song and so on.
@export var soil: Array[Texture2D] = []                 ## Ground drawn with a picture: the top edge, then the earth under it.
@export var soil_fit := Vector2(0, 1)                   ## How much of the top edge is above the ground line, and the size of a picture pixel.
@export var motion := {}                                ## How it travels, if it does.

var frame := 0
var state := ""
var part := 0.0                                         ## how far a gate is open
var mirrored := false
var turn := 0.0
var grow := Vector2.ONE
var squash := 1.0
var shade := 1.0


## The line of sloped ground, as the rules and the picture both use it.
static func hill_line(p: Dictionary, w: float, h: float) -> Array:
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


func is_ground() -> bool:
	return asset.begins_with("gr-")


func draw_ground() -> void:
	var line: Array = hill_line(options, box.x, box.y) if role == "hill" else [0.0, 0.0]
	var n := line.size() - 1
	var x0 := -box.x / 2.0
	var y0 := -box.y / 2.0
	var dx := box.x / n
	var pic := soil.size() > 1 and soil[0] and soil[1]
	var k := soil_fit.y
	var size_b := soil[1].get_size() * k if pic else Vector2.ONE
	texture_repeat = CanvasItem.TEXTURE_REPEAT_ENABLED
	for i in n:
		var a := Vector2(x0 + i * dx, y0 + float(line[i]))
		var b := Vector2(x0 + (i + 1) * dx, y0 + float(line[i + 1]))
		var pts := PackedVector2Array([a, b, Vector2(b.x, box.y / 2.0), Vector2(a.x, box.y / 2.0)])
		if pic:
			var uv := PackedVector2Array()
			for q in pts:
				uv.append((q + position) / size_b)
			draw_polygon(pts, PackedColorArray([Color.WHITE]), uv, soil[1])
		else:
			draw_colored_polygon(pts, Color(colour2))
	if pic:
		var size_t := soil[0].get_size() * k
		var up := Vector2(0, -soil_fit.x * k)
		var down := Vector2(0, size_t.y - soil_fit.x * k)
		for i in n:
			var a := Vector2(x0 + i * dx, y0 + float(line[i]))
			var b := Vector2(x0 + (i + 1) * dx, y0 + float(line[i + 1]))
			var u0 := (a.x + position.x) / size_t.x
			var u1 := (b.x + position.x) / size_t.x
			draw_polygon(PackedVector2Array([a + up, b + up, b + down, a + down]), PackedColorArray([Color.WHITE]), PackedVector2Array([Vector2(u0, 0.002), Vector2(u1, 0.002), Vector2(u1, 0.998), Vector2(u0, 0.998)]), soil[0])
	else:
		var top := PackedVector2Array()
		for i in n + 1:
			top.append(Vector2(x0 + i * dx, y0 + float(line[i]) + 15.0))
		draw_polyline(top, Color(colour), 30.0, true)


## The piece the way the rules read it.
func as_placed() -> Dictionary:
	return {"id": name, "a": asset, "x": position.x, "y": position.y, "w": box.x, "h": box.y, "rot": rad_to_deg(rotation), "flip": flipped, "role": role, "p": options.duplicate(true), "m": motion.duplicate(true) if not motion.is_empty() else null,
		"color": colour, "color2": colour2, "text": text, "depth": depth, "name": name, "node": self}


## A piece that appears during play takes the look of another one.
func look_like(k: Dictionary) -> void:
	art.assign(k.get("art", []))
	frames = int(k.get("frames", 1))
	art_columns = int(k.get("columns", 1))
	art_size = k.get("art_size", Vector2(120, 120))
	states = k.get("states", {})
	box = k.get("box", Vector2(120, 120))
	mirrored = k.get("flipped", false)


func look() -> Dictionary:
	return {"art": art, "frames": frames, "columns": art_columns, "art_size": art_size, "states": states, "box": box, "flipped": flipped}


func change(new_frame: int, new_state: String, mirror: bool, new_turn: float, size: Vector2, squeeze: float) -> void:
	if new_frame != frame or new_state != state or mirror != mirrored or new_turn != turn or size != grow or squeeze != squash:
		frame = new_frame
		state = new_state
		mirrored = mirror
		turn = new_turn
		grow = size
		squash = squeeze
		queue_redraw()


## High contrast: one clear color for each job, behind the piece and round it.
const JOBS := {"enemy": "ff4136", "hazard": "ff4136", "spawner": "ff4136", "cannon": "ff4136", "player": "ffffff", "coin": "ffe14a", "key": "ffe14a", "life": "ffe14a", "powerup": "ffe14a", "item": "ffe14a", "goal": "3fd0ff", "checkpoint": "3fd0ff", "door": "3fd0ff", "gate": "3fd0ff", "switch": "3fd0ff", "spring": "3fd0ff", "ladder": "3fd0ff", "teleport": "3fd0ff", "lever": "3fd0ff", "npc": "3fd0ff", "solid": "c9d1dc", "platform": "c9d1dc", "crumble": "c9d1dc", "breakable": "c9d1dc", "crate": "c9d1dc"}


func plain() -> Node:
	if Engine.is_editor_hint() or not JOBS.has(role) or not is_inside_tree():
		return null
	var c := get_node_or_null("/root/Comfort")
	return c if c and c.contrast and (depth == 1.0) else null


func _draw() -> void:
	var help := plain()
	if help and not is_ground() and not art.is_empty():
		var b := StyleBoxFlat.new()
		b.bg_color = Color(JOBS[role], 0.34)
		b.set_corner_radius_all(16)
		b.set_border_width_all(7)
		b.border_color = Color(JOBS[role])
		draw_style_box(b, Rect2(-box / 2 - Vector2(10, 10), box + Vector2(20, 20)))
	if is_ground():
		draw_ground()
		if help:
			draw_rect(Rect2(-box / 2, box), Color(JOBS[role]), false, 6.0)
		return
	if Engine.is_editor_hint():
		mirrored = flipped
		if art.is_empty():
			draw_rect(Rect2(-box / 2, box), Color(0.95, 0.7, 0.2, 0.25))
			draw_rect(Rect2(-box / 2, box), Color(0.95, 0.7, 0.2, 0.9), false, 6.0)
			draw_string(ThemeDB.fallback_font, -box / 2 + Vector2(16, 60), role + "  " + str(options.get("song", options.get("snd", ""))), HORIZONTAL_ALIGNMENT_LEFT, -1, 44, Color.WHITE)
	if art.is_empty():
		return
	draw_set_transform(Vector2(0, box.y * grow.y * 0.5 * (1.0 - squash)), turn, Vector2(-grow.x if mirrored else grow.x, grow.y * squash))
	paint(state, 1.0)


func paint(which: String, alpha: float) -> void:
	var t: Texture2D = states.get(which) if states.has(which) else art[0]
	if art.size() == 1 or states.has(which):
		if t:
			var n := frames if not states.has(which) else 1
			var w := t.get_width() / float(maxi(1, n))
			draw_texture_rect_region(t, Rect2(-art_size / 2, art_size), Rect2(w * (frame % maxi(1, n)), 0, w, t.get_height()), Color(1, 1, 1, alpha))
		return
	var at := -art_size / 2
	for i in art.size():
		if art[i] == null:
			continue
		draw_texture(art[i], at)
		at.x += art[i].get_width()
		if (i + 1) % art_columns == 0:
			at = Vector2(-art_size.x / 2, at.y + art[i].get_height())
