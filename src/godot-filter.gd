extends ColorRect
## The filter of a level: black and white, sepia, old TV and the rest, over the picture and under the score.
## Every filter comes down to the same few numbers, kept for each level in game.json under "filters".
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

const CODE := "shader_type canvas_item;
uniform sampler2D picture : hint_screen_texture, repeat_disable, filter_linear;
uniform vec2 area = vec2(3840.0, 2160.0);
uniform vec3 red = vec3(1.0, 0.0, 0.0);
uniform vec3 green = vec3(0.0, 1.0, 0.0);
uniform vec3 blue = vec3(0.0, 0.0, 1.0);
uniform vec3 lift = vec3(0.0);
uniform vec3 ramp[8];
uniform int ramps = 0;
uniform bool steps = false;
uniform float strength = 1.0;
uniform int post = 0;
uniform float blocks = 0.0;
uniform float slip = 0.0;
uniform float soft = 0.0;
uniform float scan = 0.0;
uniform float grain = 0.0;
uniform float corners = 0.0;
uniform float flicker = 0.0;

vec3 at(vec2 uv) {
	return texture(picture, clamp(uv, vec2(0.0), vec2(1.0))).rgb;
}

void fragment() {
	vec2 uv = SCREEN_UV;
	if (blocks > 1.0) {
		uv = (floor(uv * area / blocks) + 0.5) * blocks / area;
	}
	vec3 c = at(uv);
	if (soft > 0.0) {
		vec3 sum = c;
		for (int i = 0; i < 16; i++) {
			float a = float(i) * 2.399963;
			float r = sqrt(float(i + 1) / 16.0) * soft * 2.0;
			sum += at(uv + vec2(cos(a), sin(a)) * r / area);
		}
		c = mix(c, sum / 17.0, 0.6);
	}
	if (slip > 0.0) {
		c.r = at(uv - vec2(slip / area.x, 0.0)).r;
		c.b = at(uv + vec2(slip / area.x, 0.0)).b;
	}
	c = clamp(vec3(dot(red, c), dot(green, c), dot(blue, c)) + lift, 0.0, 1.0);
	if (ramps > 1) {
		float l = clamp(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0);
		vec3 m;
		if (steps) {
			m = ramp[min(int(l * float(ramps)), ramps - 1)];
		} else {
			float f = l * float(ramps - 1);
			int i = min(int(f), ramps - 2);
			m = mix(ramp[i], ramp[i + 1], f - float(i));
		}
		c = mix(c, m, strength);
	}
	if (post > 1) {
		vec3 p = min(floor(c * float(post)), vec3(float(post - 1))) / float(post - 1);
		c = mix(c, p, strength);
	}
	if (scan > 0.0 && fract(UV.y * 240.0) < 0.5) {
		c *= 1.0 - scan * 0.75;
	}
	if (grain > 0.0) {
		vec2 g = floor(UV * vec2(900.0, 900.0 * area.y / area.x)) + floor(TIME * 10.0) * 17.0;
		float n = fract(sin(dot(g, vec2(12.9898, 78.233))) * 43758.5453);
		c = mix(c, vec3(step(0.5, n)), abs(n - 0.5) * grain * 0.8);
	}
	float far = length((UV - 0.5) * 2.0);
	c *= 1.0 - corners * 0.9 * clamp((far - 0.594) / 0.891, 0.0, 1.0);
	float beat = fract(TIME / 2.3);
	if ((beat > 0.22 && beat < 0.24) || (beat > 0.61 && beat < 0.64) || (beat > 0.81 && beat < 0.83)) {
		c *= 1.0 - flicker * 0.16;
	}
	COLOR = vec4(c, 1.0);
}"

var game = null
var seen := -1


func _ready() -> void:
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	var m := ShaderMaterial.new()
	m.shader = Shader.new()
	m.shader.code = CODE
	material = m


func _process(_dt: float) -> void:
	if game and game.level_ix != seen:
		seen = game.level_ix
		var all: Array = game.data.get("filters", [])
		look(all[seen] if seen < all.size() else null)
	if visible:
		material.set_shader_parameter("area", Vector2(3840.0, 3840.0 * size.y / maxf(1.0, size.x)))


## Sets the numbers of one filter, or switches it off with null.
func look(f) -> void:
	visible = f != null
	if f == null:
		return
	var m: Array = f.m
	material.set_shader_parameter("red", Vector3(m[0], m[1], m[2]))
	material.set_shader_parameter("green", Vector3(m[4], m[5], m[6]))
	material.set_shader_parameter("blue", Vector3(m[8], m[9], m[10]))
	material.set_shader_parameter("lift", Vector3(m[3], m[7], m[11]))
	var list := PackedVector3Array()
	for c in f.map if f.map else []:
		list.append(Vector3(c[0], c[1], c[2]))
	material.set_shader_parameter("ramps", list.size())
	while list.size() < 8:
		list.append(Vector3.ZERO)
	material.set_shader_parameter("ramp", list)
	material.set_shader_parameter("steps", f.step > 0)
	material.set_shader_parameter("strength", f.mix)
	material.set_shader_parameter("post", int(f.post))
	var names := {"blocks": "px", "slip": "slip", "soft": "blur", "scan": "scan", "grain": "grain", "corners": "vig", "flicker": "flick"}
	for k in names:
		material.set_shader_parameter(k, float(f[names[k]]))
