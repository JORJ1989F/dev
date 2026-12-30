extends Control
## Rain, snow, leaves, petals, embers, fireflies, bubbles and dust over the whole view.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

var game = null
var t := 0.0
var r := PackedFloat32Array()


func _ready() -> void:
	seed(7)
	for i in 480:
		r.append(randf())
	randomize()


var edges := GradientTexture2D.new()


func _enter_tree() -> void:
	var g := Gradient.new()
	g.offsets = PackedFloat32Array([0.0, 0.35, 1.0])
	g.colors = PackedColorArray([Color(0, 0, 0, 0), Color(0, 0, 0, 0), Color(0, 0, 0.04, 0.42)])
	edges.gradient = g
	edges.fill = GradientTexture2D.FILL_RADIAL
	edges.fill_from = Vector2(0.5, 0.5)
	edges.fill_to = Vector2(1.12, 0.5)
	edges.width = 320
	edges.height = 180


func _process(dt: float) -> void:
	t += dt
	queue_redraw()


func _draw() -> void:
	if game == null or game.level == null:
		return
	draw_texture_rect(edges, Rect2(Vector2.ZERO, size), false)          # darker towards the corners
	var kind := str(game.opts.get("weather", "none"))
	var cam: float = game.view_box().position.x
	var w := size.x
	var h := size.y
	match kind:
		"rain":
			for i in 150:
				var at := Vector2(fposmod(r[i * 3] * w - cam * 0.6 - t * 500, w + 200) - 100, fposmod(r[i * 3 + 1] * h + t * (2600 + r[i * 3 + 2] * 900), h + 200) - 100)
				draw_line(at, at + Vector2(-26, 110), Color(0.78, 0.88, 1, 0.45), 4)
		"snow":
			for i in 90:
				var s := 6 + r[i * 3 + 2] * 10
				draw_rect(Rect2(fposmod(r[i * 3] * w + sin(t * 0.8 + i) * 80 - cam * 0.5, w), fposmod(r[i * 3 + 1] * h + t * (150 + r[i * 3 + 2] * 220), h), s, s), Color(1, 1, 1, 0.85))
		"leaves", "petals":
			var tint := [Color("e8792f"), Color("d9a02f"), Color("b84f24")] if kind == "leaves" else [Color("ffc2d4"), Color("ffe3ec"), Color("ffc2d4")]
			for i in 90:
				draw_set_transform(Vector2(fposmod(r[i * 3] * w + sin(t * 0.9 + i) * 160 - cam * 0.5 - t * 90, w), fposmod(r[i * 3 + 1] * h + t * (130 + r[i * 3 + 2] * 160), h)), t * (1 + r[i * 3 + 2] * 2) + i, Vector2(1, 0.5))
				draw_circle(Vector2.ZERO, 16, tint[i % 3])
			draw_set_transform(Vector2.ZERO)
		"embers":
			for i in 90:
				var c := Color("ffb13b") if i % 3 else Color("ff5a1f")
				c.a = maxf(0.1, 0.4 + sin(t * 5 + i) * 0.4)
				var s := 5 + r[i * 3 + 2] * 9
				draw_rect(Rect2(fposmod(r[i * 3] * w + sin(t * 1.3 + i) * 70 - cam * 0.4, w), h - fposmod(r[i * 3 + 1] * h + t * (220 + r[i * 3 + 2] * 260), h), s, s), c)
		"fireflies":
			for i in 46:
				var at := Vector2(fposmod(r[i * 3] * w + sin(t * 0.5 + i * 2) * 220 - cam * 0.3, w), 300 + r[i * 3 + 1] * (h - 500) + cos(t * 0.7 + i) * 120)
				var a := 0.5 + sin(t * 2.4 + i * 3) * 0.5
				draw_circle(at, 30, Color(0.92, 1, 0.54, 0.2 * a))
				draw_circle(at, 8, Color(0.96, 1, 0.77, a))
		"bubbles":
			for i in 90:
				draw_arc(Vector2(fposmod(r[i * 3] * w + sin(t + i) * 40 - cam * 0.4, w), h - fposmod(r[i * 3 + 1] * h + t * (120 + r[i * 3 + 2] * 200), h)), 8 + r[i * 3 + 2] * 18, 0, TAU, 16, Color(0.86, 0.96, 1, 0.5), 4)
		"dust":
			for i in 60:
				var s := 5 + r[i * 3 + 2] * 8
				draw_rect(Rect2(fposmod(r[i * 3] * w + sin(t * 0.3 + i) * 200 - cam * 0.2, w), fposmod(r[i * 3 + 1] * h + cos(t * 0.25 + i) * 160, h), s, s), Color(1, 0.95, 0.82, 0.12 + r[i * 3 + 2] * 0.2))
