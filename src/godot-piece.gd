@tool
extends Node2D
## One piece of a level. Move it, change its options or give it another picture right here in the Godot editor.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

@export var role := "none"                              ## What it does: solid, platform, coin, enemy, player, goal, music, sound ...
@export var asset := ""                                 ## Which piece of the studio it came from.
@export var art: Array[Texture2D] = []                  ## Its picture. Very wide or tall pieces are made of several parts.
@export var art_columns := 1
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
@export var motion := {}                                ## How it travels, if it does.

var frame := 0
var state := ""
var part := 0.0                                         ## how far a gate is open
var mirrored := false
var turn := 0.0
var grow := Vector2.ONE
var squash := 1.0
var shade := 1.0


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


func _draw() -> void:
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
