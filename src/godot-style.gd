extends ColorRect
## The art style of a level: watercolor, toy bricks, neon tubes and the rest. It redraws the finished picture, under the score.
## Each style used in the game is a shader in the shaders folder. game.json says which level wears which one, under "styles".
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

var game = null
var seen := -1


func _ready() -> void:
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)


func _process(_dt: float) -> void:
	if game and game.level_ix != seen:
		seen = game.level_ix
		var all: Array = game.data.get("styles", [])
		look(all[seen] if seen < all.size() else null)
	if not visible or material == null:
		return
	material.set_shader_parameter("area", Vector2(1920.0, 1920.0 * size.y / maxf(1.0, size.x)))
	material.set_shader_parameter("clock", fmod(Time.get_ticks_msec() / 1000.0, 3600.0))
	if game and game.has_method("view_box"):
		var view: Rect2 = game.view_box()
		material.set_shader_parameter("shift", (view.position * 1920.0 / maxf(1.0, view.size.x)).posmod(100000.0))


## Puts a style on ({ id, k }, k is the strength), or takes it off with null.
func look(f) -> void:
	visible = f != null
	if f == null:
		material = null
		return
	var m := ShaderMaterial.new()
	m.shader = load("res://shaders/style_" + str(f.id).replace("-", "_") + ".gdshader")
	m.set_shader_parameter("amount", float(f.k))
	material = m
