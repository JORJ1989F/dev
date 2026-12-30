extends "res://scripts/shot.gd"
## A shot from the hero's weapon: it can bounce, seek, go through, explode, freeze, push, fly in an arc or come back.
## Produced by Jack Orville Rose Jr.
var w := {}
var left := 0
var age := 0.0
var back := false
var hits: Array = []

func on(k: String) -> bool:
	return bool(w.get(k, false))

func _physics_process(dt: float) -> void:
	var more: Node = Game.main.get_node_or_null("From2D")
	life -= dt
	age += dt
	if on("lob"):
		velocity.y -= 15.0 * dt
	if on("homing"):
		var e: Node3D
		for f in Game.enemies:
			if is_instance_valid(f) and not f.dead and not f in hits and f.global_position.distance_to(global_position) < 14.0 and (e == null or f.global_position.distance_to(global_position) < e.global_position.distance_to(global_position)):
				e = f
		if e:
			var s := velocity.length()
			velocity = velocity.lerp((e.global_position + Vector3.UP * e.tall * 0.5 - global_position).normalized() * s, minf(1.0, dt * 7.0)).normalized() * s
	if on("boomerang") and age > float(w.get("life", 1.0)) * 0.45 and Game.player:
		var d: Vector3 = Game.player.global_position + Vector3.UP * 0.9 - global_position
		if d.length() < 0.9:
			queue_free()
			return
		if not back:
			back = true
			hits.clear()
		velocity = velocity.lerp(d.normalized() * float(w.get("speed", 20.0)), minf(1.0, dt * 9.0))
	var a := global_position
	var b := a + velocity * dt
	if velocity.length() > 0.1:
		look_at(b, Vector3.UP if absf(velocity.normalized().y) < 0.98 else Vector3.RIGHT)
	var gone := false
	for e in Game.enemies.duplicate():
		if not is_instance_valid(e) or e.dead or e in hits or not e.is_visible_in_tree() or _near(a, b, e.global_position, e.tall) >= e.wide + 0.4:
			continue
		if e.tricks and e.tricks.ghost:
			continue
		if e.tricks and e.tricks.blocks(velocity):
			gone = true
			break
		hits.append(e)
		e.hurt(damage, velocity.normalized() * (0.1 if e.boss else 0.5))
		if float(w.get("ice", 0.0)) > 0.0:
			e.nap = maxf(e.nap, float(w["ice"]))
		if on("knock"):
			var l := (velocity * Vector3(1, 0, 1)).normalized()
			e.velocity = l * 18.0 + Vector3.UP * 5.0
			e.stun = 0.5
		if not (on("pierce") or on("boomerang")) or float(w.get("blast", 0.0)) > 0.0:
			gone = true
			break
	if not gone:
		for t in get_tree().get_nodes_in_group("breakable"):
			if t.is_visible_in_tree() and _near(a, b, t.get_parent().global_position, 1.6) < 0.95:
				t.hit(damage)
				gone = not on("pierce")
				break
	if not gone:
		var h := get_world_3d().direct_space_state.intersect_ray(PhysicsRayQueryParameters3D.create(a, b, 1))
		if h:
			if left > 0:
				left -= 1
				velocity = velocity.bounce(h.normal)
				b = h.position + h.normal * 0.05
				Game.play_sound("hit")
			else:
				gone = true
	global_position = b
	if gone or life <= 0.0:
		if float(w.get("blast", 0.0)) > 0.0 and more:
			more.blast(global_position, float(w["blast"]), damage)
		else:
			Game.main.puff(global_position, Color(0.5, 0.85, 1.0), 8)
		queue_free()
