extends Control
## Hearts, score, keys, time, power-ups, the boss and messages.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

var game = null


func _process(_dt: float) -> void:
	queue_redraw()


func say(at: Vector2, text: String, size_px: int, color := Color.WHITE, align := HORIZONTAL_ALIGNMENT_LEFT, width := -1.0) -> void:
	var f := ThemeDB.fallback_font
	text = tr(text)
	draw_string_outline(f, at, text, align, width, size_px, 18, Color(0, 0, 0, 0.75))
	draw_string(f, at, text, align, width, size_px, color)


func heart(at: Vector2, r: float, color: Color) -> void:
	draw_circle(at + Vector2(-r * 0.48, -r * 0.2), r * 0.55, color)
	draw_circle(at + Vector2(r * 0.48, -r * 0.2), r * 0.55, color)
	draw_colored_polygon(PackedVector2Array([at + Vector2(-r * 0.96, 0.02 * r), at + Vector2(r * 0.96, 0.02 * r), at + Vector2(0, r)]), color)


func _draw() -> void:
	if game == null or game.R == null or game.state == "title" or game.level == null:
		return
	var R = game.R
	if game.get_node("Look/Filter").visible or game.get_node("Look/Style").visible:
		var view: Rect2 = game.view_box()
		var k: float = 3840.0 / view.size.x
		draw_set_transform(-view.position * k, 0.0, Vector2(k, k))
		game.fx.signs(self)
		draw_set_transform(Vector2.ZERO)
	var p = R.player
	var hs: float = float(game.data.get("hud", {}).get("size", 1)) * 1.15
	draw_set_transform(Vector2.ZERO, 0.0, Vector2(hs, hs))
	if p.p.get("kit"):
		for i in int(R.topHearts()):
			heart(Vector2(110 + i * 96, 110), 50, Color(0, 0, 0, 0.45))
	for i in int(maxf(0, R.lives)):
		heart(Vector2(110 + i * 96, 110), 50, Color(0, 0, 0, 0.6))
		heart(Vector2(110 + i * 96, 106), 42, Color("ff4d6d"))
	var y := 240.0
	if p.p.get("kit"):
		draw_circle(Vector2(110, y - 20), 27, Color("ffc93c"))
		say(Vector2(164, y), "x %d" % int(R.purse), 62)
		y += 100
	elif R.coinsTotal > 0:
		draw_circle(Vector2(110, y - 20), 34, Color(0, 0, 0, 0.7))
		draw_circle(Vector2(110, y - 20), 27, Color("ffc93c"))
		say(Vector2(164, y), "%d / %d" % [int(R.coinsGot), int(R.coinsTotal)], 62)
		y += 100
	for q in game.data.get("counters", []):
		if not q.get("show", true):
			continue
		say(Vector2(74, y), str(q.name) + " %d" % int(R.count.get(q.id, 0)) + (" / %d" % int(q.goal) if float(q.get("goal", 0)) > 0 else ""), 56)
		y += 92
	if R.keys > 0:
		say(Vector2(74, y), "Keys: %d" % int(R.keys), 60, Color("ffd23f"))
		y += 100
	if p.p.get("kit"):
		var x := 74.0
		for k in (["sword"] if R.tool("sword") else []) + ([R.kitSel] if R.kitSel != "" else []):
			draw_rect(Rect2(x, y - 50, 150, 150), Color(0.05, 0.05, 0.06, 0.78))
			draw_rect(Rect2(x, y - 50, 150, 150), Color(1, 1, 1, 0.35) if k == "sword" else Color(str(game.data.get("accent", "#f2b233"))), false, 6.0)
			tool_picture(k, Rect2(x + 22, y - 30, 110, 110))
			draw_string(ThemeDB.fallback_font, Vector2(x + 12, y - 12), "X" if k == "sword" else "C", HORIZONTAL_ALIGNMENT_LEFT, -1, 34)
			if k == "bow" or k == "bombs":
				draw_string(ThemeDB.fallback_font, Vector2(x + 80, y + 90), str(int(R.N(R.kit.get("arrows" if k == "bow" else "shells")))), HORIZONTAL_ALIGNMENT_RIGHT, 60, 42, Color("ffe08a"))
			x += 170.0
		for k in R.TOOLKEYS:
			if R.tool(k) and k != "sword" and k != R.kitSel:
				tool_picture(k, Rect2(x, y + 40, 62, 62))
				x += 74.0
		y += 200
	var chips := [[1.0 if p.shield else 0.0, "Shield", "3f9bff", 1.0], [p.starT, "Star", "ffd23f", 8.0], [p.speedT, "Speed", "ff8a3c", 8.0], [p.magnetT, "Magnet", "e5372b", 10.0], [p.featherT, "High jump", "7be3ff", 10.0], [p.blasterT, "Blaster", "57c27a", 12.0], [p.jetT, "Jet", "c9d1d9", 6.0], [R.frozenT, "Freeze", "35c3e8", 6.0], [R.doubleT, "x2", "e85fd0", 15.0], [R.slowT, "Slow motion", "7be3ff", 10.0]]
	for k in p.buff:
		chips.append([p.buff[k], str(R.PNAME.get(k, k)).get_slice(":", 0), "ff6a5c" if R.BADBUFF.has(k) else "c8a8ff", 10.0])
	for c in chips:
		if not R.N(c[0]) > 0:
			continue
		draw_rect(Rect2(74, y - 40, 330, 60), Color(0.05, 0.05, 0.06, 0.8))
		draw_rect(Rect2(74, y - 40, 10, 60), Color(c[2]))
		draw_rect(Rect2(84, y + 12, 320 * clampf(c[0] / c[3], 0, 1), 8), Color(c[2]))
		draw_string(ThemeDB.fallback_font, Vector2(102, y + 2), tr(c[1]), HORIZONTAL_ALIGNMENT_LEFT, 300, 40)
		y += 74
	draw_set_transform(Vector2.ZERO)
	var edge := 1240.0 if game.get_node("Touch/Buttons").visible else 1000.0          # room for the pause button
	var right := func(at_y: float, text: String, px: int, col: Color): say(Vector2(size.x - edge, at_y), text, px, col, HORIZONTAL_ALIGNMENT_RIGHT, 920)
	right.call(130, str(int(R.score)).pad_zeros(5), 90, Color.WHITE)
	var low: bool = R.timeLeft < 10
	if R.N(R.scene.get("timeLimit")) > 0:
		right.call(220, game.clock_text(maxf(0, R.timeLeft)), 70 if low else 60, Color("ff6a5c") if low else Color("ffe08a"))
	else:
		right.call(220, game.clock_text(R.levelTime), 50, Color("d2cfc8"))
	var hy := 310.0
	for q in [[R.jumpsLeft >= 0, "Jumps %d" % int(R.jumpsLeft), "7be3ff"], [R.N(R.RU.get("ammo")) > 0, "Shots %d" % int(R.ammo), "ffd27a"], [R.N(R.RU.get("goalCoins")) > 0, "Collect %d" % int(R.N(R.RU.get("goalCoins"))), "ffc93c"], [R.RU.get("coinShield"), "Guard %d" % int(R.purse), "ffc93c" if R.purse > 0 else "ff6a5c"], [R.N(R.RU.get("goalFar")) > 0, "%d to go" % int(maxf(0, ceilf(R.N(R.RU.get("goalFar")) - p.x / 120))), "7be3ff"], [R.RU.get("goalBreak"), "Blocks %d" % R.ents.filter(func(e): return e.alive and e.role == "breakable").size(), "ffb13b"], [R.N(R.RU.get("goalScore")) > 0, "Reach %d" % int(R.N(R.RU.get("goalScore"))), "ffc93c"]]:
		if q[0]:
			right.call(hy, q[1], 50, Color(q[2]))
			hy += 70
	if R.N(R.RU.get("survive")) > 0:
		say(Vector2(size.x / 2 - 500, 220), "Hold on " + game.clock_text(maxf(0, R.RU.survive - R.levelTime)), 60, Color("ffe08a"), HORIZONTAL_ALIGNMENT_CENTER, 1000)
	for e in R.ents:
		if e.alive and e.role == "enemy" and e.p.get("boss") and not e.dying > 0 and absf(e.x - R.camX - R.vw / 2) < R.vw and R.sameRoom(e):
			var x := size.x / 2 - 700
			draw_rect(Rect2(x - 10, 110, 1420, 60), Color(0.05, 0.05, 0.06, 0.85))
			draw_rect(Rect2(x, 120, 1400 * clampf(e.hp / maxf(1, R.N(e.hp0)), 0, 1), 40), Color("ff4d4d") if e.s.get("rage") else Color("ffb13b"))
			say(Vector2(x, 96), str(e.o.get("name", "Boss")).rstrip(" 0123456789"), 46, Color("f4f1ea"), HORIZONTAL_ALIGNMENT_CENTER, 1400)
			break
	if game.opts.get("cover"):
		return
	if R.banner > 0 and not R.ending:
		var a := clampf(R.banner / 0.5, 0, 1) * clampf((2.6 - R.banner) / 0.25, 0, 1)
		say(Vector2(200, size.y * 0.27), game.level.title.to_upper(), 150, Color(1, 1, 1, a), HORIZONTAL_ALIGNMENT_CENTER, size.x - 400)
	if R.hintT > 0:
		say(Vector2(200, size.y - 170), str(R.hint), 72, Color(1, 1, 1, minf(1, R.hintT * 2)), HORIZONTAL_ALIGNMENT_CENTER, size.x - 400)
	var i := 0
	for q in game.notes:
		var k := clampf(minf(q[2], 4.0 - q[2]) / 0.3, 0.0, 1.0)
		var x := size.x - 980.0 * k - 20.0
		draw_rect(Rect2(x, 400 + i * 190, 980, 170), Color(0.05, 0.05, 0.06, 0.92))
		draw_rect(Rect2(x, 400 + i * 190, 14, 170), Color(str(game.data.get("accent", "#f2b233"))))
		say(Vector2(x + 50, 455 + i * 190), q[0], 46, Color(str(game.data.get("accent", "#f2b233"))))
		say(Vector2(x + 50, 530 + i * 190), q[1], 62)
		i += 1


var _tools := {}


func tool_picture(k: String, at: Rect2) -> void:
	if not _tools.has(k):
		var f := str(game.data.get("tools", {}).get(k, {}).get("file", ""))
		_tools[k] = load("res://" + f) if f != "" else null
	if _tools[k]:
		draw_texture_rect(_tools[k], at, false)
