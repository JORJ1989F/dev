extends CanvasLayer
## Comfort: keys the player can change, colors for color-blind players, and high contrast. One place for 2D and 3D levels.
## Kept on the player's computer in user://comfort.json.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

signal changed
signal shut

## Each action: its name, the words for it, and every input action of the game that it stands for.
const ACTS := [["jump", "Jump", ["jump"]], ["left", "Left", ["left"]], ["right", "Right", ["right"]], ["up", "Up, climb, go", ["up", "go"]], ["down", "Down, duck, brake", ["down", "back"]], ["fire", "Shoot, hit, talk", ["fire", "hit"]], ["dash", "Dash or run", ["dash", "run"]], ["use", "Use", ["use"]], ["restart", "Back on the road", ["reset"]], ["pause", "Pause", ["pause"]]]
const SIGHTS := ["none", "deutan", "protan", "tritan"]
const SIGHT_NAMES := {"none": "Normal", "deutan": "Red and green, type 1", "protan": "Red and green, type 2", "tritan": "Blue and yellow"}
## Nine numbers for colors in linear light: the part a player cannot see is moved into colors they can.
const SIGHT := {"deutan": [1, 0, 0, 0.1628, 0.725, 0.1122, 0.4547, -0.6454, 1.1907], "protan": [1, 0, 0, 0.4789, 0.4769, 0.0442, 0.5973, -0.6887, 1.0914], "tritan": [0.7412, -0.4072, 0.666, 0.0751, 0.5852, 0.3397, 0, 0, 1]}
const CODE := "shader_type canvas_item;
uniform sampler2D picture : hint_screen_texture, repeat_disable, filter_nearest;
uniform vec3 r = vec3(1.0, 0.0, 0.0);
uniform vec3 g = vec3(0.0, 1.0, 0.0);
uniform vec3 b = vec3(0.0, 0.0, 1.0);
uniform float punch = 0.0;
void fragment() {
	vec3 c = texture(picture, SCREEN_UV).rgb;
	vec3 l = pow(max(c, vec3(0.0)), vec3(2.2));
	c = pow(clamp(vec3(dot(r, l), dot(g, l), dot(b, l)), 0.0, 1.0), vec3(1.0 / 2.2));
	c = mix(c, clamp((mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), c, 1.25) - 0.5) * 1.3 + 0.5, 0.0, 1.0), punch);
	COLOR = vec4(c, 1.0);
}"

var keys := {}
var sight := "none"
var contrast := false
var three := false
var glass: ColorRect
var box: VBoxContainer
var back: ColorRect
var waiting := ""
var page := ""
var made := {}


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	layer = 120
	glass = ColorRect.new()
	glass.set_anchors_preset(Control.PRESET_FULL_RECT)
	glass.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var sh := Shader.new()
	sh.code = CODE
	var m := ShaderMaterial.new()
	m.shader = sh
	glass.material = m
	var top := CanvasLayer.new()
	top.layer = 126
	top.add_child(glass)
	add_child(top)
	back = ColorRect.new()
	back.color = Color(0.05, 0.055, 0.07, 0.96)
	back.set_anchors_preset(Control.PRESET_FULL_RECT)
	back.visible = false
	add_child(back)
	var mid := CenterContainer.new()
	mid.set_anchors_preset(Control.PRESET_FULL_RECT)
	back.add_child(mid)
	box = VBoxContainer.new()
	mid.add_child(box)
	var f := FileAccess.open("user://comfort.json", FileAccess.READ)
	if f:
		var j = JSON.parse_string(f.get_as_text())
		if j is Dictionary:
			if j.get("keys") is Dictionary:
				for a in ACTS:
					if j.keys.has(a[0]):
						keys[a[0]] = int(j.keys[a[0]])
			sight = str(j.get("sight", "none")) if SIGHTS.has(str(j.get("sight", "none"))) else "none"
			contrast = bool(j.get("contrast", false))
	wear()


func keep() -> void:
	var f := FileAccess.open("user://comfort.json", FileAccess.WRITE)
	if f:
		f.store_string(JSON.stringify({"keys": keys, "sight": sight, "contrast": contrast}))


## Puts the color help on or takes it off.
func wear() -> void:
	var m := glass.material as ShaderMaterial
	var n: Array = SIGHT.get(sight, [1, 0, 0, 0, 1, 0, 0, 0, 1])
	m.set_shader_parameter("r", Vector3(n[0], n[1], n[2]))
	m.set_shader_parameter("g", Vector3(n[3], n[4], n[5]))
	m.set_shader_parameter("b", Vector3(n[6], n[7], n[8]))
	m.set_shader_parameter("punch", 1.0 if contrast and three else 0.0)
	glass.visible = sight != "none" or contrast and three
	changed.emit()


## Gives every action the key the player picked. Keys nobody moved keep their work.
func apply() -> void:
	for a in ACTS:
		for act in a[2]:
			if not InputMap.has_action(act):
				continue
			if not made.has(act):
				made[act] = InputMap.action_get_events(act).filter(func(e): return e is InputEventKey).map(func(e): return e.physical_keycode)
			for e in InputMap.action_get_events(act):
				if e is InputEventKey:
					InputMap.action_erase_event(act, e)
			var codes: Array = made[act].filter(func(c): return not keys.values().has(float(c)) and not keys.values().has(int(c)))
			if keys.has(a[0]):
				codes.push_front(int(keys[a[0]]))
			if act == "pause" and not codes.has(KEY_ESCAPE):
				codes.append(KEY_ESCAPE)
			for c in codes:
				var n := InputEventKey.new()
				n.physical_keycode = c
				InputMap.action_add_event(act, n)


## The input actions were made again, for another kind of level.
func fresh(is_three: bool) -> void:
	three = is_three
	made = {}
	apply()
	wear()


## Is this key down, or the one the player picked for the same work?
func down(act: String, first: int) -> bool:
	if keys.has(act) and Input.is_physical_key_pressed(int(keys[act])):
		return true
	return Input.is_physical_key_pressed(first) and not keys.values().has(first)


func word(act: String) -> String:
	for a in ACTS:
		if a[0] == act:
			for i in a[2]:
				if InputMap.has_action(i):
					for e in InputMap.action_get_events(i):
						if e is InputEventKey:
							return OS.get_keycode_string(e.physical_keycode)
	return ""


func open() -> void:
	page = "comfort"
	draw()


func close() -> void:
	page = ""
	waiting = ""
	back.visible = false
	shut.emit()


func draw() -> void:
	back.visible = true
	var big := get_viewport().get_visible_rect().size.y / 1080.0
	for c in box.get_children():
		box.remove_child(c)
		c.queue_free()
	box.add_theme_constant_override("separation", int(10 * big))
	var t := Label.new()
	t.text = "Comfort and keys" if page == "comfort" else "Press a key. Esc leaves it as it was." if waiting != "" else "Keys"
	t.add_theme_font_size_override("font_size", int(46 * big))
	t.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	box.add_child(t)
	var list := []
	if page == "comfort":
		if has_node("/root/Words") and get_node("/root/Words").pick.size() > 1:
			var w9 := get_node("/root/Words")
			list.append(["Language: " + w9.title(), func(): w9.next()])
		list += [["Colors: " + SIGHT_NAMES[sight], func(): sight = SIGHTS[(SIGHTS.find(sight) + 1) % SIGHTS.size()]; wear()], ["High contrast: " + ("On" if contrast else "Off"), func(): contrast = not contrast; wear()], ["Change the keys", func(): page = "keys"], ["Back", close]]
	else:
		for a in ACTS:
			if a[2].any(func(i): return InputMap.has_action(i)):
				list.append([a[1] + ":  " + ("..." if waiting == a[0] else word(a[0])), func(): waiting = a[0]])
		list.append(["Back to the first keys", func(): keys = {}; apply()])
		list.append(["Back", func(): page = "comfort"])
	for q in list:
		var b := Button.new()
		b.text = "  " + q[0] + "  "
		b.custom_minimum_size = Vector2(620 * big, 58 * big)
		b.add_theme_font_size_override("font_size", int(30 * big))
		b.pressed.connect(func(): q[1].call(); keep(); if page != "": draw())
		box.add_child(b)
	(box.get_child(1) as Button).grab_focus.call_deferred()


func _input(e: InputEvent) -> void:
	if page == "":
		return
	if waiting != "":
		if e is InputEventKey and e.pressed and not e.is_echo():
			get_viewport().set_input_as_handled()
			if e.physical_keycode != KEY_ESCAPE:
				for k in keys.keys():
					if int(keys[k]) == e.physical_keycode:
						keys.erase(k)
				keys[waiting] = int(e.physical_keycode)
				apply()
				keep()
			waiting = ""
			draw()
		return
	if e.is_action_pressed("ui_cancel"):
		get_viewport().set_input_as_handled()
		if page == "keys":
			page = "comfort"
			draw()
		else:
			close()
