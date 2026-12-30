extends Node
## Mechanics from the 2D side for a 3D level: more moves, toughness and a weapon for the hero, and rules for the whole level.
## Change the numbers in the Inspector. Everything left at zero or off does nothing.
## Produced by Jack Orville Rose Jr.

## More jumps, hover, flap, jet pack, ground pound, charged jump, clouds, grapple, recall, blink, water walking, wall climbing, size.
@export var moves := {}
## Armor, healing, a shield that comes back, a second chance, thorns, magnet, vampire, orbs, a helper, shock landing, stealth.
@export var guard := {}
## Pattern, damage, seconds between shots, speed and what the shots do. Empty means no weapon.
@export var weapon := {}
## Rising lava, wind, earthquakes, falling rocks, enemies and gifts that arrive, hot floor, hunger, gravity, and three ways to win.
@export var twist := {}

const GRAVITY := 24.0
const Shot := preload("res://scripts/hero_shot.gd")
var size := 1.0
var fuel := 0.0
var hang := 0.0
var clouds := 0
var air := 0
var charge := 0.0
var pound := false
var pound_wait := 0.0
var trail: Array = []
var trail_wait := 0.0
var blink_rest := 0.0
var zip := Vector3.INF
var zip_time := 0.0
var cannon: Node3D
var cannon_wait := 0.0
var flying := 0.0
var fly := Vector3.ZERO
var armor := 0
var shield := 1e9
var second_used := false
var heal := 0.0
var still := 0.0
var poison := 0.0
var orbs: Array = []
var orb_rest := {}
var buddy: Node3D
var buddy_wait := 1.0
var reload := 0.0
var burst := 0
var burst_wait := 0.0
var beaten_count := 0
var here: Array = []
var fires: Array = []
var rocks: Array = []
var steps: Array = []
var wait := {}
var lava: MeshInstance3D
var got := 0
var sample: Node3D
var clock := 0.0

func num(d: Dictionary, k: String) -> float:
	return float(d.get(k, 0.0))

func on(d: Dictionary, k: String) -> bool:
	return bool(d.get(k, false))

func ball(colour: Color, r: float) -> MeshInstance3D:
	var m := MeshInstance3D.new()
	var s := SphereMesh.new()
	s.radius = r
	s.height = r * 2.0
	var q := StandardMaterial3D.new()
	q.albedo_color = colour
	q.emission_enabled = true
	q.emission = colour
	q.emission_energy_multiplier = 1.4
	s.material = q
	m.mesh = s
	Game.main.add_child.call_deferred(m)
	return m

func _ready() -> void:
	fuel = num(moves, "jet")
	hang = num(moves, "hover")
	clouds = int(num(moves, "clouds"))
	size = float(moves.get("size", 1.0))
	armor = int(num(guard, "armor"))
	for i in int(num(guard, "orb")):
		orbs.append(ball(Color(1.0, 0.82, 0.25), 0.22))
	if on(guard, "buddy"):
		buddy = ball(Color(0.48, 0.89, 1.0), 0.17)
	if num(twist, "arrivals") > 0.0:
		for o in Game.main.get_node("Objects").get_children():
			if "ai" in o and not o.boss:
				sample = o.duplicate()
				break
	if num(twist, "rise") > 0.0:
		_make_lava.call_deferred()
	if num(twist, "survive") > 0.0:
		_say_survive.call_deferred()

func _say_survive() -> void:
	await get_tree().create_timer(0.5).timeout
	if Game.hud:
		Game.say("Hold on for %d seconds" % int(num(twist, "survive")), 4.0)

func _make_lava() -> void:
	lava = MeshInstance3D.new()
	var p := PlaneMesh.new()
	p.size = Vector2.ONE * float(Game.main.get_node("Land").size) * 1.4
	var q := StandardMaterial3D.new()
	q.albedo_color = Color(1.0, 0.29, 0.07)
	q.emission_enabled = true
	q.emission = Color(1.0, 0.23, 0.03)
	q.emission_energy_multiplier = 1.6
	p.material = q
	lava.mesh = p
	Game.main.add_child(lava)
	var y: float = Game.player.global_position.y if Game.player else 0.0
	lava.position.y = maxf(Game.main.floor_level + 0.5, y - 9.0)

func _exit_tree() -> void:
	if sample:
		sample.free()

func field(kind: String) -> float:
	for f in here:
		if is_instance_valid(f) and f.kind == kind:
			return f.power
	return 0.0

func silent() -> bool:
	return field("silence") > 0.0

## Whether the attack button goes to the hero's own blow. The weapon and the ground pound take it first.
func may_hit(p: Node3D) -> bool:
	return not silent() and weapon.is_empty() and not (on(moves, "pound") and not p.is_on_floor())

func speed() -> float:
	var v := 1.0
	if field("slow") > 0.0:
		v /= 1.0 + field("slow")
	if field("fast") > 0.0:
		v *= 1.0 + 0.7 * field("fast")
	return v

func jump() -> float:
	return (1.0 + 1.5 * field("high")) * (1.0 + charge * 1.6)

# ---- the hero, before moving. True when this has moved the hero itself
func before(p: CharacterBody3D, dt: float, playing: bool) -> bool:
	if cannon != null:
		if not is_instance_valid(cannon):
			cannon = null
			return false
		p.velocity = Vector3.ZERO
		p.global_position = cannon.global_position + Vector3.UP * 0.35
		p.get_node("Model").visible = false
		p.buffer = 0.0
		cannon_wait -= dt
		if cannon_wait <= 0.0 or Input.is_action_just_pressed("jump"):
			var y: float = cannon.global_rotation.y
			var u := deg_to_rad(cannon.up)
			p.velocity = Vector3(sin(y) * cos(u), sin(u), cos(y) * cos(u)) * cannon.power
			fly = p.velocity
			flying = 0.6
			cannon.rest = 0.8
			cannon = null
			p.safe = maxf(p.safe, 0.3)
			p.facing = y
			p.global_position += p.velocity * 0.04
			p.get_node("Model").visible = true
			Game.play_sound("boom")
			Game.shake = maxf(Game.shake, 0.5)
			Game.main.puff(p.global_position, Color(0.9, 0.9, 0.9))
		return true
	if zip != Vector3.INF:
		var to := zip - p.global_position
		zip_time += dt
		if to.length() < 0.7 or zip_time > 1.4:
			if to.length() < 1.2:
				p.global_position = zip
			zip = Vector3.INF
			p.velocity = Vector3.UP * 2.0
			return false
		p.global_position += to.normalized() * minf(26.0 * dt, to.length())
		p.velocity = Vector3.ZERO
		return true
	if not playing:
		return false
	if p.is_on_floor():
		hang = num(moves, "hover")
		air = 0
		if num(moves, "jet") > 0.0:
			fuel = minf(num(moves, "jet"), fuel + dt * 2.0)
	if field("nojump") > 0.0:
		p.buffer = 0.0
	var stick := Input.get_vector("left", "right", "back", "go")
	if on(moves, "charge"):
		if p.is_on_floor() and Input.is_action_pressed("run") and stick.length() < 0.2:
			charge = minf(1.0, charge + dt / 0.9)
			if randf() < dt * 20.0 * charge:
				Game.main.puff(p.global_position, Color(1.0, 0.9, 0.5), 2)
		elif not Input.is_action_just_pressed("jump") and p.buffer <= 0.0:
			charge = 0.0
	if on(moves, "recall"):
		trail_wait += dt
		if trail_wait >= 0.1:
			trail_wait = 0.0
			trail.append(p.global_position)
			if trail.size() > 20:
				trail.pop_front()
		if Input.is_action_just_pressed("seed") and trail.size():
			Game.main.puff(p.global_position + Vector3.UP, Color(0.69, 0.48, 1.0), 22)
			p.global_position = trail[0] + Vector3.UP * 0.05
			p.velocity = Vector3.ZERO
			trail.clear()
			Game.play_sound("power")
	blink_rest = maxf(0.0, blink_rest - dt)
	if num(moves, "blink") > 0.0 and blink_rest <= 0.0 and stick.length() > 0.2 and Input.is_action_just_pressed("run"):
		blink_rest = 0.7
		var d := Vector3(sin(p.facing), 0, cos(p.facing))
		var a := p.global_position + Vector3.UP * 0.9
		var far := num(moves, "blink")
		var h := ray(a, a + d * (far + 0.4))
		if h:
			far = maxf(0.0, a.distance_to(h.position) - 0.45)
		Game.main.puff(a, Color(0.48, 0.89, 1.0), 16)
		p.global_position += d * far
		var g := floor_at(p.global_position + Vector3.UP * 1.5, 1.5)
		if g > p.global_position.y:
			p.global_position.y = g
		Game.play_sound("jump")
	if on(moves, "grapple") and Input.is_action_just_pressed("use"):
		var q := ledge(p)
		if q != Vector3.INF:
			zip = q
			zip_time = 0.0
			Game.play_sound("jump")
	if on(moves, "pound") and not p.is_on_floor() and not pound and Input.is_action_just_pressed("hit"):
		pound = true
		pound_wait = 0.12
		p.velocity = Vector3.UP * 4.0
		Game.play_sound("jump")
	return false

func ray(a: Vector3, b: Vector3) -> Dictionary:
	return Game.main.get_world_3d().direct_space_state.intersect_ray(PhysicsRayQueryParameters3D.create(a, b, 1))

func floor_at(from: Vector3, deep := 60.0) -> float:
	var h := ray(from, from + Vector3.DOWN * deep)
	return h.position.y if h else -1e9

## The nearest ledge ahead with room to stand.
func ledge(p: CharacterBody3D) -> Vector3:
	var best := Vector3.INF
	var near := 1e9
	var f := Vector3(sin(p.facing), 0, cos(p.facing))
	var side := Vector3(f.z, 0, -f.x)
	for k in 24:
		for s in [0.0, -1.0, 1.0, -2.2, 2.2]:
			var q: Vector3 = p.global_position + f * (0.4 + k * 0.45) + side * s
			var h := ray(q + Vector3.UP * 12.5, q + Vector3.UP * 0.9)
			if not h or h.normal.y < 0.7:
				continue
			var d := p.global_position.distance_to(h.position)
			if d < near and not ray(h.position + Vector3.UP * 0.1, h.position + Vector3.UP * 1.9):
				near = d
				best = h.position + Vector3.UP * 0.05
	return best

# ---- the hero in the air, just before jumps are handled
func in_air(p: CharacterBody3D, dt: float, playing: bool) -> void:
	if flying > 0.0:
		flying -= dt
		p.velocity.x = fly.x
		p.velocity.z = fly.z
	if pound:
		pound_wait -= dt
		if pound_wait <= 0.0:
			p.velocity = Vector3.DOWN * 30.0
		return
	if not playing or p.is_on_floor():
		return
	if Input.is_action_pressed("jump") and field("nojump") <= 0.0:
		if num(moves, "jet") > 0.0 and fuel > 0.0 and p.velocity.y < 5.0:
			fuel -= dt
			p.velocity.y = lerpf(p.velocity.y, 6.5, 1.0 - exp(-6.0 * dt))
			p.velocity.y += GRAVITY * dt
			if randf() < dt * 24.0:
				Game.main.puff(p.global_position, Color(1.0, 0.6, 0.2), 3)
		elif num(moves, "hover") > 0.0 and hang > 0.0 and p.velocity.y < 0.0:
			hang -= dt
			p.velocity.y = lerpf(p.velocity.y, 0.0, 1.0 - exp(-30.0 * dt))
	if on(moves, "climb") and p.is_on_wall() and Input.get_vector("left", "right", "back", "go").length() > 0.3:
		p.velocity.y = maxf(p.velocity.y, 3.2)
	if on(moves, "waterwalk") and Game.main.water_level > -900.0:
		var w: float = Game.main.water_level
		if p.global_position.y <= w + 0.06 and p.global_position.y > w - 0.8 and p.velocity.y <= 0.0:
			p.global_position.y = w + 0.02
			p.velocity.y = 0.0
			p.coyote = 0.12
			p.jumps = 0
			air = 0

## One more jump when the ordinary ones are used up. True when it jumped.
func more_jump(p: CharacterBody3D) -> bool:
	if pound or field("nojump") > 0.0:
		return false
	var v: float = sqrt(2.0 * GRAVITY * maxf(1.0, p.jump_height))
	if air < int(num(moves, "airjumps")):
		air += 1
		p.velocity.y = v * 0.92
	elif on(moves, "flap"):
		p.velocity.y = v * 0.5
	elif clouds > 0:
		clouds -= 1
		var m := MeshInstance3D.new()
		var b := StaticBody3D.new()
		var c := CollisionShape3D.new()
		var s := CylinderShape3D.new()
		s.radius = 1.1
		s.height = 0.3
		c.shape = s
		b.add_child(c)
		var q := SphereMesh.new()
		q.radius = 1.15
		q.height = 0.7
		m.mesh = q
		b.add_child(m)
		Game.main.add_child(b)
		b.global_position = p.global_position + Vector3.DOWN * 0.22
		p.velocity.y = 0.0
		steps.append([b, 5.0])
	else:
		return false
	Game.play_sound("jump")
	return true

# ---- the hero, after moving
func after(p: CharacterBody3D, dt: float, playing: bool, fall_speed: float) -> void:
	var down := p.is_on_floor()
	if down and pound:
		pound = false
		Game.play_sound("boom")
		Game.shake = maxf(Game.shake, 0.6)
		Game.main.puff(p.global_position, Color(0.9, 0.8, 0.6), 20)
		for e in foes_near(p.global_position, 3.2):
			e.hurt(2, (e.global_position - p.global_position).normalized())
		for b in get_tree().get_nodes_in_group("breakable"):
			if b.is_visible_in_tree() and b.global_position.distance_to(p.global_position) < 2.2:
				b.hit(2)
	if down and fall_speed < -9.0 and num(guard, "shock") > 0.0:
		Game.shake = maxf(Game.shake, 0.4)
		Game.main.puff(p.global_position, Color(0.9, 0.9, 0.9), 20)
		for e in foes_near(p.global_position, num(guard, "shock")):
			e.nap = maxf(e.nap, 2.5)
	if not playing:
		return
	if not weapon.is_empty():
		_weapon(p, dt)
	if num(guard, "regen") > 0.0 and p.health < p.max_health:
		heal += dt
		if heal >= num(guard, "regen"):
			heal = 0.0
			p.health += 1
			Game.play_sound("coin")
	shield += dt
	still = still + dt if down and Vector2(p.velocity.x, p.velocity.z).length() < 0.4 else 0.0
	if on(guard, "stealth") and still > 0.4:
		Game.acts.blind = maxf(Game.acts.blind, 0.05)
	if num(guard, "magnet") > 0.0:
		for a in get_tree().get_nodes_in_group("pickup"):
			var o := a.get_parent() as Node3D
			var d := p.global_position + Vector3.UP * 0.3 - o.global_position
			if not a.gone and d.length() < num(guard, "magnet"):
				o.global_position += d * minf(1.0, 11.0 * dt / maxf(0.4, d.length()))
				a.y0 = o.position.y
				if d.length() < 0.9:
					a.take(p)
	clock += dt
	var t := clock
	for k in orbs.size():
		var w := t * 3.4 + k * TAU / orbs.size()
		orbs[k].global_position = p.global_position + Vector3(cos(w) * 1.7, 0.85, sin(w) * 1.7)
		for e in Game.enemies.duplicate():
			if is_instance_valid(e) and not e.dead and orb_rest.get(e, 0.0) < t:
				var f: Vector3 = e.global_position - orbs[k].global_position
				if Vector2(f.x, f.z).length() < e.wide + 0.4 and absf(f.y + e.tall * 0.5) < e.tall:
					orb_rest[e] = t + 0.6
					e.hurt(1, Vector3(cos(w), 0, sin(w)))
	if buddy:
		var b := p.global_position + Vector3(sin(p.facing) * 0.2 - cos(p.facing) * 0.95, 1.85 + sin(t * 3.0) * 0.1, cos(p.facing) * 0.2 + sin(p.facing) * 0.95)
		buddy.global_position = buddy.global_position.lerp(b, minf(1.0, dt * 7.0))
		buddy_wait -= dt
		if buddy_wait <= 0.0:
			var e := nearest(p.global_position, 12.0)
			buddy_wait = 1.0 if e else 0.2
			if e:
				Game.main.shoot(buddy.global_position, (e.global_position + Vector3.UP * e.tall * 0.5 - buddy.global_position).normalized() * 22.0, 1, true)

func foes_near(at: Vector3, r: float) -> Array:
	return Game.enemies.filter(func(e): return is_instance_valid(e) and not e.dead and e.global_position.distance_to(at) < r)

func nearest(at: Vector3, r: float) -> Node3D:
	var best: Node3D
	for e in foes_near(at, r):
		if best == null or e.global_position.distance_to(at) < best.global_position.distance_to(at):
			best = e
	return best

# ---- the weapon
func _weapon(p: CharacterBody3D, dt: float) -> void:
	reload = maxf(0.0, reload - dt)
	if burst > 0:
		burst_wait -= dt
		if burst_wait <= 0.0:
			burst -= 1
			burst_wait = 0.09
			_fire(p)
	if silent() or reload > 0.0 or not Input.is_action_just_pressed("hit") or (on(moves, "pound") and not p.is_on_floor()):
		return
	reload = num(weapon, "every")
	_fire(p)
	if weapon.get("pattern", "single") == "burst":
		burst = 2
		burst_wait = 0.09

func _fire(p: CharacterBody3D) -> void:
	var turns: Array = {"spread": [-0.2, 0.0, 0.2], "five": [-0.44, -0.22, 0.0, 0.22, 0.44], "back": [0.0, PI]}.get(weapon.get("pattern", "single"), [0.0])
	if weapon.get("pattern") == "ring":
		turns = range(8).map(func(i): return i * TAU / 8.0)
	var f := Vector3(sin(p.facing), 0, cos(p.facing))
	var aim: Node3D
	for e in foes_near(p.global_position, 18.0):
		var d: Vector3 = (e.global_position - p.global_position) * Vector3(1, 0, 1)
		if d.length() < 0.1 or d.normalized().dot(f) > 0.75:
			if aim == null or e.global_position.distance_to(p.global_position) < aim.global_position.distance_to(p.global_position):
				aim = e
	for a in turns:
		var y: float = p.facing + a
		var v := Vector3(sin(y), 0, cos(y))
		var from := p.global_position + v * 0.6 + Vector3.UP * 1.0
		if aim and is_zero_approx(a):
			v = (aim.global_position + Vector3.UP * aim.tall * 0.5 - from).normalized()
		v *= num(weapon, "speed")
		if on(weapon, "lob"):
			v = v * 0.62 + Vector3.UP * 7.0
		var s := Area3D.new()
		s.set_script(Shot)
		s.damage = int(num(weapon, "damage"))
		s.velocity = v
		s.mine = true
		s.w = weapon
		s.life = num(weapon, "life") * (1.6 if on(weapon, "boomerang") else 1.0)
		s.left = int(num(weapon, "bounce"))
		Game.main.add_child(s)
		s.global_position = from
	Game.play_sound("laser")

## An explosion that hurts enemies and things, not the hero.
func blast(at: Vector3, r: float, damage: int) -> void:
	Game.play_sound("boom")
	Game.shake = maxf(Game.shake, 0.5)
	Game.main.puff(at, Color(1.0, 0.69, 0.29), 34)
	for e in Game.enemies.duplicate():
		if is_instance_valid(e) and not e.dead and e.global_position.distance_to(at) < r + e.wide + 0.4:
			e.hurt(damage, Vector3.ZERO)
	for b in get_tree().get_nodes_in_group("breakable"):
		if b.is_visible_in_tree() and b.global_position.distance_to(at) < r + 0.6:
			b.hit(damage)

# ---- being hurt
## True when armor or the shield took the blow.
func took(p: Node3D) -> bool:
	if cannon != null:
		return true
	if num(guard, "shieldback") > 0.0 and shield >= num(guard, "shieldback"):
		shield = 0.0
		p.safe = 1.0
		Game.play_sound("power")
		Game.main.puff(p.global_position + Vector3.UP, Color(0.29, 0.72, 1.0), 24)
		return true
	if armor > 0:
		armor -= 1
		p.safe = 1.0
		Game.play_sound("hit")
		Game.say("Armor: %d left" % armor if armor else "The armor is gone", 1.2)
		return true
	return false

func hurt_done(_p: Node3D, from: Vector3) -> void:
	for e in foes_near(from, 3.2):
		if e.tricks and num(e.tricks.t, "steal") > 0.0 and e.global_position.distance_to(from) < 0.6:
			var n := mini(Game.score, int(num(e.tricks.t, "steal")))
			if n > 0:
				Game.score -= n
				Game.say("Stole %d points" % n, 1.4)
	if num(guard, "thorns") > 0.0:
		var e := nearest(from, 3.2)
		if e:
			e.hurt(int(num(guard, "thorns")), Vector3.ZERO)

## Gets the hero up again once.
func second(p: Node3D) -> bool:
	if not on(guard, "second") or second_used:
		return false
	second_used = true
	p.health = maxi(1, roundi(p.max_health / 2.0))
	p.safe = 2.2
	Game.say("Second chance", 1.6)
	Game.play_sound("power")
	return true

# ---- enemies
## False when a ghostly enemy or one with a protector near it cannot be hurt.
func may_hurt(e: Node3D) -> bool:
	if e.tricks and e.tricks.ghost:
		return false
	if e.tricks and num(e.tricks.t, "aura") > 0.0:
		return true
	for o in Game.enemies:
		if is_instance_valid(o) and o != e and not o.dead and o.tricks and num(o.tricks.t, "aura") > 0.0 and o.global_position.distance_to(e.global_position) < num(o.tricks.t, "aura"):
			Game.main.puff(e.global_position + Vector3.UP * e.tall, Color(0.48, 0.89, 1.0), 8)
			return false
	return true

func beaten(_e: Node3D) -> void:
	beaten_count += 1
	var p: Node3D = Game.player
	var n := int(num(guard, "vampire"))
	if n > 0 and beaten_count % n == 0 and p and "max_health" in p and p.health < p.max_health:
		p.health += 1
		Game.play_sound("coin")
		Game.say("+1 health", 1.0)

func fire_at(at: Vector3) -> void:
	var c := CPUParticles3D.new()
	c.set_script(load("res://scripts/emitter.gd"))
	c.kind = "fire"
	c.rate = 0.6
	Game.main.add_child(c)
	c.global_position = at
	fires.append([c, 2.5])

func load_cannon(c: Node3D) -> void:
	cannon = c
	cannon_wait = c.wait
	Game.play_sound("check")

# ---- the whole level
func due(k: String, dt: float) -> bool:
	var s := num(twist, k)
	if s <= 0.0:
		return false
	wait[k] = wait.get(k, 0.0) + dt
	if wait[k] < s:
		return false
	wait[k] = 0.0
	return true

func _physics_process(dt: float) -> void:
	var p: Node3D = Game.player
	var foot := p is CharacterBody3D and "max_health" in p and "coyote" in p
	here = []
	for f in get_tree().get_nodes_in_group("field2d"):
		if f.is_visible_in_tree():
			if p and f.holds(p.global_position + Vector3.UP * 0.7):
				here.append(f)
			if f.kind == "calm":
				for e in Game.enemies:
					if is_instance_valid(e) and not e.dead and f.holds(e.global_position + Vector3.UP * 0.5):
						e.nap = maxf(e.nap, 0.3)
	for q in steps.duplicate():
		q[1] -= dt
		if q[1] <= 0.0:
			Game.main.puff(q[0].global_position, Color.WHITE, 10)
			q[0].queue_free()
			steps.erase(q)
	for q in fires.duplicate():
		q[1] -= dt
		var d: Vector3 = p.global_position - q[0].global_position if p else Vector3.ONE * 99.0
		if foot and Vector2(d.x, d.z).length() < 0.95 and absf(d.y) < 0.8:
			p.hurt(1, q[0].global_position)
		if q[1] <= 0.0:
			q[0].queue_free()
			fires.erase(q)
	for q in rocks.duplicate():
		q[0].position.y -= 17.0 * dt
		if q[0].position.y < q[1] + 0.4:
			rocks.erase(q)
			q[0].queue_free()
			Game.main.explode(Vector3(q[0].position.x, q[1], q[0].position.z), 2.0, 1)
	if Game.state != "play" or p == null or not foot or p.dead:
		return
	poison = poison + dt * field("poison") if field("poison") > 0.0 else 0.0
	if poison >= 1.5:
		poison = 0.0
		p.hurt(1, p.global_position)
	if twist.is_empty():
		return
	var at := p.global_position
	if num(twist, "windx") != 0.0 or num(twist, "windz") != 0.0:
		var way := -1.0 if num(twist, "gust") > 0.0 and int(Game.time / num(twist, "gust")) % 2 == 1 else 1.0
		p.move_and_collide(Vector3(num(twist, "windx"), 0, num(twist, "windz")) * way * dt * 0.12)
	if lava:
		if Game.time > 2.0:
			lava.position.y += num(twist, "rise") * dt
		if at.y < lava.position.y - 0.1:
			p.hurt(1, at)
			p.velocity.y = maxf(p.velocity.y, 13.0)
	if due("quake", dt):
		Game.shake = 1.4
		Game.play_sound("boom")
		if p.is_on_floor():
			p.velocity.y = 7.0
			p.floor_snap_length = 0.0
		for e in Game.enemies:
			if is_instance_valid(e) and not e.dead and e.is_on_floor():
				e.velocity.y = 6.0
	if due("meteor", dt):
		var x := at + Vector3(randf_range(-4.5, 4.5) + p.velocity.x * 0.6, 0, randf_range(-4.5, 4.5) + p.velocity.z * 0.6)
		var m := ball(Color(1.0, 0.48, 0.16), 0.55)
		m.position = x + Vector3.UP * 22.0
		rocks.append([m, maxf(at.y - 6.0, floor_at(x + Vector3.UP * 8.0))])
	if due("arrivals", dt) and Game.enemies.filter(func(e): return is_instance_valid(e) and not e.dead).size() < 10:
		var a := randf() * TAU
		var x := at + Vector3(cos(a), 0, sin(a)) * 9.0
		var y := floor_at(x + Vector3.UP * 6.0)
		if y > -900.0:
			var e: Node3D
			if sample:
				e = sample.duplicate()
				Game.main.get_node("Objects").add_child(e)
				e.global_position = Vector3(x.x, y + 0.1, x.z)
				e.home = e.global_position
			else:
				e = Game.main.spawn("goblin", Vector3(x.x, y + 0.1, x.z))
			e.sight = 60.0
			Game.main.puff(x, Color(0.7, 0.5, 1.0), 16)
			Game.play_sound("power")
	if due("gifts", dt):
		Game.power(["speed", "shield", "magnet", "jump", "giant", "float"].pick_random(), 9.0)
		Game.say("A gift", 1.2)
		Game.main.puff(at + Vector3.UP * 1.5, Color(1.0, 0.85, 0.3), 26)
	if num(twist, "hot") > 0.0:
		wait["hot"] = wait.get("hot", 0.0) + dt if p.is_on_floor() else 0.0
		if wait["hot"] >= num(twist, "hot"):
			wait["hot"] = 0.0
			p.hurt(1, at)
			Game.say("The floor is hot: keep jumping", 1.6)
	var n := 0
	for k in Game.items:
		n += int(Game.items[k])
	if n != got:
		got = n
		wait["hunger"] = 0.0
	if due("hunger", dt):
		p.hurt(1, at)
		Game.say("Hungry! Collect something", 1.6)
	if num(twist, "pulse") > 0.0:
		p.pull *= 0.4 if int(Game.time / num(twist, "pulse")) % 2 == 1 else 1.0
	if num(twist, "survive") > 0.0 and Game.time >= num(twist, "survive"):
		Game.end(true, "You held on")
	elif num(twist, "kills") > 0.0 and Game.kills >= int(num(twist, "kills")):
		Game.end(true, "Every one of them beaten")
	elif num(twist, "score") > 0.0 and Game.score >= int(num(twist, "score")):
		Game.end(true, "%d points" % int(num(twist, "score")))
