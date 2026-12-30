@tool
extends Node2D
## One piece of a level. Move it, change its options or give it another picture right here in the Godot editor.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

@export var role := "none"                              ## What it does: solid, platform, coin, enemy, player, goal, music, sound ...
@export var art: Array[Texture2D] = []                  ## Its picture. Very wide or tall pieces are made of several parts.
@export var art_columns := 1
@export var frames := 1                                 ## Pictures side by side in one file, for animation.
@export var frame_rate := 8.0
@export var art_size := Vector2(120, 120)               ## Drawn size, margin included.
@export var box := Vector2(120, 120)                    ## Its size in the level.
@export var hit := Vector2(60, 60)                      ## Half of the box used for touching.
@export var hit_y := 0.0
@export var flipped := false
@export var depth := 1.0                                 ## Under 1 is far away and drifts slowly. Over 1 is right in front.
@export var light := 0.0                                 ## How far it lights a dark level.
@export var options := {}                               ## Speed, points, channel, song and so on.
@export var motion := {}                                ## How it travels, if it does.

var alive := true
var gone := false
var home := Vector2.ZERO
var prev := Vector2.ZERO
var moved := Vector2.ZERO
var vel := Vector2.ZERO
var ground: Node2D = null
var wall: Node2D = null
var bonk: Node2D = null
var grounded := false
var dir := 1
var state := 0
var timer := 0.0
var cool := 1.0
var hp := 1
var on := false
var was := false
var open := false
var left := 0.0
var inside := false
var called := false
var rang := false
var hurt_time := 0.0
var clock := 0.0
var facing := 1
var frame := 0
var heard := 0.0
var player_node: AudioStreamPlayer2D = null


func opt(k: String, d = null):
	var v = options.get(k)
	return d if v == null else v


func num(k: String, d := 0.0) -> float:
	var v = options.get(k)
	return float(v) if (v is float or v is int) else d


func is_on(k: String) -> bool:
	var v = options.get(k)
	return v if v is bool else (v is float or v is int) and v != 0


func foot() -> float:
	return position.y + hit_y + hit.y


func head() -> float:
	return position.y + hit_y - hit.y


func show_frame(i: int) -> void:
	if i != frame:
		frame = i
		queue_redraw()


func face(d: int) -> void:
	if d != facing:
		facing = d
		queue_redraw()


func _draw() -> void:
	if Engine.is_editor_hint() and art.is_empty():
		draw_rect(Rect2(-box / 2, box), Color(0.95, 0.7, 0.2, 0.25))
		draw_rect(Rect2(-box / 2, box), Color(0.95, 0.7, 0.2, 0.9), false, 6.0)
		draw_string(ThemeDB.fallback_font, -box / 2 + Vector2(16, 60), role + "  " + str(options.get("song", options.get("snd", ""))), HORIZONTAL_ALIGNMENT_LEFT, -1, 44, Color.WHITE)
	if art.is_empty():
		return
	draw_set_transform(Vector2.ZERO, 0.0, Vector2(-1 if flipped != (facing < 0) else 1, 1))
	if art.size() == 1:
		var t := art[0]
		if t:
			var w := t.get_width() / float(max(1, frames))
			draw_texture_rect_region(t, Rect2(-art_size / 2, art_size), Rect2(w * (frame % max(1, frames)), 0, w, t.get_height()))
		return
	var at := -art_size / 2
	for i in art.size():
		if art[i] == null:
			continue
		draw_texture(art[i], at)
		at.x += art[i].get_width()
		if (i + 1) % art_columns == 0:
			at = Vector2(-art_size.x / 2, at.y + art[i].get_height())
