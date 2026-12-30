extends Node3D
## A force field: slow, fast, high (jumps), nojump, poison, silence (no attacks) or calm (enemies fall asleep).
## Produced by Jack Orville Rose Jr.
@export_enum("slow", "fast", "high", "nojump", "poison", "silence", "calm") var kind := "slow"
@export var power := 1.0
@export var box := AABB(Vector3(-2, 0, -2), Vector3(4, 3, 4))

func _ready() -> void:
	add_to_group("field2d")
	var c: Color = {"slow": Color(0.5, 0.55, 1.0), "fast": Color(1.0, 0.7, 0.23), "high": Color(0.48, 0.89, 1.0), "nojump": Color(1.0, 0.42, 0.36), "poison": Color(0.56, 0.88, 0.35), "silence": Color(0.79, 0.82, 0.85), "calm": Color(0.91, 0.37, 0.82)}[kind]
	c.a = 0.14
	var m := MeshInstance3D.new()
	var b := BoxMesh.new()
	b.size = box.size
	var q := StandardMaterial3D.new()
	q.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	q.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	q.cull_mode = BaseMaterial3D.CULL_DISABLED
	q.albedo_color = c
	b.material = q
	m.mesh = b
	m.position = box.get_center()
	m.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(m)

func holds(at: Vector3) -> bool:
	return box.grow(0.1).has_point(to_local(at))
