extends Node3D
## Takes over the camera: when the hero is near, inside the object it hangs under, or as an opening shot.
## Produced by Jack Orville Rose Jr.
@export_enum("near", "inside", "start") var when := "near"
@export var reach := 12.0
@export_enum("hero", "ahead", "side") var view := "hero"
@export var dist := 10.0
@export var lens := 0.0
@export var ease_in := 0.8
@export var hold := 2.0
@export var box := AABB(Vector3(-0.5, -0.5, -0.5), Vector3.ONE)

func _ready() -> void:
	add_to_group("camspot")

## How strongly it wants the camera: below 1 it does, and the lowest wins.
func want(at: Vector3) -> float:
	if not is_visible_in_tree() and not get_parent().visible:
		return 9.0
	match when:
		"start":
			return -1.0 if Game.time < hold else 9.0
		"inside":
			return 0.0 if box.grow(0.3).has_point(to_local(at + Vector3.UP * 0.8)) else 9.0
	return global_position.distance_to(at) / reach

func ahead() -> Vector3:
	return global_basis.z.normalized()
