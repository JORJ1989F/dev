extends Node3D
## Step in and it fires the hero the way it points. Jump fires at once.
## Produced by Jack Orville Rose Jr.
@export var power := 18.0
@export var up := 45.0
@export var wait := 1.0
@export var reach := Vector2(1.2, 1.9)
var rest := 0.0

func _physics_process(dt: float) -> void:
	rest = maxf(0.0, rest - dt)
	var p: Node3D = Game.player
	var more: Node = Game.main.get_node_or_null("From2D")
	if more == null or p == null or not "coyote" in p or p.dead or rest > 0.0 or more.cannon != null or Game.state != "play" or not is_visible_in_tree():
		return
	var d := p.global_position - global_position
	if Vector2(d.x, d.z).length() < reach.x and d.y > -0.6 and d.y < reach.y:
		more.load_cannon(self)
