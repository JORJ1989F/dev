extends Control
## The weather of a level: rain, snow, storms, leaves, confetti and the rest, and the darker corners of a 2D level.
## An effect is a list of layers of numbers in game.json, under "weather". Nothing is remembered between frames:
## where each drop is comes from its number and the time.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

const W := 3840.0
const H := 2160.0

@export var back := false        ## Draw the layers that go behind the pieces: rainbows, lightning, stars.
var game = null                  ## The 2D game, or null when this lies over a 3D level.
var data := {}                   ## The effects and shapes this project uses.
var id := "none"
var own := {}                    ## The maker's settings: n amount, s speed, w wind, z size, a strength, cyc comes and goes.
var camera: Camera3D             ## Set over a 3D level: the weather drifts as it turns.
var t := 0.0
var edges := GradientTexture2D.new()
var disc: Texture2D
var soft: Texture2D
var fade: Texture2D
var curtain: Texture2D
var frost: Texture2D
var meshes := {}
var rnd := {}
var yaw := 0.0
var last := INF
# what the layers read
var T := 0.0
var am := 1.0
var wind := 0.0
var sz := 1.0
var all := 1.0
var cam := Vector2.ZERO
var n := 0
var base := Transform2D.IDENTITY  ## Over a 3D level the far sheet stands on the horizon and keeps everything in its lower half.
var px := 0.0
var py := 0.0
var ps := 0.0
var pa := 0.0
var vx := 0.0
var vy := 0.0
var r3 := 0.0
var r4 := 0.0


func ramp(stops: Array, down: bool, w: int, h: int) -> GradientTexture2D:
	var g := Gradient.new()
	var o := PackedFloat32Array()
	var c := PackedColorArray()
	for q in stops:
		o.append(q[0])
		c.append(Color(1, 1, 1, q[1]))
	g.offsets = o
	g.colors = c
	var x := GradientTexture2D.new()
	x.gradient = g
	x.width = w
	x.height = h
	if down:
		x.fill_from = Vector2(0, 0)
		x.fill_to = Vector2(0, 1)
	else:
		x.fill = GradientTexture2D.FILL_RADIAL
		x.fill_from = Vector2(0.5, 0.5)
		x.fill_to = Vector2(1.0, 0.5)
	return x


func _enter_tree() -> void:
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	var g := Gradient.new()
	g.offsets = PackedFloat32Array([0.0, 0.35, 1.0])
	g.colors = PackedColorArray([Color(0, 0, 0, 0), Color(0, 0, 0, 0), Color(0, 0, 0.04, 0.42)])
	edges.gradient = g
	edges.fill = GradientTexture2D.FILL_RADIAL
	edges.fill_from = Vector2(0.5, 0.5)
	edges.fill_to = Vector2(1.12, 0.5)
	edges.width = 320
	edges.height = 180
	disc = ramp([[0.0, 1.0], [0.94, 1.0], [1.0, 0.0]], false, 64, 64)
	var s := []
	for i in 9:
		s.append([i / 8.0, pow(1.0 - i / 8.0, 1.7)])
	soft = ramp(s, false, 128, 128)
	fade = ramp([[0.0, 1.0], [1.0, 0.0]], true, 4, 128)
	curtain = ramp([[0.0, 0.0], [0.72, 0.75], [0.86, 1.0], [1.0, 0.0]], true, 4, 128)


## The same number from 0 to 1 for the same two whole numbers, every time.
func hash2(i: int, j: int) -> float:
	var q := (i * 374761393 + j * 668265263) & 0xffffffff
	q = ((q ^ (q >> 13)) * 1274126177) & 0xffffffff
	return float(q ^ (q >> 16)) / 4294967296.0


func many(i: int, j: int) -> float:
	return hash2(i * 1019 + j * 37, j * 523 + i * 17)


func _process(dt: float) -> void:
	t += dt
	queue_redraw()


func _draw() -> void:
	if game != null:
		if game.level == null:
			return
		if not back:
			draw_texture_rect(edges, Rect2(Vector2.ZERO, size), false)          # darker towards the corners
		id = str(game.opts.get("weather", "none"))
		own = game.opts.get("wx", {}) if game.opts.get("wx") is Dictionary else {}
		data = game.data.get("weather", {})
		cam = game.view_box().position
	elif camera != null:
		var d := -camera.global_basis.z
		var a := atan2(d.x, -d.z)
		if last != INF:
			yaw += wrapf(a - last, -PI, PI)
		last = a
		var v := deg_to_rad(camera.fov)
		cam = Vector2(yaw, 0.0 if back else -asin(clampf(d.y, -1, 1))) * H / v * 1.6
		var room := get_viewport_rect().size
		scale = Vector2.ONE * maxf(room.x / W, room.y / H)
		position = (room - Vector2(W, H) * scale) / 2.0
	if not data.has("w") or not data.w.has(id):
		return
	var cyc := float(own.get("cyc", 0.0))
	all = float(own.get("a", 1.0)) * (clampf((0.5 - 0.5 * cos(t * TAU / cyc)) * 1.6 - 0.2, 0, 1) if cyc > 0 else 1.0)
	if all < 0.01:
		return
	T = t * float(own.get("s", 1.0))
	am = float(own.get("n", 1.0))
	wind = float(own.get("w", 0.0)) * 520.0
	sz = float(own.get("z", 1.0))
	var li := 0
	for L in data.w[id].L:
		if (L.get("back", 0) != 0) == back:
			if camera != null and back:
				base = Transform2D(0, Vector2.ONE * 0.5, 0, Vector2(W / 4, H / 2)) if L.k in ["bow", "eclipse", "burst"] else Transform2D(0, Vector2(1, 0.5), 0, Vector2(0, H / 2))
			put()
			layer(L, li * 16 + 211)
		li += 1
	base = Transform2D.IDENTITY
	put()


## Where piece i is, how big, how strong, how fast.
func place(L: Dictionary, i: int, j: int) -> void:
	var key := j * 100003 + n
	if not rnd.has(key):
		var a := PackedFloat32Array()
		for k in n:
			for q in 4:
				a.append(many(k, j + q))
		rnd[key] = a
	var R: PackedFloat32Array = rnd[key]
	var r2 := R[i * 4 + 1]
	r3 = R[i * 4 + 2]
	r4 = R[i * 4 + 3]
	var v: Array = L.get("v", [0, 0])
	var q := 0.75 + 0.5 * r3
	var z := float(L.get("z", 0.0))
	ps = lerpf(L.s[0], L.s[1], r3) * sz
	vx = (v[0] + wind * float(L.get("w", 1.0))) * q
	vy = v[1] * q
	var pad: float = ps * 2.0 + float(L.get("len", 0.0)) * sz + (0.0 if L.k == "spider" else 20.0)
	var f1 := 0.0
	var f2 := 0.0
	var sx := 0.0
	var sy := 0.0
	if L.has("sw"):
		f1 = L.sw[1] * (0.7 + 0.6 * r4)
		sx = sin(T * f1 + i * 1.7) * L.sw[0]
	if L.has("up"):
		f2 = L.up[1] * (0.7 + 0.6 * r3)
		sy = sin(T * f2 + i * 2.9) * L.up[0]
	px = fposmod(R[i * 4] * (W + 2 * pad) + vx * T + sx - cam.x * z, W + 2 * pad) - pad
	var ed := 1.0
	if L.has("y"):
		var hh: float = (L.y[1] - L.y[0]) * H
		var u := fposmod(r2 * hh + vy * T, hh)
		if vy != 0.0:
			ed = clampf(minf(u, hh - u) / hh * 7.0, 0, 1)
		py = L.y[0] * H + u + sy
	else:
		py = fposmod(r2 * (H + 2 * pad) + vy * T - cam.y * z, H + 2 * pad) - pad + sy
	pa = lerpf(L.a[0], L.a[1], 0.5 + 0.5 * sin(T * L.tw * (0.7 + 0.6 * r3) + i * 2.3) if L.has("tw") else r4) * all * ed
	if f1 != 0.0:
		vx += cos(T * f1 + i * 1.7) * L.sw[0] * f1
	if f2 != 0.0:
		vy += cos(T * f2 + i * 2.9) * L.up[0] * f2
	if L.has("step"):
		px = floorf(px / L.step) * L.step
		py = floorf(py / L.step) * L.step


func put(at := Vector2.ZERO, turn := 0.0, by := Vector2.ONE) -> void:
	draw_set_transform_matrix(base * Transform2D(turn, by, 0, at))


func ink(c: String, a: float) -> Color:
	var q := Color(c)
	q.a = clampf(a, 0, 1)
	return q


func pale(c: String, k: float, a: float) -> Color:
	var q := Color(c).lerp(Color.WHITE if k > 0 else Color.BLACK, absf(k))
	q.a = clampf(a, 0, 1)
	return q


func blob(x: Texture2D, at: Vector2, r: Vector2, c: Color) -> void:
	draw_texture_rect(x, Rect2(at - r, r * 2.0), false, c)


## A shape of polygons as one small mesh in its colours.
func shape(k: String, col: String) -> ArrayMesh:
	var key := k + col
	if meshes.has(key):
		return meshes[key]
	var pts := PackedVector2Array()
	var cols := PackedColorArray()
	var ix := PackedInt32Array()
	for q in data.s[k]:
		var p := PackedVector2Array()
		for i in range(0, q[1].size(), 2):
			p.append(Vector2(q[1][i], q[1][i + 1]))
		var c := Color(q[0]) if q[0] is String else pale(col, [0.0, -0.24, 0.4][int(q[0])], 1.0)
		var base := pts.size()
		for i in Geometry2D.triangulate_polygon(p):
			ix.append(base + i)
		pts.append_array(p)
		for i in p.size():
			cols.append(c)
	var A := []
	A.resize(Mesh.ARRAY_MAX)
	A[Mesh.ARRAY_VERTEX] = pts
	A[Mesh.ARRAY_COLOR] = cols
	A[Mesh.ARRAY_INDEX] = ix
	var m := ArrayMesh.new()
	m.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, A, [], {}, Mesh.ARRAY_FLAG_USE_2D_VERTICES)
	meshes[key] = m
	return m


func layer(L: Dictionary, j: int) -> void:
	n = roundi(float(L.get("n", 1)) * am)
	var C: Array = L.get("c", [])
	match L.k:
		"line":
			lines(L, j)
		"streak", "comet":
			for i in n:
				place(L, i, j)
				tail(Vector2(px, py), Vector2(vx, vy).normalized(), float(L.len) * (0.6 + 0.8 * r4) * sz, ps * 0.6, C[i % C.size()], pa, [0.26, 0.42, 0.58], float(L.get("g", 0.0)), pale(C[i % C.size()], 0.4, pa))
		"soft":
			for i in n:
				place(L, i, j)
				blob(soft, Vector2(px, py), Vector2(1, float(L.get("sy", 1.0))) * ps * 0.9, ink(C[i % C.size()], pa * 1.25))
		"ring":
			for i in n:
				place(L, i, j)
				var c: String = C[i % C.size()]
				draw_arc(Vector2(px, py), ps, 0, TAU, 28, ink(c, pa), 3 + ps * 0.06)
				draw_arc(Vector2(px, py), ps * 0.62, 3.5, 4.5, 8, ink(c, pa), 3 + ps * 0.06)
				blob(disc, Vector2(px, py), Vector2.ONE * ps, ink(c, pa * 0.14))
		"ball":
			for i in n:
				place(L, i, j)
				var r := ps * 0.6
				blob(disc, Vector2(px, py), Vector2.ONE * r, pale(C[i % C.size()], -0.24, pa))
				blob(disc, Vector2(px, py) - Vector2.ONE * r * 0.1, Vector2.ONE * r * 0.85, ink(C[i % C.size()], pa))
		"splash":
			for i in n:
				var u := T * (1.5 + hash2(i, j)) + hash2(i, j + 1) * 9.0
				var k := floori(u)
				var p := u - k
				var at := Vector2(fposmod(hash2(i * 31 + k, j + 2) * W - cam.x, W), H * (0.8 + 0.19 * hash2(i * 31 + k, j + 3)))
				var s := lerpf(L.s[0], L.s[1], hash2(i, j + 4)) * sz
				var col := ink(C[i % C.size()], lerpf(L.a[0], L.a[1], hash2(i, j + 5)) * (1 - p) * all)
				put(at, 0, Vector2(1, 0.32))
				draw_arc(Vector2.ZERO, s * (0.3 + p), 0, TAU, 24, col, 6)
				put()
				var f := s * (1.5 * p - 1.7 * p * p)
				for d in [-0.7, 0.8]:
					draw_circle(at + Vector2(d * s * p, -f * 1.6), 4, col)
		"drop":
			for i in n:
				place(L, i, j)
				var tall := 1.05 + 0.3 * r4
				blob(disc, Vector2(px, py), Vector2(ps, ps * tall), ink(C[0], pa * 0.3))
				put(Vector2(px, py), 0, Vector2(1, tall))
				draw_arc(Vector2.ZERO, ps * 0.92, 3.4, 6.0, 16, ink("#3a4a5e", pa * 0.6), ps * 0.12)
				draw_arc(Vector2.ZERO, ps * 0.72, 0.5, 1.8, 10, ink(C[0], pa), ps * 0.16)
				draw_circle(Vector2(-0.34, -0.36) * ps, ps * 0.14, Color(1, 1, 1, pa))
				put()
		"tint":
			var a := ink(C[0], L.a[0] * all)
			var b := ink(C[1], L.a[1] * all)
			draw_polygon(PackedVector2Array([Vector2.ZERO, Vector2(W, 0), Vector2(W, H), Vector2(0, H)]), PackedColorArray([a, a, b, b]))
		"under":
			var c := ink(C[0], lerpf(L.a[0], L.a[1], 0.5 + 0.5 * sin(T * 1.7)) * all)
			if L.has("top"):
				draw_texture_rect(fade, Rect2(0, 0, W, H * 0.55), false, c)
			else:
				put(Vector2(0, H), 0, Vector2(1, -1))
				draw_texture_rect(fade, Rect2(0, 0, W, H * 0.55), false, c)
				put()
		"bow":
			var at := Vector2(W * 0.6 - fposmod(cam.x * 0.03 + W / 2, W) + W / 2, H * 1.12)
			var i := 0
			for c in ["#ff4d4d", "#ff9a3a", "#ffe14a", "#5ad86a", "#4aa8ff", "#5a6aff", "#a85aff"]:
				draw_arc(at, W * 0.44 - i * 35, PI, TAU, 96, ink(c, L.a[0] * all * (0.85 + 0.15 * sin(T * 0.5))), 36)
				i += 1
		"rays":
			for i in int(L.n):
				var w := (130 + 230 * hash2(i, j)) * sz
				var x: float = (i + 0.5 + 0.5 * hash2(i, j + 1)) / L.n * W * 1.5 - W * 0.02 + sin(T * 0.17 + i * 1.9) * 110
				var c := ink(C[0], lerpf(L.a[0], L.a[1], 0.5 + 0.5 * sin(T * 0.5 + i * 2.1)) * all)
				draw_set_transform_matrix(base * Transform2D(Vector2(1, 0), Vector2(-0.42, 1), Vector2(x, 0)))
				for k in [1.0, 0.6]:
					draw_texture_rect(fade, Rect2(-w * k / 2, 0, w * k, H * 1.02), false, c)
			put()
		"aurora":
			for q in int(L.n):
				for i in 120:
					var u := i / 120.0 * 6.2
					var top := H * (0.03 + 0.05 * q) + sin(u * 1.3 + T * 0.32 + q * 1.7) * 130 + sin(u * 3.1 - T * 0.21) * 60
					draw_texture_rect(curtain, Rect2(i * W / 120, top, W / 120, H * (0.34 + 0.12 * sin(u * 2.3 + T * 0.4 + q))), false, ink(C[q % C.size()], lerpf(L.a[0], L.a[1], 0.5 + 0.5 * sin(u * 5.3 - T * 0.9 + q * 2)) * all))
		"gust":
			for i in n:
				place(L, i, j)
				gust(L, i, ink(C[i % C.size()], pa * sin(fposmod(T * 0.3 + r4, 1.0) * PI)))
		"bolt":
			bolt(L, j)
		"funnel":
			funnel(L, j)
		"shoot":
			for i in n:
				var u: float = T / (L.every * 2.4) + hash2(i, j)
				var k := floori(u)
				var p: float = (u - k) / 0.42
				if p <= 1.0:
					var q := i * 37 + k
					var b := float(L.get("big", 1.0)) * sz
					var way := Vector2(-0.86, 0.51)
					var at: Vector2 = Vector2(W * (0.15 + hash2(q, j + 1)), H * (0.45 * hash2(q, j + 2) - 0.06)) + way * p * 1500
					tail(at, way, 420 * b * minf(1, p * 4) * (0.5 + 0.5 * (1 - p)), 7 * b, C[i % C.size()], sin(p * PI) * all, [0.22, 0.42, 0.62], 4.0, Color(1, 1, 1, sin(p * PI) * all))
		"eclipse":
			var at := Vector2(W * 0.72, H * 0.25)
			var r := 180 * sz
			blob(soft, at, Vector2.ONE * r * (3.5 + 0.2 * sin(T * 0.8)), ink(C[0], 0.8 * all))
			for i in 14:
				var a := i / 14.0 * TAU + T * 0.03
				draw_colored_polygon(PackedVector2Array([at + Vector2.from_angle(a - 0.09) * r, at + Vector2.from_angle(a) * r * (1.7 + 0.6 * sin(i * 2.7 + T * 0.6)), at + Vector2.from_angle(a + 0.09) * r]), ink(C[0], 0.4 * all))
			draw_circle(at, r, ink("#05030a", all))
			draw_arc(at, r, 0, TAU, 64, ink("#fff4dc", all), 7)
		"edge":
			if frost == null:
				frost = ice()
			draw_texture_rect(frost, Rect2(0, 0, W, H), false, ink(C[0], L.a[0] * all))
		"wave":
			var y0: float = L.get("y", [0, 1])[0]
			var y1: float = L.get("y", [0, 1])[1]
			for i in n:
				var y := H * lerpf(y0, y1, fposmod((i + hash2(i, j)) / n - T * 0.02, 1.0))
				var p := PackedVector2Array()
				for q in 49:
					var x := q * 80.0
					p.append(Vector2(x, y + sin(x * 0.0043 + T * 1.5 + i * 1.3) * 18 + sin(x * 0.011 - T * 2.3 + i) * 9))
				draw_polyline(p, ink(C[0], lerpf(L.a[0], L.a[1], 0.5 + 0.5 * sin(T * 0.9 + i * 2.3)) * all), lerpf(L.s[0], L.s[1], hash2(i, j + 1)) * sz)
		"burst":
			burst(L, j)
		"warp":
			for i in n:
				var p := fposmod(hash2(i, j) + T * L.speed * (0.6 + 0.8 * hash2(i, j + 1)), 1.0)
				var way := Vector2.from_angle(hash2(i, j + 2) * TAU)
				var d := 90 + pow(p, 2.4) * W * 0.66
				draw_line(Vector2(W, H) / 2 + way * d, Vector2(W, H) / 2 + way * d * (1.06 + 0.3 * p), ink(C[i % C.size()], lerpf(L.a[0], L.a[1], hash2(i, j + 3)) * minf(1, p * 2) * all), lerpf(L.s[0], L.s[1], p) * sz)
		"code":
			var st := 58 * sz
			var hh: float = H + (L.len + 2) * st
			for i in n:
				var row := floori(fposmod(hash2(i, j) * hh * 1.6 + L.v[1] * (0.6 + 0.8 * hash2(i, j + 1)) * T, hh * 1.4) / st)
				var s := lerpf(L.s[0], L.s[1], hash2(i, j + 2)) * sz * 0.1
				for q in int(L.len):
					var y := (row - q) * st
					if y > -st and y < H + st:
						draw_mesh(shape("one" if hash2(row - q, i * 7 + floori(T * 2.5 + i)) < 0.5 else "zero", C[0] if q else "#eafff0"), null, Transform2D(0, Vector2(s, s), 0, Vector2((i + 0.5) / n * W, y)), Color(1, 1, 1, lerpf(L.a[1], L.a[0], q / float(L.len)) * all))
		"noise":
			var q := floori(t * 12)
			for i in n:
				draw_rect(Rect2(hash2(i, q * 7 + j + 2) * W, hash2(i, q * 7 + j + 3) * H, lerpf(L.s[0], L.s[1], hash2(i, q * 7 + j)) * sz * 2.4, 7), ink(C[i % C.size()], lerpf(L.a[0], L.a[1], hash2(i, q * 7 + j + 1)) * all))
		"scan":
			for i in int(L.n):
				draw_rect(Rect2(0, fposmod(T * (150 + i * 70) + i * 700, H + 200) - 200, W, 90 + i * 40), ink(C[0], lerpf(L.a[0], L.a[1], i / float(L.n)) * all))
		_:
			pieces(L, j)


## Dots, and every shape made of polygons.
func pieces(L: Dictionary, j: int) -> void:
	var C: Array = L.c
	var dot: bool = L.k == "dot"
	for i in n:
		place(L, i, j)
		if pa < 0.01:
			continue
		var col: String = C[i % C.size()]
		var at := Vector2(px, py)
		if L.has("g"):
			blob(soft, at, Vector2.ONE * (ps * 0.6 if dot else ps) * L.g, ink(col, pa * 0.55))
		if dot:
			blob(disc, at, Vector2.ONE * ps * 0.6, ink(col, pa))
			continue
		var a := 0.0
		var s := Vector2.ONE * ps / 10.0
		if L.has("roll"):
			a = px / ps
		elif L.has("tilt"):
			a = atan2(-vx, vy)
		elif L.has("r"):
			a = T * L.r * (0.6 + 0.8 * r3) * (-1 if r4 < 0.5 else 1) + i
		elif L.has("rock"):
			a = sin(T * L.rock[1] * (0.8 + 0.4 * r3) + i) * L.rock[0]
		if L.has("fx"):
			s.x *= L.fx[1] + (1 - L.fx[1]) * absf(sin(T * L.fx[0] * (0.8 + 0.4 * r4) + i))
		if L.has("fy"):
			s.y *= L.fy[1] + (1 - L.fy[1]) * absf(sin(T * L.fy[0] * (0.8 + 0.4 * r4) + i))
		if L.has("blink"):
			s.y *= clampf(sin(T * L.blink * (0.7 + 0.6 * r3) + i * 2.1) * 6 + 1.6, 0, 1)
		if L.has("dir") and vx > 0:
			s.x = -s.x
		if absf(s.y) > 0.01:
			draw_mesh(shape(L.k, col), null, Transform2D(Vector2(cos(a), sin(a)) * s.x, Vector2(-sin(a), cos(a)) * s.y, at), Color(1, 1, 1, pa))


## Streaks along the way they fall, sorted into a few strengths so each lot is drawn at once.
func lines(L: Dictionary, j: int) -> void:
	var m: int = L.c.size()
	var B := []
	for i in m * 4:
		B.append(PackedVector2Array())
	for i in n:
		place(L, i, j)
		var way: Vector2 = Vector2(vx, vy).normalized() * L.len * (0.7 + 0.6 * r3) * sz
		var q := (i % m) * 4 + clampi(floori((pa / all - L.a[0]) / maxf(0.01, L.a[1] - L.a[0]) * 4), 0, 3)
		B[q].append(Vector2(px, py))
		B[q].append(Vector2(px, py) - way)
	for b in B.size():
		if B[b].size():
			var q := (b % 4 + 0.5) / 4.0
			draw_multiline(B[b], ink(L.c[b >> 2], lerpf(L.a[0], L.a[1], q) * all), lerpf(L.s[0], L.s[1], q) * sz)


func tail(at: Vector2, way: Vector2, long: float, r: float, col: String, a: float, steps: Array, glow: float, head: Color) -> void:
	var side := Vector2(-way.y, way.x) * r
	if a < 0.01 or r < 0.5 or long < 1:
		return
	for q in 3:
		draw_colored_polygon(PackedVector2Array([at + side, at - side, at - way * long * (1 - q * 0.3)]), ink(col, a * steps[q]))
	if glow > 0:
		blob(soft, at, Vector2.ONE * r * glow, ink(col, a * 0.5))
	blob(disc, at, Vector2.ONE * r, head)


func gust(L: Dictionary, i: int, c: Color) -> void:
	var d := -1.0 if vx < 0 else 1.0
	var p := PackedVector2Array()
	for q in 15:
		var u := q / 14.0
		p.append(Vector2(px - d * ps * u, py + sin(u * 5 + i) * 26))
	draw_polyline(p, c, 7)
	if L.has("curl") and i % 2:
		var y := py + sin(i) * 26
		p = PackedVector2Array([Vector2(px, y)])
		for q in range(1, 13):
			var g := q / 12.0 * 4.6
			var r := 74 * (1 - q / 15.0)
			p.append(Vector2(px + d * sin(g) * r, y - 74 + cos(g) * r))
		draw_polyline(p, c, 7)


## One soft flash with each bolt, at least a second and a half apart.
func bolt(L: Dictionary, j: int) -> void:
	var ev := maxf(2.5, L.every / am)
	var k := floori(t / ev)
	var age := t - k * ev - hash2(k, j) * ev * 0.4
	if age < 0 or age > 0.5:
		return
	var f := 1 - age / 0.5
	draw_rect(Rect2(0, 0, W, H), ink(L.c[0], 0.2 * f * f * all))
	var p := strike(k, Vector2(W * (0.12 + 0.76 * hash2(k, j + 1)), -20), (hash2(k, j + 2) - 0.5) * 700, H * (0.6 + 0.25 * hash2(k, j + 3)), 12, 11 * sz, j + 4, f, L.c[0])
	for b in 3:
		strike(k, p[2 + floori(hash2(k, j + 6 + b) * 7)], (hash2(k, j + 9 + b) - 0.5) * 1100, H * (0.14 + 0.14 * hash2(k, j + 12 + b)), 6, 6 * sz, j + 20 + b, f, L.c[0])


func strike(k: int, at: Vector2, dx: float, long: float, m: int, w: float, s: int, f: float, col: String) -> PackedVector2Array:
	var p := PackedVector2Array([at])
	for i in range(1, m + 1):
		p.append(at + Vector2(dx * i / m + (hash2(k * 13 + i, s) - 0.5) * 210 * sz, long * i / m))
	for q in [[w * 5, 0.16], [w * 2.4, 0.3], [w, 1.0]]:
		draw_polyline(p, ink(col, q[1] * f * all), q[0])
	return p


func funnel(L: Dictionary, j: int) -> void:
	var small: bool = L.has("small")
	var sm := 0.36 if small else 1.0
	for q in int(L.n):
		var bx := fposmod(hash2(q, j) * (W + 900) - 130 * T - cam.x * 0.6, W + 900) - 450 if small else W * (0.5 + 0.3 * sin(T * 0.12 + q * 2.5))
		var hh := H * 0.42 * sz if small else H * 1.02
		for i in range(60, -1, -1):
			var u := i / 60.0
			var r := (46 + 520 * pow(u, 1.7)) * sm * sz
			var at := Vector2(bx + sin(u * 5 - T * 2.2 + q) * 110 * u * sm, H * 0.95 - u * hh)
			var a := lerpf(L.a[1], L.a[0], u) * all * 0.4
			var c: String = L.c[i % L.c.size()]
			blob(disc, at, Vector2(r, r * 0.2 + 22 * sm), ink(c, a))
			put(at, 0, Vector2(1, 0.2 + 14 * sm / r))
			var g := T * 5 + i * 0.8
			draw_arc(Vector2.ZERO, r * 0.96, g, g + 1.5, 14, pale(c, 0.4, a * 1.3), 12 * sm)
			put()


## Fireworks: up, then out.
func burst(L: Dictionary, j: int) -> void:
	for i in n:
		var u: float = T / (L.every * 2.2) + hash2(i, j)
		var k := floori(u)
		var p: float = u - k
		var q := i * 41 + k
		var at := Vector2(W * (0.1 + 0.8 * hash2(q, j + 1)), H * lerpf(L.y[0], L.y[1], hash2(q, j + 2)))
		var col: String = L.c[floori(hash2(q, j + 3) * L.c.size())]
		var R := (320 + 260 * hash2(q, j + 4)) * sz
		if p < 0.24:
			var v: float = p / 0.24
			var y := lerpf(H * 0.9, at.y, 1 - (1 - v) * (1 - v))
			for w in 5:
				draw_circle(Vector2(at.x, y + w * 24), 7 - w, ink("#ffe9b0", (0.9 - w * 0.17) * all))
			continue
		var v: float = (p - 0.24) / 0.76
		var g := 1 - exp(-4 * v)
		var a := pow(1 - v, 1.3) * all
		for w in 34:
			var inner := w % 3 == 2
			var to := at + Vector2.from_angle(w / 34.0 * TAU + hash2(q, w) * 0.3) * R * (0.58 if inner else 1.0) * (0.85 + 0.15 * hash2(q, w + 50)) * g + Vector2(0, 260 * v * v)
			var r: float = 9 * (1 - v * 0.5) * sz
			blob(soft, to, Vector2.ONE * r * 3, ink(col, a * 0.5))
			blob(disc, to, Vector2.ONE * r, Color(1, 1, 1, a) if inner else pale(col, 0.4, a))
		if v < 0.12:
			blob(soft, at, Vector2.ONE * 260 * sz, ink(col, (1 - v / 0.12) * 0.5 * all))


## Frost: thick at the corners, eaten away towards the middle.
func ice() -> Texture2D:
	var im := Image.create(240, 135, false, Image.FORMAT_RGBA8)
	for y in 135:
		for x in 240:
			var dx := absf(x - 120) / 120.0
			var dy := absf(y - 67.5) / 67.5
			var m := 0.0
			for q in [[17.0, 0.5], [7.0, 0.3], [2.0, 0.2]]:
				var a: float = x / q[0]
				var b: float = y / q[0]
				var i := floori(a)
				var k := floori(b)
				m += q[1] * lerpf(lerpf(hash2(i, k + 901), hash2(i + 1, k + 901), a - i), lerpf(hash2(i, k + 902), hash2(i + 1, k + 902), a - i), b - k)
			im.set_pixel(x, y, Color(1, 1, 1, clampf((maxf(dx, dy) * 0.62 + dx * dy * 0.7 + m * 0.62 - 0.92) * 2.6, 0, 1)))
	return ImageTexture.create_from_image(im)
