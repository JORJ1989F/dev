extends Node
## Ways to move and fight for the enemy it hangs under. Change them in the Inspector.
## Produced by Jack Orville Rose Jr.

## style: walk, hop, charge, circle, fly, swoop, blink, shy, flee or still. The rest are numbers and switches.
@export var t := {}
const Pose := preload("res://scripts/pose.gd")
var e: CharacterBody3D
var base := 3.0
var ghost := false
var cool := 0.0
var shot_wait := 1.0
var rush := 0.0
var dive := 0.0
var way := Vector3.ZERO
var heal := 0.0
var call_wait := 0.0
var fire_way := 0.0
var last := Vector3.ZERO
var grown := 1.0
var small := false
var again := false
var helpers: Array = []
var copy: Node3D

func num(k: String) -> float:
	return float(t.get(k, 0.0))

func on(k: String) -> bool:
	return bool(t.get(k, false))

func _ready() -> void:
	e = get_parent()
	e.tricks = self
	base = e.speed
	shot_wait = float(t.get("every", 2.0)) * randf_range(0.5, 1.0)
	last = e.global_position
	if (num("split") > 0.0 and not small) or (num("revive") > 0.0 and not again):
		copy = e.duplicate()

func _exit_tree() -> void:
	if copy:
		copy.free()

func blocks(v: Vector3) -> bool:
	if not on("shield"):
		return false
	if v.dot(Vector3(sin(e.rotation.y), 0, cos(e.rotation.y))) >= 0.0:
		return false
	Game.play_sound("hit")
	Game.main.puff(e.global_position + Vector3.UP, Color(0.6, 0.83, 1.0), 8)
	return true

## Moves the enemy its own way. True when nothing else should move it this step.
func step(dt: float) -> bool:
	var p: Node3D = Game.player
	if p == null or e.dead:
		return false
	var to: Vector3 = p.global_position - e.global_position
	var flat := to * Vector3(1, 0, 1)
	var d := maxf(0.001, flat.length())
	var see: bool = d < e.sight and not ("dead" in p and p.dead) and Game.acts.blind <= 0.0 and not Game.acts.unseen
	cool -= dt
	e.speed = base
	extras(p, to, d, see, dt)
	if e.stun > 0.0 and not rush > 0.0:
		return false
	match t.get("style", "walk"):
		"still":
			e.speed = 0.0
		"shy":
			if see and "facing" in p and (-flat / d).dot(Vector3(sin(p.facing), 0, cos(p.facing))) > 0.35:
				e.speed = 0.0
		"flee":
			if see:
				return go(-flat / d * base, 8.0, dt)
		"circle":
			if see:
				return go((flat / d * ((d - 5.0) * 0.5) + Vector3(-flat.z, 0, flat.x) / d) * base, 6.0, dt)
		"hop":
			e.speed = 0.0
			if e.is_on_floor() and cool <= 0.0 and see:
				cool = randf_range(0.9, 1.4)
				way = flat / d * base * 1.5
				e.velocity = way + Vector3.UP * 8.5
				e.floor_snap_length = 0.0
				return go(way, 60.0, dt)
			if not e.is_on_floor():
				return go(way, 60.0, dt)
		"charge":
			if rush > 0.0:
				rush -= dt
				if e.is_on_wall():
					rush = 0.0
					e.nap = maxf(e.nap, 1.2)
					Game.shake = maxf(Game.shake, 0.3)
					Game.play_sound("boom")
				if to.length() < e.wide + 1.0 and p.has_method("hurt"):
					p.hurt(e.damage, e.global_position)
				return go(way, 60.0, dt)
			if see and cool <= 0.0 and d < 14.0 and d > 2.0:
				cool = 2.6
				rush = 1.0
				way = flat / d * base * 4.0
				Game.play_sound("check")
			elif cool > 1.2:
				e.speed = base * 0.4
		"blink":
			if see and cool <= 0.0:
				cool = 2.6
				var a := randf() * TAU
				var q: Vector3 = p.global_position + Vector3(cos(a), 0, sin(a)) * 3.4
				var h := e.get_world_3d().direct_space_state.intersect_ray(PhysicsRayQueryParameters3D.create(q + Vector3.UP * 2.0, q + Vector3.DOWN * 3.0, 1))
				if h:
					Game.main.puff(e.global_position + Vector3.UP, Color(0.69, 0.48, 1.0), 20)
					e.global_position = h.position + Vector3.UP * 0.05
					e.velocity = Vector3.ZERO
					e.cool = 0.7
					Game.main.puff(e.global_position + Vector3.UP, Color(0.69, 0.48, 1.0), 20)
		"fly", "swoop":
			return fly(p, to, flat, d, see, dt)
	return false

func go(v: Vector3, quick: float, dt: float) -> bool:
	e.velocity.x = lerpf(e.velocity.x, v.x, 1.0 - exp(-quick * dt))
	e.velocity.z = lerpf(e.velocity.z, v.z, 1.0 - exp(-quick * dt))
	e.rotation.y = lerp_angle(e.rotation.y, atan2(v.x, v.z), minf(1.0, 9.0 * dt))
	e.move_and_slide()
	show_it(dt)
	return true

func show_it(dt: float) -> void:
	e.pose["speed"] = Vector2(e.velocity.x, e.velocity.z).length() / 6.0
	e.pose["atk"] = 0.0
	e.pose["dead"] = false
	Pose.move(e.body, e.rig, e.pose, dt)
	if e.global_position.y < Game.main.floor_level:
		e.hurt(999, Vector3.ZERO)

func fly(p: Node3D, to: Vector3, flat: Vector3, d: float, see: bool, dt: float) -> bool:
	if t["style"] == "swoop":
		dive -= dt
		if dive <= 0.0 and see and cool <= 0.0 and d < 9.0:
			cool = 3.2
			dive = 1.0
			Game.play_sound("jump")
	var up := 0.6 if dive > 0.0 else 3.2
	var want: Vector3 = flat / d * base * (2.0 if dive > 0.0 else 1.0) if see and not (t["style"] == "fly" and d < 1.2) else Vector3.ZERO
	var y: float = (p.global_position.y + up if see else e.home.y + 3.0) - e.global_position.y
	e.velocity = e.velocity.lerp(Vector3(want.x, clampf(y, -1.4, 1.4) * 5.0, want.z), 1.0 - exp(-5.0 * dt))
	e.rotation.y = atan2(flat.x, flat.z)
	e.move_and_slide()
	show_it(dt)
	if d < e.wide + 0.6 and to.y < e.tall and to.y > -1.7 and p.has_method("hurt") and Game.state == "play":
		if p is CharacterBody3D and p.velocity.y < -1.5 and to.y > e.tall * 0.4 and not on("nostomp") and p.has_method("bounce"):
			p.bounce(1.6)
			e.hurt(2, Vector3.ZERO)
		else:
			p.hurt(e.damage, e.global_position)
	return true

func extras(p: Node3D, to: Vector3, d: float, see: bool, dt: float) -> void:
	if num("phase") > 0.0:
		var g := int(Game.time / num("phase")) % 2 == 1
		if g != ghost:
			ghost = g
			for m in e.get_node("Model").find_children("*", "GeometryInstance3D", true, false):
				m.transparency = 0.7 if g else 0.0
	if num("heal") > 0.0 and e.health < e.most:
		heal += dt
		if heal >= num("heal"):
			heal = 0.0
			e.health += 1
			Game.main.puff(e.global_position + Vector3.UP * e.tall, Color(0.48, 1.0, 0.6), 8)
	if (num("fan") > 0.0 or num("ring") > 0.0) and see:
		shot_wait -= dt
		if shot_wait <= 0.0:
			shot_wait = float(t.get("every", 2.0))
			var y := atan2(to.x, to.z)
			for i in int(num("fan")):
				_shoot(y + (i - (num("fan") - 1.0) / 2.0) * 0.26, to, d)
			for i in int(num("ring")):
				_shoot(i / num("ring") * TAU, to, d)
	if num("summon") > 0.0 and see:
		call_wait += dt
		if call_wait >= num("summon"):
			call_wait = 0.0
			helpers = helpers.filter(func(f): return is_instance_valid(f) and not f.dead)
			if helpers.size() < 3:
				var a := randf() * TAU
				var f: Node3D = Game.main.spawn("slime", e.global_position + Vector3(cos(a) * 1.5, 0.2, sin(a) * 1.5))
				f.health = 1
				f.most = 1
				f.drop = "none"
				f.sight = 30.0
				helpers.append(f)
				Game.play_sound("power")
	if on("trail") and e.is_on_floor():
		fire_way += e.global_position.distance_to(last)
		if fire_way > 1.1 and e.more:
			fire_way = 0.0
			e.more.fire_at(e.global_position)
	last = e.global_position

func _shoot(y: float, to: Vector3, d: float) -> void:
	var f := Vector3(sin(y), 0, cos(y))
	Game.main.shoot(e.global_position + f * (e.wide + 0.3) + Vector3.UP * e.tall * 0.6, f * 11.0 + Vector3.UP * clampf((to.y + 0.9 - e.tall * 0.6) / d, -0.5, 0.5) * 11.0, e.damage, false)

func hurt() -> void:
	if on("grow") and grown < 2.4:
		grown *= 1.18
		e.tall *= 1.18
		e.wide *= 1.12
		e.get_node("Model").scale *= 1.18

func beaten() -> void:
	if num("boom") > 0.0:
		var at := e.global_position
		var r := num("boom")
		get_tree().create_timer(0.25).timeout.connect(func(): Game.main.explode(at, r, 1))
	if num("split") > 0.0 and not small:
		for i in int(num("split")):
			var a := i / num("split") * TAU
			var c := _copy()
			c.get_node("Tricks").small = true
			c.get_node("Tricks").t = {}
			_place(c, e.global_position + Vector3(cos(a) * 0.9, 0.1, sin(a) * 0.9))
			c.health = maxi(1, roundi(e.most / 2.0))
			c.most = c.health
			c.tall = e.tall * 0.6
			c.wide = e.wide * 0.6
			c.scale = Vector3.ONE * 0.6
			c.velocity = Vector3(cos(a) * 5.0, 5.0, sin(a) * 5.0)
	if num("revive") > 0.0 and not again:
		var c := _copy()
		var at := e.global_position
		var most: int = e.most
		c.get_node("Tricks").again = true
		get_tree().create_timer(num("revive")).timeout.connect(func():
			if Game.state == "play" and is_instance_valid(Game.main):
				_place_at(c, at)
				c.health = most
				c.most = most
				Game.main.puff(at + Vector3.UP, Color.WHITE, 16)
				Game.play_sound("power")
			else:
				c.free())

func _copy() -> CharacterBody3D:
	return copy.duplicate()

func _place(c: Node3D, at: Vector3) -> void:
	e.get_parent().add_child(c)
	c.global_position = at

static func _place_at(c: Node3D, at: Vector3) -> void:
	Game.main.get_node("Objects").add_child(c)
	c.global_position = at + Vector3.UP * 0.1
