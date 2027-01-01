extends Node2D
## One level. The options hold its size, rules, music and backdrop.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

@export var title := "Level"
@export var size := Vector2(3840, 2160)
@export var backdrop: Texture2D
@export var layer_art: Array[Texture2D] = []             ## Backdrop layers that drift, far to near.
@export var layer_info := []                             ## For each layer: drift speed, x, y, follows up and down.
@export var options := {}


func _ready() -> void:
	if str(options.get("light", "")) != "":             # dawn, dusk, night: one color over everything in the level
		var tint := CanvasModulate.new()
		tint.color = Color(str(options.light))
		add_child(tint)
