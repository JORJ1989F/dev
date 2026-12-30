extends ColorRect
## Darkness with holes of light round the hero, lamps and anything that glows.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

const MOST := 48
var game = null


func _ready() -> void:
	var s := Shader.new()
	s.code = "shader_type canvas_item;
uniform vec3 lights[48];
uniform int many = 0;
uniform vec2 area = vec2(3840.0, 2160.0);
uniform float strength = 0.95;
void fragment() {
	vec2 at = UV * area;
	float lit = 0.0;
	for (int i = 0; i < many; i++) {
		float d = distance(at, lights[i].xy) / max(1.0, lights[i].z);
		float glow = d < 0.35 ? mix(0.9, 0.4, d / 0.35) : max(0.0, 0.4 * (1.0 - (d - 0.35) / 0.65));
		lit = lit + (1.0 - lit) * glow;
	}
	COLOR = vec4(0.02, 0.027, 0.07, strength * (1.0 - lit));
}"
	var m := ShaderMaterial.new()
	m.shader = s
	material = m


func _process(_dt: float) -> void:
	visible = game != null and game.level != null and game.is_dark()
	if not visible:
		return
	var view: Rect2 = game.view_box()
	var zoom: float = size.x / view.size.x
	var list := PackedVector3Array()
	var put = func(p: Vector2, r: float):
		if list.size() < MOST and p.x + r > view.position.x and p.x - r < view.end.x and p.y + r > view.position.y and p.y - r < view.end.y:
			list.append(Vector3((p.x - view.position.x) * zoom, (p.y - view.position.y) * zoom, r * zoom))
	put.call(game.player.position, game.hero_light())
	put.call(game.player.position, game.hero_light() * 0.6)
	for e in game.pieces:
		if e.alive and not e.gone and e.light > 0:
			put.call(e.position, e.light)
	for s in game.shots:
		put.call(s.pos, 160.0)
	var n := list.size()
	while list.size() < MOST:
		list.append(Vector3.ZERO)
	material.set_shader_parameter("lights", list)
	material.set_shader_parameter("many", n)
	material.set_shader_parameter("area", size)
