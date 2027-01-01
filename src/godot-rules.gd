extends "res://scripts/rules_base.gd"
## Everything that happens in a 2D level, one step at a time.
## Made by tools/js2gd.js from the engine of 4K Game Dev Studio: the same rules as the web version, line for line.
## Produced by Jack Orville Rose Jr.
##
## Short names: x y middle, hw hh half width and height, hoy how far the box sits below the middle, vx vy speed, px py where it was,
## p options set in the studio, s how it looks right now, o the piece as it was placed, RU the rules of the level.

var kit = {}
var kitSel = ""
var kitShow = ""
var kitShowT = 0.0
var moreHearts = 0.0
var count = {}
var quest = {}
var pops = []
var hint = ""
var hintT = 0.0
var doubleT = 0.0
var score = 0.0
var player = null
var lives = project.get("lives")
var kitSaid = ""
var keys = 0.0
var keyBag = {}
var mateMode = ""
var mates = []
var swapT = 0.0
var ending = 0.0
var camEase = 0.0
var parts = []
var backX = 0.0
var tLevel = 0.0
var levelTime = 0.0
var totalTime = 0.0
var RU = {}
var side = true
var gmul = 1.0
var scene = {}
var blinkL = []
var movers = []
var chanOn = {}
var crates = []
var solids = []
var ents = []
var hills = []
var zones = {"water": [], "fan": [], "floor": [], "ladder": [], "tele": [], "field": [], "camera": []}
var input = thing({"x": 0.0, "y": 0.0, "jumpHeld": false})
var scrollX = 0.0
var vw = VW
var endKind = ""
var lampT = 0.0
var state = "boot"
var shots = []
var bombs = []
var freeze = 0.0
var shake = 0.0
var chainQ = []
var spawnQ = []
var coinsTotal = 0.0
var purse = 0.0
var hits = 0.0
var respawn = thing({"x": 0.0, "y": 0.0})
var iris = 0.0
var zoom = 1.0
var lead = 0.0
var vh = VH
var camY = 0.0
var camArea = null
var camShot = null
var camHold = 0.0
var camGlide = 0.0
var camGlide0 = 1.0
var camX = 0.0
var timeLeft = 0.0
var kills = 0.0
const EVER = ["speedT", "magnetT", "starT", "featherT", "blasterT", "jetT"]
var zoomT = 1.0
var uz = 1.0
const BADBUFF = ["dizzy", "heavy", "chill"]
var heroJump = 0.0
var levelLives = 3.0
const WEAP = ["spread", "rapid", "pierce", "homing", "bounce"]
var ammo = 0.0
var ebul = []
var jumpsLeft = -1.0
var plats = []
var hiddenL = []
const WAIT = 0.35
var AU = project.get("audio")
var stepT = 0.0
var input2 = thing({"x": 0.0, "y": 0.0, "jumpHeld": false, "dashHeld": false})
var slowT = 0.0
var frozenT = 0.0
const FLYERS = "fly|swoop|chase|dive|circle|sine|rise|rain|updown|blink|shy|bounce|bomber|stalk|slam|pop|ambush|crawl"
var switches = []
var coinChan = {}
var gates = []
var coinsGot = 0.0
var coinPop = 0.0
var hungerT = 0.0
var combo = 0.0
var comboT = 0.0
var lastPower = ""
const PNAME = {"chill": "Chilled", "shield": "Shield", "speed": "Speed", "magnet": "Magnet", "star": "Power star", "feather": "High jump", "blaster": "Blaster", "jet": "Jet pack: hold jump", "freeze": "Freeze", "double": "Double points", "heal": "Full hearts", "ghost": "Ghost: enemies pass through", "spread": "Spread shot", "rapid": "Rapid fire", "pierce": "Piercing shots", "homing": "Seeking shots", "bounce": "Bouncing shots", "bomb": "Bombs", "wings": "Wings: jump in the air", "slow": "Slow motion", "invis": "Unseen", "nuke": "Clear the screen", "coins": "Coin shower", "jump": "One more air jump", "save": "Saved here", "dizzy": "Dizzy!", "heavy": "Heavy!", "bubble": "Bubble", "wallClimb": "Climbing gloves", "tiny": "Tiny", "giant": "Giant", "forward": "Ahead to the next checkpoint", "midas": "Enemies turn to coins"}
var slow = 0.0
var secretOut = false
var jumpTo = -1.0
var sceneIx = 0.0
var score0 = 0.0
var foes0 = 0.0
var brk0 = 0.0
var floorT = 0.0
var arriveT = 0.0
var arrived = []
var giftT = 0.0
var floodE = null
var quakeT = 0.0
var meteorT = 0.0
var drainT = 0.0
var riseY = 1000000000.0
var spawners = []
var banner = 0.0
var is3 = false
var noPlayer = false
var twoOn = false
var ruleLives = null
var count0 = {}
var talkNow = null
var acc = 0.0
var muHold = {}
var muKeep = ""
var bossSeen = false
var muWhy = "level"


func countReset():
	kitReset()
	count = {}
	for c in project.get("counters"):
		count[c.id] = c.start
	quest = {}


func kitReset():
	kit = {}
	kitSel = ""
	kitShow = ""
	kitShowT = 0.0
	moreHearts = 0.0


func addCount(id, n, x, y):
	var c = counterOf(id)
	if not c:
		return
	count[id] = N(count.get(id)) + n
	if x != null and c.show:
		pop(x, y - 90.0, S("" if n < 0.0 else "+") + S(n) + " " + S(c.name), "#bfe8ff")
	if N(c.goal) > 0.0 and count.get(id) == c.goal:
		say(S(c.name) + ": " + S(c.goal) + " of " + S(c.goal), 3.0)
		sfx("power")
	questCheck()
	storyEvent("count", id, count.get(id))


func pop(x, y, text, col):
	pops.append(thing({"x": x, "y": y, "text": text, "col": col if col else "#ffffff", "life": 1.0}))
	if pops.size() > 30.0:
		pops.pop_front()


func say(text, secs = null):
	hint = text
	hintT = num(secs, 2.4)


func questCheck():
	for q in project.get("quests"):
		var st = quest.get(q.id)
		if (not (q.auto or st == 1.0) or st == 2.0) or not q.count or not enough(q.count, "least", q.n):
			continue
		quest[q.id] = 2.0
		sfx("win")
		storyNote("Quest done", q.name)
		if q.score:
			addScore(q.score, player.x, player.y - 160.0)
		if q.gives != "none":
			give(q.gives, player)
		storyEvent("quest", q.id, 1.0)


func enough(id, op, n):
	var v = N(count.get(id))
	return v < N(n) if op == "below" else v >= N(n)


func addScore(n, x = null, y = null):
	n = rnd(n * (2.0 if doubleT > 0.0 else 1.0))
	if not n:
		return
	score += n
	if x != null:
		pop(x, y, "+" + S(n), "#e85fd0" if doubleT > 0.0 else "#ffe08a")


func give(kind, e):
	var p = player
	if kitGive(kind, e):
		return
	if kind == "heart":
		lives = minf(topHearts() if p.p.get("kit") else 9.0, N(lives) + 1.0)
		sfx("life")
	elif kind == "key":
		keys += 1.0
		keyBag[""] = N(keyBag.get("")) + 1.0
		sfx("key")
	elif kind == "coins":
		addScore(50.0)
	elif kind == "shield":
		p.shield = true
	elif kind == "star":
		p.starT = 8.0
	pop(e.x, e.y - e.hh - 40.0, {"heart": "+1 heart", "key": "A key", "coins": "+50", "shield": "Shield", "star": "Power star"}.get(kind) if {"heart": "+1 heart", "key": "A key", "coins": "+50", "shield": "Shield", "star": "Power star"}.get(kind) else "", "#ffd23f")


## True when it was a tool or something for the bag
func kitGive(k, e):
	if k == "arrows":
		kit["arrows"] = minf(99.0, N(kit.get("arrows")) + 5.0)
		pop(e.x, e.y - e.hh - 40.0, "+5 arrows", "#ffe08a")
		sfx("coin")
		return true
	if k == "shells":
		kit["shells"] = minf(99.0, N(kit.get("shells")) + 3.0)
		pop(e.x, e.y - e.hh - 40.0, "+3 bombs", "#ffb13b")
		sfx("coin")
		return true
	if k == "vessel":
		moreHearts += 1.0
		lives = topHearts()
		kitShow = "vessel"
		kitShowT = 1.7
		player.vy = 0.0
		player.vx = player.vy
		kitSaid = k
		sfx("life")
		return true
	if not TOOLS.get(k):
		return false
	kit[k] = 1.0
	kitFill(k)
	if TOOLS.get(k).use:
		kitSel = k
	kitShow = k
	kitShowT = 1.7
	player.vy = 0.0
	player.vx = player.vy
	kitSaid = k
	sfx("power")
	return true


func topHearts():
	return minf(12.0, maxf(1.0, startMax()) + moreHearts)


func kitFill(k):
	if k == "bow":
		kit["arrows"] = maxf(N(kit.get("arrows")), 15.0)
	if k == "bombs":
		kit["shells"] = maxf(N(kit.get("shells")), 6.0)


func startQuest(id):
	var q = find_in(project.get("quests"), func(k): return k.id == id)
	if not q or quest.get(id):
		return
	quest[id] = 1.0
	storyNote("New quest", q.name)
	sfx("power")
	questCheck()


## The next hero takes over, and the camera glides there
func swapHero():
	if mateMode != "swap" or not mates.size() or swapT > 0.0 or ending or player.gone or player.inCannon or player.zip:
		return
	var n = mates.pop_front()
	player.vx = 0.0
	player.dashT = 0.0
	mates.append(player)
	player = n
	swapT = 0.25
	camEase = 0.8
	sfx("swap")
	burst(player.x, player.y - player.hh, project.get("accent"), 10.0, 420.0)
	pop(player.x, player.y - 150.0, player.o.get("name") if player.o.get("name") else "Your turn", "#ffffff")
	backX = 0.0


func burst(x, y, col, n, speed = null, grav = null):
	if not settings.effects and n > 4.0:
		n = ceilf(n / 3.0)
	for i in range(int(n)):
		var a = dice() * TAU
		var v = num(speed, 700.0) * (0.3 + dice() * 0.7)
		parts.append(thing({"x": x, "y": y, "vx": cos(a) * v, "vy": sin(a) * v - 200.0, "life": 0.5 + dice() * 0.3, "max": 0.8, "col": col, "size": 10.0 + dice() * 14.0, "g": 2400.0 if grav == null else grav}))
	if parts.size() > 500.0:
		cut(parts, 0.0, parts.size() - 500.0)


func tally(e):
	if (not e.p.get("count") or e.p.get("count") == "none") or (e.tallied and not e.p.get("countAgain")):
		return
	e.tallied = true
	addCount(e.p.get("count"), rnd(num(e.p.get("countBy"), 1.0)), e.x, e.y)


func step(dt):
	tLevel += dt
	if not ending:
		levelTime += dt
		totalTime += dt
	readInput()
	if N(RU.get("pulse")) > 0.0 and side:
		gmul = num(scene.get("gravityMul"), 1.0) * (0.45 if fmod(floorf(tLevel / N(RU.get("pulse"))), 2.0) else 1.0)
	for b in blinkL:
		var on = N(b.p.get("on"))
		var T2 = on + N(b.p.get("off"))
		var ph = fmod(tLevel + N(b.p.get("shift")), T2)
		b.gone = 0.0 if ph < on else 1000000000.0
		b.s["shake"] = 1.0 if ph < on and ph > (on - 0.4) else 0.0
	updateMovers(dt)
	stepCrates(dt)
	if N(scene.get("scroll")) > 0.0 and side and not ending:
		scrollX = clampf(scrollX + N(scene.get("scroll")) * dt, 0.0, maxf(0.0, N(scene.get("w")) - vw))
	if not ending or endKind == "over":
		stepPlayer(dt)
		if mates.size():
			stepMates(dt)
	else:
		player.px = player.x
		player.py = player.y
		for q in mates:
			q.px = q.x
			q.py = q.y
	if slowT > 0.0:
		slowT -= dt
	for e in live():
		if not e.alive:
			if N(e.backT) > 0.0 and less(e, "backT", dt) <= 0.0:
				if e.role != "enemy" and ovl(player, e):
					e.backT = 0.2
					continue
				e.alive = true
				e.dying = 0.0
				e.dropping = false
				e.fallT = 0.0
				e.vyF = 0.0
				e.mdy = 0.0
				e.hp = rnd(clampf(num(e.p.get("hp"), 1.0), 1.0, 50.0))
				e.px = e.bx
				e.x = e.px
				e.py = e.by
				e.y = e.py
				e.vy = 0.0
				e.s["sy"] = 1.0
				burst(e.x, e.y, e.o.get("color"), 8.0, 300.0)
			continue
		if e.ttl > 0.0 and less(e, "ttl", dt) <= 0.0:
			e.alive = false
			if e.role == "coin":
				coinsTotal -= 1.0
				burst(e.x, e.y, "#ffffff", 5.0, 260.0)
			continue
		if e.fallT > 0.0:
			e.fallT -= dt
			e.s["shake"] = 1.0
			if e.fallT <= 0.0:
				e.dropping = true
				e.vyF = 0.0
				e.s["shake"] = 0.0
		if e.dropping:
			e.vyF = minf(2600.0, e.vyF + 4200.0 * dt)
			e.px = e.x
			e.py = e.y
			e.y += e.vyF * dt
			e.mdy = e.vyF * dt
			if e.y > (N(scene.get("h")) + 400.0):
				e.alive = false
				e.backT = clampf(num(e.p.get("back"), 4.0), 0.5, 120.0)
		elif e.p.get("sinks") and e != player:
			var ny = clampf(e.y + (160.0 if player.ground == e else -120.0) * dt, e.by, e.by + num(e.p.get("sinkBy"), 480.0))
			e.px = e.x
			e.py = e.y
			e.mdy = ny - e.y
			e.y = ny
		if e.dropIn:
			e.vy = minf(1100.0, e.vy + 1500.0 * dt)
			e.px = e.x
			e.py = e.y
			e.y += e.vy * dt
			if standing(e.x, e.y + e.hh + 10.0):
				e.dropIn = false
				e.py = e.y
		if N(e.p.get("swell")) > 1.0 and e.role == "hazard":
			if not e.sw0:
				e.sw0 = [e.w, e.h, e.hw, e.hh, e.hoy]
			var k = 1.0 + (clampf(N(e.p.get("swell")), 1.0, 5.0) - 1.0) * (0.5 - 0.5 * cos((tLevel * TAU) / 3.0))
			var q = e.sw0
			e.w = N(at(q, 0.0)) * k
			e.o["w"] = e.w
			e.h = N(at(q, 1.0)) * k
			e.o["h"] = e.h
			e.hw = N(at(q, 2.0)) * k
			e.hh = N(at(q, 3.0)) * k
			e.hoy = N(at(q, 4.0)) * k
		if e.role == "enemy":
			if mates.size() and mateMode == "two":
				var was = player
				player = nearestHero(e)
				stepEnemy(e, dt * foeTime())
				player = was
			else:
				stepEnemy(e, dt * foeTime())
		elif e.role == "spawner":
			stepSpawner(e, dt)
		if N(e.s.get("squash")) > 0.0:
			e.s["squash"] = maxf(0.0, N(e.s.get("squash")) - dt * 5.0)
		if e.cd > 0.0:
			e.cd -= dt
		if e.hop > 0.0:
			e.hop -= dt
			e.y -= 500.0 * dt * (e.hop / 0.4)
			e.px = e.x
			e.py = e.y
		if e.kid and e.vy < 0.0 and e.role == "enemy" and (e.p.get("move") == "still" or e.p.get("move") == "fly"):
			e.y += e.vy * dt
			e.vy += 3000.0 * dt
			e.by = e.y
	if not ending:
		touches(dt, false)
		if mates.size() and mateMode == "two":
			var was = player
			for q in mates:
				if ending:
					break
				player = q
				touches(dt, true)
			player = was
	if not ending and not player.gone:
		rulesStep(dt)
	sayStep(dt)
	stepShots(dt)
	if spawnQ.size():
		for e in spawnQ:
			ents.append(e)
		spawnQ = []
		index()
	for i in range(int(parts.size() - 1.0), 0 - 1, -1):
		var q = at(parts, i)
		q.life -= dt
		if q.life <= 0.0:
			parts.remove_at(int(i))
			continue
		q.vy += N(q.g) * dt
		q.x += q.vx * dt
		q.y += q.vy * dt
	for i in range(int(pops.size() - 1.0), 0 - 1, -1):
		var q = at(pops, i)
		q.life -= dt
		q.y -= 160.0 * dt
		if q.life <= 0.0:
			pops.remove_at(int(i))
	if hintT > 0.0:
		hintT -= dt
	if banner > 0.0:
		banner -= dt
	if shake > 0.0:
		shake -= dt
	if iris > 0.0:
		iris -= dt * 1.6
	if frozenT > 0.0:
		frozenT -= dt
	if doubleT > 0.0:
		doubleT -= dt
	if coinPop > 0.0:
		coinPop -= dt
	if N(player.s.get("ring")) > 0.0:
		player.s["ring"] = N(player.s.get("ring")) - dt
	if N(scene.get("timeLimit")) > 0.0 and not ending and not player.gone:
		timeLeft = N(timeLeft) - dt
		if timeLeft != null and N(timeLeft) <= 0.0:
			say("Out of time")
			hurt(true, player.x)
			timeLeft = scene.get("timeLimit")
	if ending:
		ending -= dt
		if ending <= 0.0:
			ending = 0.0
			finish()
	soundStep(dt)


func updateMovers(dt):
	for e in movers:
		if not e.alive or e.falling:
			continue
		var m = e.m
		var T = maxf(0.2, num(m.get("period"), 3.0))
		var wired = e.p.get("wire") != "none" if e.p.get("wire") else e.p.get("wire")
		if wired:
			e.mclock = e.mclock + (dt if active(e) else 0.0)
		var ph = (e.mclock if wired else tLevel) / T * TAU
		var nx = e.bx
		var ny = e.by
		if m.get("type") == "slide":
			var k = null
			if m.get("ride"):
				e.mt = clampf(e.mt + (dt if player.ground == e else -dt), 0.0, T / 2.0)
				var u = e.mt / (T / 2.0)
				k = u * u * (3.0 - 2.0 * u)
			else:
				k = 0.5 - 0.5 * cos(ph)
			nx += N(m.get("dx")) * N(k)
			ny += N(m.get("dy")) * N(k)
		elif m.get("type") == "circle":
			var r = num(m.get("dx"), 240.0)
			nx += cos(ph) * r
			ny += sin(ph) * num(m.get("dy"), r)
		elif m.get("type") == "bob":
			ny += sin(ph) * num(m.get("dy"), 24.0)
		elif m.get("type") == "pass":
			var rest2 = maxf(0.0, N(m.get("wait")))
			var at = fmod(tLevel + N(m.get("start")) * (T + rest2), T + rest2) / T
			nx += N(m.get("dx")) * minf(at, 1.0)
			ny += N(m.get("dy")) * minf(at, 1.0)
			e.hid2 = at >= 1.0
			if absf(nx - e.x) > (absf(N(m.get("dx"))) * 0.5 + 200.0):
				e.x = nx
				e.y = ny
		elif m.get("type") == "spin":
			e.s["spin"] = fmod(tLevel * num(m.get("spin"), 90.0), 360.0)
		elif m.get("type") == "swing":
			var L = maxf(60.0, absf(num(m.get("dy"), 360.0)))
			var a = sin(ph) * asin(clampf(absf(num(m.get("dx"), 240.0)) / L, 0.0, 1.0))
			nx += sin(a) * L
			ny += cos(a) * L - L
			e.s["pivot"] = [e.bx, e.by - L]
		e.px = e.x
		e.py = e.y
		e.mdx = nx - e.x
		e.mdy = ny - e.y
		e.x = nx
		e.y = ny


func active(e):
	return (not e.p.get("wire") or e.p.get("wire") == "none") or T(chanOn.get(e.p.get("wire"))) != T(e.p.get("wireInv"))


func stepCrates(dt):
	for cr in crates:
		if not cr.alive:
			continue
		var ox = cr.x
		var oy = cr.y
		if side:
			var g = cr.ground
			if g and g.alive:
				if g.mdx or g.mdy:
					cr.x += g.mdx
					cr.y += g.mdy
				var sf = g.p.get("surface")
				if sf == "beltR" or sf == "beltL":
					moveX(cr, beltDir(g) * 320.0 * dt, false)
			if cr.p.get("float") and zoneAt(zones.get("water"), cr):
				cr.vy += clampf(-420.0 - cr.vy, -9000.0 * dt, 9000.0 * dt)
			elif cr.p.get("float") and zoneAt(zones.get("water"), thing({"x": cr.x, "y": cr.y + 14.0, "hoy": 0.0})):
				cr.vy = 0.0
			else:
				cr.vy = minf(2700.0, cr.vy + 5600.0 * gmul * dt)
			moveY(cr, cr.vy * dt, false, false)
			if cr.y > (N(scene.get("h")) + 600.0):
				if cr.p.get("returns"):
					cr.px = cr.bx
					cr.x = cr.px
					cr.py = cr.by
					cr.y = cr.py
					cr.vy = 0.0
					cr.svx = 0.0
					burst(cr.x, cr.y, "#ffffff", 10.0, 400.0)
					sfx("pop")
				else:
					cr.alive = false
		else:
			for h in ents:
				if h.alive and h.role == "hazard" and h.p.get("fill") and absf(cr.x - h.x) < (h.hw + 30.0) and absf(cr.y - h.y) < (h.hh + 30.0):
					h.alive = false
					cr.alive = false
					burst(h.x, h.y, cr.o.get("color"), 14.0, 500.0)
					sfx("door")
					pop(h.x, h.y - 60.0, "Filled", "#ffffff")
					break
			var fl = zoneAt(zones.get("floor"), cr) if cr.alive else false
			if fl and fl.p.get("surface") == "belt":
				var r = (N(fl.o.get("rot")) * PI) / 180.0 + (PI if fl.o.get("flip") else 0.0)
				moveX(cr, cos(r) * 300.0 * dt, false)
				moveY(cr, sin(r) * 300.0 * dt, true, false)
		if cr.alive and (cr.svx or cr.svy):
			if cr.svx and (moveX(cr, cr.svx * dt, false) or (cr.x - cr.hw) < 0.0 or (cr.x + cr.hw) > N(scene.get("w"))):
				cr.svx = 0.0
			if cr.svy and not side:
				var y0 = cr.y
				moveY(cr, cr.svy * dt, true, false)
				if absf(cr.y - y0) < (absf(cr.svy * dt) * 0.5):
					cr.svy = 0.0
		cr.px = ox
		cr.py = oy
		cr.mdx = cr.x - ox
		cr.mdy = cr.y - oy


func moveX(e, dx, canPush):
	e.hitS = null
	if not dx:
		return 0.0
	var wasIn = e.x
	e.x += dx
	var hit = 0.0
	for s in near(e.x, e.hw):
		if s == e or not blocks(s) or not ovl(e, s) or (s.p.get("foeWall") and e.role != "enemy"):
			continue
		if s.role == "valve":
			var pass_ = dx > 0.0 if s.dir > 0.0 else dx < 0.0
			if pass_ or absf(wasIn - s.x) < (s.hw + e.hw - 2.0):
				continue
		if canPush and s.role == "crate" and pushCrate(s, dx, 0.0, e):
			continue
		e.x = s.x - s.hw - e.hw - 0.01 if dx > 0.0 else s.x + s.hw + e.hw + 0.01
		hit = 1.0 if dx > 0.0 else -1.0
		e.hitS = s
	for s in hills:
		if (not s.alive or (e.x + e.hw) <= (s.x - s.hw)) or (e.x - e.hw) >= (s.x + s.hw) or (e.y + e.hoy - e.hh) >= (s.y + s.hh):
			continue
		var lead2 = clampf(e.x + (e.hw if dx > 0.0 else -e.hw), s.x - s.hw, s.x + s.hw)
		var rise = e.y + e.hoy + e.hh - hillTop(s, lead2)
		if rise <= maxf(46.0, e.hw * 1.7):
			continue
		var out = (wasIn + e.hw) <= (s.x - s.hw + 3.0) if dx > 0.0 else (wasIn - e.hw) >= (s.x + s.hw - 3.0)
		e.x = (s.x - s.hw - e.hw - 0.01 if dx > 0.0 else s.x + s.hw + e.hw + 0.01) if out else wasIn
		hit = 1.0 if dx > 0.0 else -1.0
		e.hitS = s
	return hit


func blocks(s):
	return s.alive and not s.open and not (N(s.gone) > 0.0) and not s.hid2 and not (s.p.get("deep") and tool("fins"))


func tool(k):
	return kitOn() and N(kit.get(k)) > 0.0


func kitOn():
	return player and player.p.get("kit")


func ovl(a, b):
	return (a.x - a.hw) < (b.x + b.hw) and (a.x + a.hw) > (b.x - b.hw) and (a.y + a.hoy - a.hh) < (b.y + b.hoy + b.hh) and (a.y + a.hoy + a.hh) > (b.y + b.hoy - b.hh)


## Movement and collision (upright boxes; rotation is for looks only)
func pushCrate(cr, dx, dy, by):
	if cr.p.get("heavy") and not tool("glove"):
		if hintT <= 0.0:
			say("Too heavy to push. There must be a way.")
		return false
	var ox = cr.x
	var oy = cr.y
	if dx:
		cr.x += by.x + by.hw - (cr.x - cr.hw) + 0.02 if dx > 0.0 else by.x - by.hw - (cr.x + cr.hw) - 0.02
	if dy:
		cr.y += by.y + by.hoy + by.hh - (cr.y - cr.hh) + 0.02 if dy > 0.0 else by.y + by.hoy - by.hh - (cr.y + cr.hh) - 0.02
	var ok = (cr.x - cr.hw) >= 0.0 and (cr.x + cr.hw) <= N(scene.get("w")) and (side or ((cr.y - cr.hh) >= 0.0 and (cr.y + cr.hh) <= N(scene.get("h"))))
	if ok:
		for s in solids:
			if s != cr and blocks(s) and ovl(cr, s):
				ok = false
				break
	if ok:
		for e in ents:
			if e.alive and e.role == "enemy" and ovl(cr, e):
				ok = false
				break
	if not ok:
		cr.x = ox
		cr.y = oy
		return false
	by.pushing = 0.12
	if cr.p.get("slide"):
		cr.svx = signf(dx) * 700.0 if dx else 0.0
		cr.svy = signf(dy) * 700.0 if dy else 0.0
	return true


## The height of sloped ground at x
func hillTop(s, x):
	var n = s.hs.size() - 1.0
	var u = clampf((N(x) - s.x + s.hw) / (2.0 * s.hw), 0.0, 1.0) * n
	var i = minf(floorf(u), n - 1.0)
	return s.y - s.hh + N(at(s.hs, i)) + (N(at(s.hs, i + 1.0)) - N(at(s.hs, i))) * (u - i)


func beltDir(g):
	return (1.0 if g.p.get("surface") == "beltR" else -1.0) * (-1.0 if g.p.get("wire") and g.p.get("wire") != "none" and chanOn.get(g.p.get("wire")) else 1.0)


func zoneAt(list, e):
	for z in list:
		if z.alive and e.x > (z.x - z.hw) and e.x < (z.x + z.hw) and (e.y + e.hoy) > (z.y + z.hoy - z.hh) and (e.y + e.hoy) < (z.y + z.hoy + z.hh):
			return z
	return null


func moveY(e, dy, top, canPush):
	var prevB = e.y + e.hoy + e.hh
	var glide = 44.0 if e.ground and e.ground.role == "hill" and dy >= 0.0 else 0.0
	e.y += dy
	e.grounded = false
	e.ground = null
	e.bonk = null
	for s in near(e.x, e.hw):
		if s == e or not blocks(s) or s.role == "valve" or not ovl(e, s) or (s.p.get("foeWall") and e.role != "enemy"):
			continue
		if canPush and s.role == "crate" and pushCrate(s, 0.0, dy, e):
			continue
		if dy > 0.0:
			e.y = s.y - s.hh - e.hh - e.hoy - 0.01
			if not top:
				e.grounded = true
				e.ground = s
		else:
			e.y = s.y + s.hh + e.hh - e.hoy + 0.01
			e.bonk = s
		e.vy = 0.0
	if not top:
		for s in hills:
			if (not s.alive or (e.x + e.hw * 0.7) <= (s.x - s.hw)) or (e.x - e.hw * 0.7) >= (s.x + s.hw):
				continue
			var t = hillTop(s, clampf(e.x, s.x - s.hw, s.x + s.hw))
			var low = e.y + e.hoy + e.hh
			var under = s.y + s.hh
			if dy < 0.0 and (prevB - e.hh * 2.0) >= (under - 3.0) and (low - e.hh * 2.0) < under:
				e.y = under + e.hh - e.hoy + 0.01
				e.bonk = s
				e.vy = 0.0
				continue
			if low < (t - glide) or prevB > (t + 76.0) or (low - e.hh * 2.0) > under:
				continue
			e.y = t - e.hh - e.hoy - 0.01
			if dy >= 0.0:
				e.vy = 0.0
				e.grounded = true
				e.ground = s
	if dy > 0.0 and not top and e == player and has("waterWalk") and not (input.y > 0.5):
		for s in zones.get("water"):
			var t = s.y - s.hh
			if s.alive and prevB <= (t + 3.0) and (e.y + e.hoy + e.hh) >= t and (e.x + e.hw) > (s.x - s.hw) and (e.x - e.hw) < (s.x + s.hw):
				e.y = t - e.hh - e.hoy - 0.01
				e.vy = 0.0
				e.grounded = true
				e.ground = s
	if dy > 0.0 and not top and not e.climb:
		for s in nearPlats(e.x, e.hw):
			if not s.alive or N(s.gone) > 0.0:
				continue
			if s.role == "ladder" and (e != player or input.y > 0.3):
				continue
			if e == player and s.p.get("dropThru") and input.y > 0.5:
				e.dropS = s
				e.dropT = 0.2
			if e == player and e.dropS == s and e.dropT > 0.0:
				continue
			var t = s.y - s.hh
			if prevB <= (t + 3.0 + absf(s.mdy)) and (e.y + e.hoy + e.hh) >= t and (e.x + e.hw) > (s.x - s.hw) and (e.x - e.hw) < (s.x + s.hw):
				e.y = t - e.hh - e.hoy - 0.01
				e.vy = 0.0
				e.grounded = true
				e.ground = s


func has(k):
	return player and (player.p.get(k) or (player.buff and N(player.buff.get(k)) > 0.0))


func stepPlayer(dt):
	var p = player
	var P = p.p
	if lampT > 0.0:
		lampT -= dt
	if p.wantDash and kitOn() and not P.get("dash"):
		p.wantDash = false
		useTool()
	if kitShowT > 0.0:
		kitShowT -= dt
		p.vy = 0.0
		p.vx = p.vy
		p.inv = maxf(p.inv, 0.2)
		p.px = p.x
		p.py = p.y
		return
	p.s["swim"] = (not side and tool("fins")) and solids.any(func(q): return absf(p.y + p.hoy - q.y) < q.hh if q.alive and q.p.get("deep") and absf(p.x - q.x) < q.hw else (absf(p.x - q.x) < q.hw if q.alive and q.p.get("deep") else (q.p.get("deep") if q.alive else false)))
	p.px = p.x
	p.py = p.y
	if p.gone:
		return
	if camShot:
		if camHold > 0.0:
			camHold -= dt
		else:
			camGlide -= dt
			if camGlide <= 0.0:
				camShot = null
	if camShot and camShot.p.get("wait") != false:
		if p.sincePress < 0.05 and tLevel > 0.4:
			camHold = 0.0
			camGlide = minf(camGlide, 0.3)
		p.sincePress = 9.0
		input.x = 0.0
		input.y = 0.0
	if p.inCannon:
		var cn = p.inCannon
		p.px = cn.x
		p.x = p.px
		p.py = cn.y - p.hoy
		p.y = p.py
		p.vy = 0.0
		p.vx = p.vy
		cn.load -= dt
		if cn.load <= 0.0 or p.sincePress <= 0.12:
			var r = ((N(cn.o.get("rot")) + (180.0 if cn.o.get("flip") else 0.0)) * PI) / 180.0
			var pw = clampf(num(cn.p.get("power"), 2.2), 0.5, 6.0) * 1500.0
			p.vx = sin(r) * pw
			p.vy = (-cos(r)) * pw
			p.kb = 0.35
			p.inCannon = null
			cn.cd = 0.7
			cn.s["squash"] = 1.0
			p.jumping = false
			p.grounded = false
			p.sincePress = 9.0
			p.inv = maxf(p.inv, 0.3)
			sfx("boom")
			burst(cn.x, cn.y, "#ffffff", 14.0, 700.0)
			if settings.shake:
				shake = 0.12
		else:
			p.sincePress += dt
			return
	for k in ["inv", "cool", "kb", "tpCool", "dashCd", "speedT", "magnetT", "starT", "featherT", "blasterT", "jetT", "swimCd", "wjLock", "swordT", "pushing", "poundHit", "dropT", "hangCd", "backT2"]:
		if N(p.get(k)) > 0.0 and not (RU.get("everPower") and EVER.find(k) >= 0.0):
			p.set(k, N(p.get(k)) - dt)
	var fz = zoneAt(zones.get("field"), p) if zones.get("field").size() else null
	var fk = (fz.p.get("kind") if fz.p.get("kind") else "lowgrav") if fz and active(fz) else ""
	p.mute = fk == "silence"
	if fk == "heal":
		fz.healT = fz.healT + dt
		if fz.healT >= 2.0:
			fz.healT = 0.0
			if N(lives) < N(project.get("lives")):
				lives = N(lives) + 1.0
				pop(p.x, p.y - 120.0, "+1 heart", "#ff8da3")
				sfx("life")
	elif fk == "poison":
		p.poisonT = p.poisonT + dt
		if p.poisonT >= 1.5:
			p.poisonT = 0.0
			hurt(false, p.x, p.y + 100.0)
	else:
		p.poisonT = 0.0
	if zones.get("field").size() or zones.get("camera").size() or (scene.get("cam") and scene.get("cam").get("zoomable")) or mateMode == "two":
		zoomT = clampf(num(fz.p.get("zoom"), 1.4), 0.5, 2.0) if fk == "zoom" else camZoom()
		if absf(zoom - zoomT) > 0.002:
			zoom = lerpf(zoom, zoomT, 1.0 - exp((-dt) * 4.0))
			vw = VW / zoom
			vh = VH / zoom
	for k in p.buff.keys():
		if N(p.buff.get(k)) > 0.0 and not (RU.get("everPower") and BADBUFF.find(k) < 0.0):
			p.buff[k] = N(p.buff.get(k)) - dt
	if not p.ghost:
		setSize(0.5 if N(p.buff.get("tiny")) > 0.0 else 1.6 if N(p.buff.get("giant")) > 0.0 else 1.0)
	if heroJump > 0.0:
		heroJump -= dt
	if P.get("recall"):
		p.histT += dt
		if p.histT >= 0.1:
			p.histT = 0.0
			p.hist.append([p.x, p.y])
			if p.hist.size() > 20.0:
				p.hist.pop_front()
	if N(P.get("shieldBack")) > 0.0 and not p.shield:
		p.shieldT = p.shieldT + dt
		if p.shieldT >= N(P.get("shieldBack")):
			p.shieldT = 0.0
			p.shield = true
			sfx("power")
			pop(p.x, p.y - 120.0, "Shield", "#3f9bff")
	else:
		p.shieldT = 0.0
	if p.echoT > 0.0:
		p.echoT -= dt
		if p.echoT <= 0.0:
			volley(p.echoA, maxf(1.0, rnd(num(P.get("power"), 1.0))))
			sfx("shoot")
	if p.grabT > 0.0:
		p.grabT -= dt
		p.vy = 0.0
		p.vx = p.vy
		if p.grabE and p.grabE.alive:
			p.s["shake"] = 1.0
		if p.sincePress < (dt * 0.5):
			p.grabT -= 0.35
		p.sincePress += dt
		if p.grabT <= 0.0:
			p.inv = 1.2
			p.s["shake"] = 0.0
			p.grabE = null
			p.vy = -900.0 if side else 0.0
		return
	if p.zip:
		var dx = p.zip.x - p.x
		var dy = p.zip.y - p.y
		var d = hyp(dx, dy)
		var v = 3000.0 * dt
		p.inv = maxf(p.inv, 0.1)
		p.sincePress += dt
		if dx:
			p.facing = 1.0 if dx > 0.0 else -1.0
		if d <= v:
			p.x = p.zip.x
			p.y = p.zip.y
			p.zip = null
			p.vy = 0.0
			p.vx = p.vy
			p.jumping = false
			p.sinceGround = 0.0
			sfx("stomp")
		else:
			p.x += dx / d * v
			p.y += dy / d * v
		return
	if N(P.get("regen")) > 0.0 and N(lives) < N(levelLives):
		p.regenT += dt
		if p.regenT >= N(P.get("regen")):
			p.regenT = 0.0
			lives = N(lives) + 1.0
			pop(p.x, p.y - 120.0, "+1 heart", "#ff8da3")
	if has("autoFire") and canFire():
		fire()
	if has("buddy"):
		p.buddyT -= dt
		if p.buddyT <= 0.0:
			var bx = p.x - p.facing * 90.0
			var by = p.y - 120.0
			var best = null
			var bd = 1100.0
			for e in ents:
				if e.alive and e.role == "enemy" and not (e.dying > 0.0):
					var d = hyp(e.x - bx, e.y - by)
					if d < bd:
						bd = d
						best = e
			if best:
				p.buddyT = 1.2
				shots.append(thing({"x": bx, "y": by, "vx": (best.x - bx) / bd * 1900.0, "vy": (best.y - by) / bd * 1900.0, "life": 0.8, "dmg": 1.0, "bounce": 0.0, "boom": 0.0, "seen": []}))
				sfx("zap")
	if has("orbit"):
		var a = tLevel * 4.0
		var ox = p.x + cos(a) * 170.0
		var oy = p.y + sin(a) * 170.0
		for e in ents:
			if e.alive and e.role == "enemy" and not (e.dying > 0.0) and absf(e.x - ox) < (e.hw + 34.0) and absf(e.y + e.hoy - oy) < (e.hh + 34.0):
				if hitEnemy(e, 1.0) and e.dying > 0.0:
					addScore(50.0, e.x, e.y)
	if has("deflect") and p.swordT > 0.0:
		for i in range(int(ebul.size() - 1.0), 0 - 1, -1):
			if hyp(at(ebul, i).x - p.x, at(ebul, i).y - p.y) < 240.0:
				burst(at(ebul, i).x, at(ebul, i).y, "#7be3ff", 5.0, 300.0)
				ebul.remove_at(int(i))
	var gr = p.ground if p.ground and p.ground.alive else null
	if side and p.grounded and gr and not gr.p.get("fall") and gr.role != "crumble" and not gr.m:
		p.safeX = p.x
		p.safeY = p.y
	if gr:
		if gr.mdx or gr.mdy:
			p.x += gr.mdx
			p.y += gr.mdy
		var sf = gr.p.get("surface")
		if sf == "beltR" or sf == "beltL":
			moveX(p, beltDir(gr) * 320.0 * dt, true)
	var ix = 0.0 if p.kb > 0.0 else input.x
	var iy = 0.0 if p.kb > 0.0 else input.y
	if P.get("autoRun") and side and p.kb <= 0.0:
		ix = 0.0 if ix < 0.0 else 1.0
	if (RU.get("mirror") or N(p.buff.get("dizzy")) > 0.0) != (fk == "mirror"):
		ix = -ix
	if RU.get("restless") and side and not ix and p.kb <= 0.0:
		ix = p.facing
	var speed = clampf(num(P.get("speed"), 840.0), 60.0, 4000.0) * (1.45 if p.speedT > 0.0 else 1.0) * N(RU.get("speedMul") if N(RU.get("speedMul")) > 0.0 else 1.0) * (1.5 if has("sprint") and input.dashHeld and not P.get("dash") else 1.0) * (0.5 if fk == "slow" else 1.6 if fk == "fast" else 0.4 if fk == "sand" else 1.0) * (0.45 if N(p.buff.get("chill")) > 0.0 else 1.0)
	if has("momentum"):
		p.runT = p.runT + dt if ix and signf(p.vx) == signf(ix) else 0.0
		speed *= 1.0 + minf(0.75, p.runT * 0.35)
	p.stillT = p.stillT + dt if (not ix and not iy) and absf(p.vx) < 20.0 else 0.0
	if side and has("crouch"):
		var full = thing({"x": p.x, "y": p.y, "hw": p.hw - 1.0, "hh": p.hh0, "hoy": p.hoy0})
		var want = (iy > 0.5 and p.grounded) if iy > 0.5 and p.grounded else solids.any(func(q): return blocks(q) and q.role != "valve" and not q.p.get("foeWall") and ovl(full, q)) if p.low else p.low
		if want != p.low:
			p.low = want
			p.hh = p.hh0 * 0.5 if want else p.hh0
			p.hoy = p.hoy0 + p.hh0 * 0.5 if want else p.hoy0
		p.s["sy"] = 0.58 if p.low else 1.0
		if p.low:
			speed *= 0.55
	var wz = zoneAt(zones.get("water"), p)
	var inW0 = T(wz)
	var inWater = inW0 and not has("sink")
	var fl = null if side else zoneAt(zones.get("floor"), p)
	var surf = (gr.p.get("surface") if gr and p.grounded else "") if side else fl.p.get("surface") if fl else ""
	if inWater != p.inWater:
		p.inWater = inWater
		sfx("splash")
		burst(p.x, p.y, "#bfe9ff", 10.0, 520.0)
		if inWater:
			p.vy *= 0.4
	if surf == "sticky" and not has("grip"):
		speed *= 0.5
	if inWater:
		speed *= 1.0 if has("swimFast") else 0.62
	elif inW0:
		speed *= 0.8
	if p.pushing > 0.0:
		speed = minf(speed, 380.0)
	if surf == "boostR" or surf == "boostL":
		p.vx = (1.0 if surf == "boostR" else -1.0) * 1700.0
		p.kb = maxf(p.kb, 0.1)
	if surf == "hot" and not has("fireproof"):
		p.hotT = p.hotT + dt
		if p.hotT > 0.8:
			p.hotT = 0.0
			hurt(false, p.x, p.y + 100.0)
	else:
		p.hotT = 0.0
	if fk == "current":
		var r = (N(fz.o.get("rot")) * PI) / 180.0 + (PI if fz.o.get("flip") else 0.0)
		moveX(p, cos(r) * 420.0 * dt, false)
		if not side:
			moveY(p, sin(r) * 420.0 * dt, true, false)
	if wz and N(wz.p.get("flow")):
		moveX(p, clampf(N(wz.p.get("flow")), -2000.0, 2000.0) * dt, false)
	var slip = 0.07 if (surf == "ice" or RU.get("ice")) and not has("grip") else 1.0
	var jumpOK = jumpsLeft != 0.0 and fk != "nojump"
	var useJump = func():
		if jumpsLeft > 0.0:
			jumpsLeft -= 1.0
	if side and not p.ghost and has("fly"):
		var rate = 10800.0 * 0.6 * dt
		p.vx += clampf(ix * speed - p.vx, -rate, rate)
		p.vy += clampf(iy * speed * 0.8 - p.vy, -rate, rate)
		if ix:
			p.facing = 1.0 if ix > 0.0 else -1.0
		wind(p, dt)
		if moveX(p, p.vx * dt, false):
			p.vx = 0.0
		moveY(p, p.vy * dt, false, false)
		p.sincePress += dt
		p.sinceGround = 0.0
		p.jumping = false
	elif side and not p.ghost:
		var j = jumpV()
		var lad = ladderAt(p)
		if lad and not p.climb and absf(iy) > 0.3 and p.dashT <= 0.0 and not (iy > 0.0 and p.grounded and (p.y + p.hoy + p.hh) >= (lad.y + lad.hh - 4.0)):
			p.climb = true
			p.vx = 0.0
			p.vy = 0.0
			p.jumping = false
			p.pounding = false
		if p.climb and not lad:
			p.climb = false
		if p.wantDash:
			p.wantDash = false
			if P.get("dash") and p.dashCd <= 0.0 and (p.grounded or p.airDash) and not p.climb:
				p.dashT = 0.16
				p.dashCd = 0.5
				if not p.grounded and less(p, "airDashN", 1.0) > 0.0:
					p.airDash = true
					p.dashCd = 0.2
				else:
					p.airDash = false
				p.dashDir = signf(ix) if ix else p.facing
				p.dashV = P.get("dashUp") and iy < -0.5
				p.vy = 0.0
				p.pounding = false
				sfx("dash")
			elif has("blink") and p.dashCd <= 0.0:
				var dir = signf(ix) if ix else p.facing
				var ox = p.x
				var d = 480.0
				while d > 0.0:
					p.x = ox + dir * d
					if p.x > p.hw and p.x < (N(scene.get("w")) - p.hw) and not solids.any(func(q): return blocks(q) and q.role != "valve" and ovl(p, q)):
						break
					d -= 40.0
				if d <= 0.0:
					p.x = ox
				else:
					burst(ox, p.y, "#c8a8ff", 10.0, 500.0)
					burst(p.x, p.y, "#c8a8ff", 10.0, 500.0)
					sfx("tele")
					p.px = p.x
				p.dashCd = 0.6
				p.inv = maxf(p.inv, 0.25)
			elif P.get("recall"):
				recall()
			elif has("grapple") and p.dashCd <= 0.0:
				var g = grappleTo()
				if g:
					p.zip = g
					p.dashCd = 0.3
					p.climb = false
					p.hang = null
					sfx("dash")
				else:
					p.dashCd = 0.3
					sfx("tick")
		if p.climb:
			p.vx = ix * speed * 0.45
			p.vy = iy * 520.0
			if ix:
				p.facing = 1.0 if ix > 0.0 else -1.0
			if p.sincePress <= 0.12:
				p.climb = false
				p.vy = (-j.v0) * 0.8
				p.jumping = true
				p.sincePress = 9.0
				sfx("jump")
			p.sincePress += dt
			p.sinceGround = 0.0
			p.airDash = true
			p.airJumps = 1.0 if P.get("doubleJump") else 0.0
			moveX(p, p.vx * dt, false)
			moveY(p, p.vy * dt, false, false)
			if p.grounded and iy > 0.0:
				p.climb = false
			p.walk += absf(p.vy) * dt * 0.02
		elif p.hang:
			var q = p.hang
			p.vy = 0.0
			p.vx = p.vy
			p.sinceGround += dt
			p.airDash = true
			p.y += N(q.s.get("mdy"))
			p.x += N(q.s.get("mdx"))
			p.facing = q.side
			if p.sincePress <= 0.12:
				p.hang = null
				p.hangCd = 0.3
				p.vy = (-j.v0) * 0.95
				p.jumping = true
				p.sincePress = 9.0
				sfx("jump")
			elif iy > 0.5 or not blocks(q.s) or ix == (-q.side):
				p.hang = null
				p.hangCd = 0.35
			p.sincePress += dt
		elif p.dashT > 0.0:
			p.dashT -= dt
			p.vx = p.dashDir * 2500.0
			p.vy = 0.0
			p.facing = p.dashDir
			p.sinceGround += dt
			p.sincePress += dt
			if p.dashV:
				p.vx = 0.0
				moveY(p, -2300.0 * dt, false, false)
				if p.bonk:
					if p.bonk.role == "breakable":
						breakBlock(p.bonk)
					p.dashT = 0.0
				if p.dashT <= 0.0:
					p.vy = -700.0
			elif moveX(p, p.vx * dt, false):
				if p.hitS and p.hitS.role == "breakable":
					breakBlock(p.hitS)
				else:
					p.dashT = 0.0
					p.vx = 0.0
			p.trail.append([p.x, p.y])
			if p.trail.size() > 6.0:
				p.trail.pop_front()
			if p.dashT <= 0.0:
				p.vx = 0.0 if p.dashV else p.dashDir * speed
		else:
			if p.trail.size():
				p.trail.pop_front()
			var rate = (10800.0 if ix else 13200.0) * (1.0 if p.grounded else 0.65) * slip * dt
			if p.kb <= 0.0 and p.wjLock <= 0.0:
				p.vx += clampf(ix * speed - p.vx, -rate, rate)
			if ix and p.wjLock <= 0.0:
				p.facing = 1.0 if ix > 0.0 else -1.0
			p.sinceGround = 0.0 if p.grounded else p.sinceGround + dt
			if p.grounded:
				p.airJumps = maxf(1.0 if P.get("doubleJump") else 0.0, rnd(N(P.get("airJumps")))) + p.bonusJumps
				p.airDash = true
				p.airDashN = maxf(1.0, rnd(num(P.get("airDashes"), 1.0)))
				p.combo = 0.0
				p.hoverLeft = N(P.get("hover"))
				if not (p.ground and p.ground.cloud):
					p.cloudsLeft = maxf(0.0, rnd(N(P.get("clouds"))))
			if P.get("chargeJump"):
				p.chargeT = (p.chargeT + dt if iy > 0.6 else p.chargeT if p.chargeT >= 0.5 else 0.0) if p.grounded else p.chargeT
			var jv = j.v0 * (1.22 if p.featherT > 0.0 else 1.0) * (0.75 if surf == "sticky" and not has("grip") else 1.0) * (1.45 if P.get("chargeJump") and p.chargeT >= 0.5 else 1.0) * (0.6 if N(p.buff.get("heavy")) > 0.0 else 1.0) * (1.32 if surf == "springy" else 1.0)
			if p.sincePress <= 0.12:
				if fk == "sand" and jumpOK and not p.grounded:
					p.vy = (-jv) * 0.45
					p.sincePress = 9.0
					p.jumping = false
					sfx("swim")
				elif inWater:
					if p.swimCd <= 0.0:
						var atTop = not zoneAt(zones.get("water"), thing({"x": p.x, "y": p.y - p.hh * 1.5, "hoy": p.hoy}))
						p.vy = (-j.v0) * (0.86 if atTop else 0.5)
						p.swimCd = 0.22
						p.sincePress = 9.0
						p.jumping = false
						sfx("swim")
						burst(p.x, p.y + p.hh, "#dff4ff", 3.0, 160.0, -300.0)
				elif p.sinceGround <= 0.09 and not p.jumping and jumpOK:
					useJump.call()
					heroJump = 0.05
					p.chargeT = 0.0
					p.vy = -jv
					p.jumping = true
					p.grounded = false
					p.sincePress = 9.0
					p.sinceGround = 9.0
					sfx("jump")
					burst(p.x, p.y + p.hoy + p.hh, "#ffffff", 3.0, 200.0)
				elif (P.get("wallJump") or has("wallStick")) and p.wallT > 0.0 and not p.grounded and jumpOK:
					useJump.call()
					p.vy = (-j.v0) * 0.92
					p.vx = (-p.wallSide) * speed * 1.05
					p.facing = -p.wallSide
					p.wjLock = 0.16
					p.jumping = true
					p.sincePress = 9.0
					p.wallT = 0.0
					sfx("jump")
					burst(p.x + p.wallSide * p.hw, p.y, "#ffffff", 5.0, 260.0)
				elif (not p.grounded and jumpOK) and (p.airJumps > 0.0 or N(p.buff.get("wings")) > 0.0 or has("flap")):
					useJump.call()
					var weak = p.airJumps <= 0.0 and not (N(p.buff.get("wings")) > 0.0)
					if p.airJumps > 0.0 and not (N(p.buff.get("wings")) > 0.0):
						p.airJumps -= 1.0
					p.vy = (-jv) * (0.55 if weak else 0.9)
					p.jumping = not weak
					p.sincePress = 9.0
					sfx("jump")
					burst(p.x, p.y + p.hh, "#ffffff", 6.0, 260.0)
					p.s["ring"] = 0.3
				elif (not p.grounded and jumpOK) and p.cloudsLeft > 0.0:
					useJump.call()
					p.cloudsLeft -= 1.0
					p.sincePress = 9.0
					p.vy = 0.0
					p.jumping = false
					var k = makeEnt(makeObject("t-cloud", p.x, p.y + p.hoy + p.hh + 30.0, {"w": 260.0, "h": 52.0, "role": "platform"}))
					k.cloud = true
					k.ttl = 1.8
					spawnQ.append(k)
					sfx("pop")
					burst(p.x, p.y + p.hoy + p.hh, "#ffffff", 8.0, 300.0)
			p.sincePress += dt
			if P.get("pound") and not p.grounded and not p.pounding and iy > 0.6 and p.sinceGround > 0.14 and not inWater:
				p.pounding = true
				p.vx = 0.0
				p.vy = 1800.0
			var pull = N(j.g) * (1.6 if p.vy > 0.0 else 2.4 if p.jumping and not input.jumpHeld and not has("pogo") else 1.0)
			var maxFall = 2700.0 * sqrt(gmul)
			if inWater:
				pull = N(j.g) * 0.22
				maxFall = 420.0
				p.vy -= p.vy * 2.2 * dt
			elif (p.jetT > 0.0 or has("jet")) and input.jumpHeld:
				p.vy += clampf(-760.0 - p.vy, -9000.0 * dt, 9000.0 * dt)
				pull = 0.0
				p.jumping = false
				if dice() < 0.5:
					parts.append(thing({"x": p.x - p.facing * 20.0, "y": p.y + p.hh, "vx": 0.0, "vy": 700.0, "life": 0.3, "max": 0.3, "col": "#ffb13b", "size": 16.0, "g": 0.0}))
			elif P.get("glide") and input.jumpHeld and p.vy > 0.0 and not p.grounded:
				maxFall = clampf(N(P.get("glideFall")), 0.3, 20.0) * TILE if N(P.get("glideFall")) > 0.0 else 330.0
			if N(P.get("fallMax")) > 0.0:
				maxFall = minf(maxFall, N(P.get("fallMax")))
			if fk == "lowgrav":
				pull *= 0.35
			elif fk == "heavy":
				pull *= 1.9
			elif fk == "sand":
				maxFall = 140.0
			elif fk == "antigrav":
				pull = (-N(j.g)) * 0.5
				p.jumping = false
				if p.vy < -900.0:
					p.vy = -900.0
			if N(P.get("hover")) > 0.0 and input.jumpHeld and not p.grounded and p.vy >= 0.0 and p.hoverLeft > 0.0 and not inWater:
				p.hoverLeft -= dt
				p.vy = 0.0
				pull = 0.0
			if N(p.buff.get("bubble")) > 0.0:
				p.vy += clampf(-260.0 - p.vy, -6000.0 * dt, 6000.0 * dt)
				pull = 0.0
			if has("fastFall") and iy > 0.5 and not p.grounded and p.vy > 0.0 and not inWater and not p.pounding:
				pull = N(j.g) * 3.2
				maxFall *= 1.4
			if p.pounding:
				pull = N(j.g) * 3.0
				maxFall = 4200.0
			p.vy = minf(maxFall, p.vy + pull * dt)
			wind(p, dt)
			var wasAir = not p.grounded
			var fall = p.vy
			var wasG = p.grounded
			var hit = moveX(p, p.vx * dt, p.grounded)
			if hit and wasG and has("autoStep") and p.hitS:
				var up = p.y + p.hoy + p.hh - (p.hitS.y - p.hitS.hh)
				var y0 = p.y
				var x0 = p.x
				if up > 0.0 and up <= 132.0:
					p.y -= up + 1.0
					p.x += hit * 6.0
					if solids.any(func(q): return blocks(q) and q.role != "valve" and not q.p.get("foeWall") and ovl(p, q)):
						p.x = x0
						p.y = y0
					else:
						hit = 0.0
			if hit:
				if (p.starT > 0.0 or p.sz > 1.0) and p.hitS and p.hitS.role == "breakable":
					breakBlock(p.hitS)
				p.vx = 0.0
				if not p.grounded:
					p.wallSide = hit
					p.wallT = 0.14
			elif p.wallT > 0.0:
				p.wallT -= dt
			p.sliding = (P.get("wallJump") or has("wallStick")) and hit and fall > 0.0 and ix == hit and not inWater and wasAir
			if p.sliding and p.vy > 340.0:
				p.vy = 340.0
			if p.sliding and has("wallStick"):
				p.vy = 0.0
			if hit and wasAir and fall > 0.0 and ix == hit and not inWater and p.hangCd <= 0.0 and has("ledgeGrab") and p.hitS and p.hitS.role != "crate":
				var top = p.hitS.y - p.hitS.hh
				var head = p.y + p.hoy - p.hh
				if head >= (top - 14.0) and head <= (top + 50.0) and not standing(p.x + hit * (p.hw + 20.0), top - 30.0):
					p.hang = thing({"s": p.hitS, "side": hit})
					p.y += top + 8.0 - head
					p.vy = 0.0
					p.vx = 0.0
					p.jumping = false
					p.sliding = false
					sfx("pop")
			if hit and has("wallClimb") and ix == hit and iy < -0.3 and not inWater:
				p.vy = -380.0
				p.jumping = false
			moveY(p, p.vy * dt, false, false)
			if hiddenL.size() and p.vy < 0.0:
				for hb in hiddenL:
					if hb.hid2 and hb.alive and ovl(p, hb) and (p.py + p.hoy - p.hh) >= (hb.y + hb.hh - 40.0):
						hb.hid2 = false
						p.y = hb.y + hb.hh + p.hh - p.hoy + 0.5
						p.vy = 0.0
						sfx("coin")
						burst(hb.x, hb.y, hb.o.get("color"), 10.0, 500.0)
						pop(hb.x, hb.y - hb.hh - 30.0, "Found", "#ffd23f")
			if p.bonk and p.bonk.role == "breakable":
				breakBlock(p.bonk)
			if p.grounded:
				p.jumping = false
				var g2 = p.ground
				if g2.p.get("fall") and not g2.fallT and not g2.dropping:
					g2.fallT = 0.35
				if p.pounding:
					p.pounding = false
					p.poundHit = 0.15
					if settings.shake:
						shake = 0.14
					rumble(90.0, 0.5)
					burst(p.x, p.y + p.hoy + p.hh, "#ffffff", 10.0, 520.0)
					sfx("stomp")
					if g2.role == "breakable":
						breakBlock(g2)
						p.vy = 500.0
					for e in ents:
						if e.alive and e.role == "enemy" and not (e.dying > 0.0) and absf(e.x - p.x) < 330.0 and absf(e.y - p.y) < 200.0:
							hitEnemy(e, 1.0)
				elif (g2.p.get("surface") == "bouncy" or RU.get("bounceAll")) and fall > 420.0:
					p.vy = -minf(fall * 0.95 + 300.0, j.v0 * 1.5)
					p.grounded = false
					p.sinceGround = 9.0
					g2.s["squash"] = 1.0
					sfx("spring")
				elif wasAir and fall > 1500.0:
					burst(p.x, p.y + p.hoy + p.hh, "#ffffff", 5.0, 240.0)
					sfx("land")
				if wasAir and fall > 900.0 and has("landShock"):
					var n = 0.0
					for e in ents:
						if e.alive and e.role == "enemy" and not (e.dying > 0.0) and absf(e.x - p.x) < 460.0 and absf(e.y - p.y) < 220.0:
							e.stunT = 2.0
							n += 1.0
					sfx("stomp")
					p.s["ring"] = 0.3
					if n and settings.shake:
						shake = maxf(shake, 0.12)
				if g2.role == "breakable" and has("dig") and iy > 0.5 and not g2.p.get("tough"):
					p.digT += dt
					g2.s["shake"] = 1.0
					if p.digT >= WAIT:
						p.digT = 0.0
						g2.s["shake"] = 0.0
						breakBlock(g2, true)
				else:
					p.digT = 0.0
				if has("pogo") and not p.pounding:
					p.sincePress = 0.0
				if g2.role == "crumble" and not (g2.crT > 0.0):
					g2.crT = clampf(num(g2.p.get("delay"), 0.5), 0.05, 10.0)
					sfx("crumble")
				p.dust -= absf(p.vx) * dt
				if p.dust < 0.0 and absf(p.vx) > 300.0 and settings.effects:
					p.dust = 150.0
					parts.append(thing({"x": p.x - p.facing * p.hw, "y": p.y + p.hoy + p.hh - 6.0, "vx": (-p.facing) * 80.0, "vy": -120.0, "life": 0.35, "max": 0.35, "col": "#dff4ff" if surf == "ice" else "#e8dcc8", "size": 16.0, "g": 200.0}))
			if p.sliding and settings.effects and dice() < 0.3:
				parts.append(thing({"x": p.x + p.wallSide * p.hw, "y": p.y + p.hh, "vx": 0.0, "vy": -60.0, "life": 0.3, "max": 0.3, "col": "#ffffff", "size": 10.0, "g": 0.0}))
	else:
		var nx = ix
		var ny = iy
		var n = hyp(nx, ny)
		if n > 1.0:
			nx /= n
			ny /= n
		if p.wantDash:
			p.wantDash = false
			if P.get("dash") and p.dashCd <= 0.0 and not p.ghost:
				p.dashT = 0.16
				p.dashCd = 0.5
				sfx("dash")
			elif P.get("recall") and not p.ghost:
				recall()
		var rate = (10800.0 if nx or ny else 13200.0) * 0.55 * slip * dt
		var sp = 2200.0 if p.ghost else speed
		if P.get("car") and not p.ghost and p.kb <= 0.0:
			var v = p.vx * cos(p.aimA) + p.vy * sin(p.aimA)
			var side2 = (-p.vx) * sin(p.aimA) + p.vy * cos(p.aimA)
			var want = (-iy) * speed * (0.45 if iy > 0.0 else 1.0)
			var step2 = (2200.0 if iy else 900.0) * dt
			v += clampf(want - v, -step2, step2)
			p.aimA += ix * 3.6 * dt * clampf(v / 320.0, -1.0, 1.0)
			var sl = side2 * exp((-dt) * (1.0 if slip < 1.0 else 9.0))
			p.vx = cos(p.aimA) * v - sin(p.aimA) * sl
			p.vy = sin(p.aimA) * v + cos(p.aimA) * sl
			ny = 0.0
			nx = ny
			p.trail.clear()
		elif p.dashT > 0.0:
			p.dashT -= dt
			p.vx = cos(p.aimA) * 2400.0
			p.vy = sin(p.aimA) * 2400.0
			p.trail.append([p.x, p.y])
			if p.trail.size() > 6.0:
				p.trail.pop_front()
			if p.dashT <= 0.0:
				p.vx *= 0.35
				p.vy *= 0.35
		else:
			if p.trail.size():
				p.trail.pop_front()
			p.vx += clampf(nx * sp - p.vx, -rate, rate)
			p.vy += clampf(ny * sp - p.vy, -rate, rate)
		if nx or ny:
			p.aimA = atan2(ny, nx)
			if nx:
				p.facing = 1.0 if nx > 0.0 else -1.0
		if p.ghost:
			p.x += p.vx * dt
			p.y += p.vy * dt
		else:
			if fl and fl.p.get("surface") == "belt":
				var r = (N(fl.o.get("rot")) * PI) / 180.0 + (PI if fl.o.get("flip") else 0.0)
				moveX(p, cos(r) * 360.0 * dt, true)
				moveY(p, sin(r) * 360.0 * dt, true, true)
			wind(p, dt)
			if moveX(p, p.vx * dt, true):
				if p.dashT > 0.0 and p.hitS and p.hitS.role == "breakable":
					breakBlock(p.hitS)
				p.vx = 0.0
			var vy0 = p.vy
			moveY(p, p.vy * dt, true, true)
			if p.bonk or (vy0 and not p.vy):
				var hs = p.bonk
				if p.dashT > 0.0 and hs and hs.role == "breakable":
					breakBlock(hs)
		p.y = clampf(p.y, p.hh, N(scene.get("h")) - p.hh)
		p.grounded = true
	if RU.get("wrap"):
		if p.x < 0.0:
			p.x += N(scene.get("w"))
			p.px = p.x
			iris = 0.5
		elif p.x > N(scene.get("w")):
			p.x -= N(scene.get("w"))
			p.px = p.x
			iris = 0.5
	else:
		p.x = clampf(p.x, p.hw, N(scene.get("w")) - p.hw)
	if RU.get("noBack") and side:
		backX = maxf(backX, camX)
		if p.x < (backX + p.hw):
			p.x = backX + p.hw
			if p.vx < 0.0:
				p.vx = 0.0
	if N(scene.get("scroll")) > 0.0 and side:
		if p.x < (scrollX + p.hw):
			p.x = scrollX + p.hw
			for s in solids:
				if blocks(s) and s.role != "valve" and not s.p.get("foeWall") and ovl(p, s):
					hurt(true, p.x)
					break
		p.x = minf(p.x, scrollX + vw - p.hw)
	unstick(p)
	p.walk += absf(p.vx) * dt * 0.022 + (0.0 if side else absf(p.vy) * dt * 0.022)
	if AU.get("steps") and (p.grounded or not side) and not p.inWater and not p.sliding and not p.p.get("car"):
		stepT -= hyp(p.vx, 0.0 if side else p.vy) * dt
		if stepT < 0.0:
			stepT = 210.0
			sfx("step")
	if side and not p.ghost and (p.y - p.hh) > (N(scene.get("h")) + 240.0):
		if has("parachute") and not p.usedChute:
			p.usedChute = true
			p.px = p.safeX
			p.x = p.px
			p.py = p.safeY - 6.0
			p.y = p.py
			p.vy = 0.0
			p.vx = p.vy
			p.inv = maxf(p.inv, 1.0)
			iris = 0.5
			sfx("tele")
			pop(p.x, p.y - 120.0, "Saved by the parachute", "#7be3ff")
		else:
			hurt(true, p.x, null, 2.0)
	if p.magnetT > 0.0 or has("magnet"):
		for e in ents:
			if e.alive and e.role == "coin":
				var dx = p.x - e.x
				var dy = p.y - e.y
				var d = hyp(dx, dy)
				if d < 620.0 and d > 4.0:
					e.x += dx / d * 1500.0 * dt
					e.y += dy / d * 1500.0 * dt
					e.px = e.x
					e.py = e.y


## The second button
func useTool():
	var p = player
	if (not kitOn() or not kitSel) or p.cool > 0.0 or state != "play" or ending or p.gone or kitShowT > 0.0:
		return
	var a = (0.0 if p.facing > 0.0 else PI) if side else p.aimA
	var x = p.x + cos(a) * 110.0
	var y = p.y + sin(a) * 110.0
	if kitSel == "bow":
		if not (N(kit.get("arrows")) > 0.0):
			p.cool = 0.3
			sfx("tick")
			pop(p.x, p.y - 120.0, "No arrows", "#ffffff")
			return
		kit["arrows"] = N(kit.get("arrows")) - 1.0
		p.cool = 0.36
		p.p["shotLook"] = "arrow"
		volley(a, 1.0)
		sfx("shoot")
	elif kitSel == "bombs":
		if not (N(kit.get("shells")) > 0.0):
			p.cool = 0.3
			sfx("tick")
			pop(p.x, p.y - 120.0, "No bombs", "#ffffff")
			return
		kit["shells"] = N(kit.get("shells")) - 1.0
		p.cool = 0.5
		bombs.append(thing({"x": p.x + cos(a) * 70.0, "y": p.y + sin(a) * 70.0 + p.hoy, "t": 1.2}))
		sfx("tick")
	elif kitSel == "lamp":
		p.cool = 0.42
		lampT = 0.25
		sfx("dash")
		for i in range(9):
			parts.append(thing({"x": p.x + cos(a) * 60.0, "y": p.y + sin(a) * 60.0, "vx": cos(a) * (200.0 + i * 50.0) + (i - 4.0) * 26.0, "vy": sin(a) * (200.0 + i * 50.0) - 60.0 + fmod(i, 3.0) * 40.0, "life": 0.34, "max": 0.34, "col": "#ffb347" if fmod(i, 2.0) else "#ffe08a", "size": 30.0, "g": -300.0}))
		for e in ents:
			if (not e.alive or absf(e.x - x) > (e.hw + 100.0)) or absf(e.y + e.hoy - y) > (e.hh + 100.0):
				continue
			if e.role == "switch" and e.p.get("mode") == "lit" and not e.lit:
				e.lit = true
				sfx("power")
				burst(e.x, e.y - e.h * 0.3, "#ffb347", 12.0, 500.0)
			elif e.role == "enemy" and not (e.dying > 0.0):
				hitEnemy(e, 1.0)
			elif e.role == "breakable" and e.p.get("by") == "fire":
				breakBlock(e, true)


## One press of the fire button: every shot it sends out
func volley(a, pw):
	var p = player
	var lob = has("lob")
	var v = (1500.0 if lob else 2500.0) * (clampf(N(p.p.get("shotSpeed")), 20.0, 300.0) / 100.0 if N(p.p.get("shotSpeed")) > 0.0 else 1.0)
	var angs = [0.0, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0].map(func(i): return (N(i) * TAU) / 8.0) if has("ringShot") else [-0.22, 0.0, 0.22] if has("spread") else [0.0]
	if has("backShot") and not has("ringShot"):
		angs.append(PI)
	for da in angs:
		shots.append(thing({"look": p.p.get("shotLook") if p.p.get("shotLook") else "bar", "col": p.p.get("shotColor") if p.p.get("shotColor") else "", "k": clampf(N(p.p.get("shotSize")), 30.0, 500.0) / 100.0 if N(p.p.get("shotSize")) > 0.0 else 1.0, "x": p.x + cos(a) * p.hw, "y": p.y + sin(a) * p.hh * 0.6, "vx": cos(a + N(da)) * v, "vy": sin(a + N(da)) * v - (900.0 if lob else 0.0), "life": 1.8 if has("boomerang") else 1.1, "dmg": pw, "pierce": has("pierce"), "bounce": 3.0 if has("bounce") else 0.0, "home": has("homing"), "lob": lob, "boom": 0.35 if has("boomerang") else 0.0, "seen": [], "blast": has("explosive"), "ice": has("freezeShot"), "knock": has("knock"), "ghost": has("ghostShot"), "step": has("stepShot")}))


func hitEnemy(e, n):
	if e.hurtT > 0.0 or e.dying > 0.0:
		return false
	if not e.p.get("aura"):
		for q in ents:
			if q != e and q.alive and q.role == "enemy" and q.p.get("aura") and not (q.dying > 0.0) and hyp(q.x - e.x, q.y - e.y) < 900.0:
				e.hurtT = 0.3
				sfx("tick")
				pop(e.x, e.y - e.hh, "Protected", "#7be3ff")
				return false
	e.hp -= n
	if e.hp <= 0.0:
		killEnemy(e)
		return true
	if e.p.get("grow") and e.w < 700.0:
		var f = 1.25
		var dh = (e.hoy + e.hh) * (f - 1.0)
		e.w *= f
		e.h *= f
		e.o["w"] = e.w
		e.o["h"] = e.h
		e.hw *= f
		e.hh *= f
		e.hoy *= f
		e.y -= dh
		e.py = e.y
	if e.p.get("boss"):
		e.s["rage"] = e.hp <= (e.hp0 / 2.0)
	e.hurtT = 0.35
	sfx("stomp")
	burst(e.x, e.y, "#ffffff", 5.0, 400.0)
	pop(e.x, e.y - e.hh, S(e.hp) + " left", "#ffffff")
	return true


func killEnemy(e):
	e.dying = 0.25
	e.hp = 0.0
	tally(e)
	sfx("stomp", e.p.get("snd"))
	freeze = maxf(freeze, 0.04)
	if e.p.get("boom"):
		explode(e.x, e.y, 300.0, true)
	if N(RU.get("killTime")) > 0.0 and scene.get("timeLimit"):
		timeLeft = N(timeLeft) + N(RU.get("killTime"))
		pop(e.x, e.y - e.hh - 60.0, "+" + S(RU.get("killTime")) + " s", "#ffe08a")
	var kind = {"coin": "it-coin", "gem": "it-gem", "heart": "it-heart", "key": "it-key", "star": "pu-power"}.get(e.p.get("drops")) if {"coin": "it-coin", "gem": "it-gem", "heart": "it-heart", "key": "it-key", "star": "pu-power"}.get(e.p.get("drops")) else "it-coin" if RU.get("enemyCoins") else null
	if kind:
		var k = makeEnt(makeObject(kind, e.x, e.y))
		k.hop = 0.4
		spawnQ.append(k)
		if kind == "it-coin" or kind == "it-gem":
			coinsTotal += 1.0
	if e.p.get("drops") == "luck":
		luckDrop(e.x, e.y)
	if N(e.p.get("bounty")) > 0.0:
		addScore(rnd(N(e.p.get("bounty"))), e.x, e.y - e.hh - 50.0)
	if has("rush"):
		player.speedT = maxf(player.speedT, 3.0)
	if has("killJump"):
		player.airJumps = maxf(player.airJumps, 1.0)
		player.airDash = true
	kills += 1.0
	if N(player.p.get("vampire")) > 0.0 and fmod(kills, rnd(N(player.p.get("vampire")))) == 0.0 and (lives != null and N(lives) < 9.0):
		lives = N(lives) + 1.0
		pop(player.x, player.y - 120.0, "+1 heart", "#ff8da3")
	burst(e.x, e.y, e.o.get("color"), 10.0, 600.0)
	if e.p.get("split") and not e.kid and e.w > 60.0:
		for d in [-1.0, 1.0]:
			var o = e.o.duplicate(true)
			o["id"] = uid()
			o["w"] = rnd(e.w * 0.66)
			o["h"] = rnd(e.h * 0.66)
			o["x"] = e.x + d * e.hw * 0.6
			o["y"] = e.y
			o["flip"] = d < 0.0
			var k = makeEnt(o)
			k.kid = true
			k.vy = -900.0
			k.hp = 1.0
			spawnQ.append(k)


func explode(x, y, r, bad):
	sfx("boom")
	burst(x, y, "#ffb13b", 26.0, 1100.0)
	if settings.shake:
		shake = maxf(shake, 0.25)
	for e in ents:
		if not e.alive or hyp(e.x - x, e.y - y) > (r + maxf(e.hw, e.hh)):
			continue
		if e.role == "breakable":
			breakBlock(e, true)
		elif e.role == "enemy" and not (e.dying > 0.0):
			if hitEnemy(e, 2.0) and e.dying > 0.0:
				addScore(50.0, e.x, e.y)
		elif e.role == "crate" and e.p.get("tnt") and not e.lit:
			e.lit = true
			bombs.append(thing({"x": e.x, "y": e.y, "t": 0.15, "e": e}))
	if bad and not player.gone and hyp(player.x - x, player.y - y) < r:
		hurt(false, x, y)


func breakBlock(b, force = null):
	if not b.alive or ((b.p.get("tough") or b.p.get("by") == "bomb" or b.p.get("by") == "fire") and not force):
		return
	if N(b.p.get("hits")) > 1.0 and not force:
		if b.hitAt != null and (tLevel - N(b.hitAt)) < 0.22:
			return
		b.hitAt = tLevel
		b.left = N(b.left if b.left else rnd(N(b.p.get("hits")))) - 1.0
		if N(b.left) > 0.0:
			sfx("stomp")
			burst(b.x, b.y, b.o.get("color"), 6.0, 420.0)
			pop(b.x, b.y - b.hh, S(b.left) + " more", "#ffffff")
			return
		b.left = 0.0
	if b.p.get("chain"):
		for q in solids:
			if q != b and q.alive and q.role == "breakable" and q.p.get("chain") and not q.inChain and absf(q.x - b.x) < (q.hw + b.hw + 12.0) and absf(q.y - b.y) < (q.hh + b.hh + 12.0):
				q.inChain = true
				chainQ.append(thing({"b": q, "t": 0.08}))
	b.alive = false
	sfx("break", b.p.get("snd"))
	burst(b.x, b.y, b.o.get("color"), 12.0, 620.0)
	addScore(10.0, b.x, b.y - b.hh)
	if N(b.p.get("back")) > 0.0:
		b.backT = N(b.p.get("back"))
	if b.p.get("blast"):
		bombs.append(thing({"x": b.x, "y": b.y, "t": 0.18, "bad": true}))
	var d = b.p.get("drop")
	var kind = "it-coin" if d == "coin" else "it-gem" if d == "gem" else "it-heart" if d == "heart" else "pu-power" if d == "star" else null
	if d == "luck":
		luckDrop(b.x, b.y)
	if kind:
		var e = makeEnt(makeObject(kind, b.x, b.y))
		e.hop = 0.4
		spawnQ.append(e)
		if kind == "it-coin" or kind == "it-gem":
			coinsTotal += 1.0


## What may lie under a bush: a coin, a heart, arrows or bombs
func luckDrop(x, y):
	var n = dice()
	var k = "" if n < 0.3 else "it-coin" if n < 0.62 else ("it-heart" if N(lives) < topHearts() else "it-coin") if n < 0.78 else ("ad-arrows" if tool("bow") else "it-coin") if n < 0.9 else "ad-shells" if tool("bombs") else ""
	if not k:
		return
	var e = makeEnt(makeObject(k, x, y))
	e.hop = 0.4
	spawnQ.append(e)
	if k == "it-coin":
		coinsTotal += 1.0


## Entities
func makeEnt(o):
	var def = orr(CAT_BY_ID.get(o.get("a")), {})
	var role = o.get("role") if o.get("role") else "none"
	var e = thing({"o": o, "role": role, "x": o.get("x"), "y": o.get("y"), "bx": o.get("x"), "by": o.get("y"), "px": o.get("x"), "py": o.get("y"), "w": o.get("w"), "h": o.get("h"), "vx": 0.0, "vy": 0.0, "alive": true, "dir": -1.0 if o.get("flip") else 1.0, "grounded": false, "ground": null, "mdx": 0.0, "mdy": 0.0, "dying": 0.0, "mt": 0.0, "s": {}})
	e.p = merged([ROLES.get(role).p if ROLES.get(role) else ROLES.get(role), def.get("p") if def.get("role") == role else null, o.get("p")])
	e.m = o.get("m") if o.get("m") and o.get("m").get("type") and o.get("m").get("type") != "none" else null
	var hb = hitboxOf(o)
	e.hw = hb.hw
	e.hh = hb.hh
	e.hoy = hb.hoy
	if role == "enemy":
		e.hp0 = rnd(clampf(num(e.p.get("hp"), 1.0), 1.0, 50.0))
		e.hp = e.hp0
		e.cool = clampf(num(e.p.get("rate"), 2.2), 0.4, 30.0)
		e.wait = 0.6
		e.st = 0.0
		e.tm = 0.0
	if role == "spawner":
		e.cool = clampf(num(e.p.get("every"), 5.0), 1.0, 120.0)
		e.kids = []
	if role == "solid" or role == "platform":
		e.p["surface"] = e.p.get("surface") if e.p.get("surface") else "normal"
	if role == "hill":
		e.hs = hillLine(e.p, e.w, e.h)
		e.p["surface"] = e.p.get("surface") if e.p.get("surface") else "normal"
	if e.p.get("hidden") and (role == "solid" or role == "breakable"):
		e.hid2 = true
	return e


func hurt(pit, srcX, srcY = null, foe = null):
	var p = player
	if state != "play" or ending or p.gone or p.ghost:
		return
	if not pit and (p.inv > 0.0 or p.starT > 0.0 or p.dashT > 0.0 or cheat.god):
		return
	if not pit and p.shield:
		p.shield = false
		p.inv = 1.0
		sfx("shieldpop")
		burst(p.x, p.y, "#3f9bff", 14.0, 700.0)
		return
	if (not pit and foe) and N(p.buff.get("ghost")) > 0.0:
		return
	if not pit and p.armorLeft > 0.0:
		p.armorLeft -= 1.0
		p.inv = 1.0
		sfx("shieldpop")
		burst(p.x, p.y, "#c9d1d9", 12.0, 600.0)
		pop(p.x, p.y - 120.0, "Armour", "#c9d1d9")
		return
	if (not pit and RU.get("coinShield")) and purse > 0.0:
		var n = minf(12.0, purse)
		purse = 0.0
		p.inv = 1.4
		sfx("hurt")
		burst(p.x, p.y, "#ffc93c", n * 2.0, 1100.0)
		pop(p.x, p.y - 120.0, "Saved by your coins", "#ffc93c")
		p.vy = -900.0 if side else p.vy
		if side:
			p.vx = (-1.0 if p.x < srcX else 1.0) * 600.0
			p.kb = 0.18
			p.grounded = false
		return
	var soft = (RU.get("peaceful") if not pit and foe else (foe if not pit else false)) if (not pit and foe) and RU.get("peaceful") else RU.get("safePits") if pit and foe == 2.0 else false
	if not soft:
		if not (cheat.god or settings.difficulty == "relaxed"):
			lives = N(lives) - 1.0
		hits += 1.0
		sfx("hurt")
		freeze = 0.08
		if settings.shake:
			shake = 0.22
		rumble(180.0, 0.8)
		burst(p.x, clampf(p.y, 0.0, N(scene.get("h"))), "#ffffff", 12.0)
	if (lives != null and N(lives) <= 0.0) and has("secondChance") and not p.usedChance:
		p.usedChance = true
		lives = 1.0
		pop(p.x, clampf(p.y, 0.0, N(scene.get("h"))) - 120.0, "Second chance", "#ffd23f")
		sfx("life")
	if lives != null and N(lives) <= 0.0:
		p.gone = true
		ending = 0.9
		endKind = "over"
		audio_stopMusic()
		audio_quiet()
		sfx("over")
		return
	p.inv = 0.5 if soft else 3.0 if has("mercy") else 1.4
	p.climb = false
	p.hang = null
	p.zip = null
	p.hist = []
	p.dashT = 0.0
	p.pounding = false
	if pit:
		p.x = respawn.x
		p.y = respawn.y
		p.vy = 0.0
		p.vx = p.vy
		p.px = p.x
		p.py = p.y
		p.jumping = false
		if N(scene.get("scroll")) > 0.0:
			scrollX = clampf(p.x - vw * 0.3, 0.0, maxf(0.0, N(scene.get("w")) - vw))
		iris = 0.7
		updateCamera(0.0, true)
		return
	p.kb = 0.2
	p.jumping = false
	if side:
		p.vx = (-1.0 if p.x < srcX else 1.0) * 640.0
		p.vy = (-jumpV().v0) * 0.55
		p.grounded = false
	else:
		var dx = p.x - srcX
		var dy = p.y - N(p.y if srcY == null else srcY)
		var d = num(hyp(dx, dy), 1.0)
		p.vx = dx / d * 900.0
		p.vy = dy / d * 900.0


func updateCamera(dt, snap, a = null):
	var p = player
	if not p:
		return
	a = 1.0 if a == null else a
	var mt = at(mates, 0.0) if mateMode == "two" and mates.size() and not at(mates, 0.0).gone else null
	var px = lerpf(p.px, p.x, N(a)) * (0.5 if mt else 1.0) + (lerpf(mt.px, mt.x, N(a)) * 0.5 if mt else 0.0)
	var py = lerpf(p.py, p.y, N(a)) * (0.5 if mt else 1.0) + (lerpf(mt.py, mt.y, N(a)) * 0.5 if mt else 0.0)
	var CM = orr(scene.get("cam"), {})
	var how = CM.get("follow") if CM.get("follow") else "smooth"
	var high = N(CM.get("high")) if N(CM.get("high")) > 0.0 else 0.6
	var quick = N(CM.get("speed")) if N(CM.get("speed")) > 0.0 else 2.6 if how == "tight" else 1.0
	var wantLead = ((p.facing * (300.0 if absf(p.vx) > 120.0 else 90.0)) / zoom * ((0.0 if how == "tight" else 1.0) if CM.get("ahead") == null else N(CM.get("ahead")))) if side else 0.0
	lead = wantLead if snap else lerpf(lead, wantLead, 1.0 - exp((-dt) * 2.2))
	var tx = px + lead - vw / 2.0
	var ty = null
	if how == "screens":
		tx = floorf(px / vw) * vw
		ty = floorf(py / vh) * vh
	elif not side:
		ty = py - vh / 2.0
	elif snap:
		ty = py - vh * high
	elif how == "steady" and not p.grounded and (py - N(camY)) > (vh * 0.12) and (py - N(camY)) < (vh * 0.88):
		ty = camY
	elif how == "steady":
		ty = py - vh * high
	elif (py - N(camY)) < (vh * (high - 0.28)):
		ty = py - vh * (high - 0.28)
	elif (py - N(camY)) > (vh * (high + 0.06)):
		ty = py - vh * (high + 0.06)
	else:
		ty = camY
	var held = false
	if zones.get("camera").size():
		var maxX = maxf(0.0, N(scene.get("w")) - vw)
		var maxY = maxf(0.0, N(scene.get("h")) - vh)
		var z = areaAt(px, py)
		var was = camArea
		for q in zones.get("camera"):
			if q.alive and q.p.get("shot") == "look" and active(q):
				var r = clampf(num(q.p.get("radius"), 12.0), 1.0, 60.0) * TILE
				var d = hyp(q.x - px, q.y - py)
				if d < r:
					var k = clampf(num(q.p.get("pull"), 0.5), 0.0, 1.0) * clampf((1.0 - d / r) * 2.5, 0.0, 1.0)
					tx = lerpf(tx, q.x - vw / 2.0, k)
					ty = lerpf(N(ty), q.y - vh / 2.0, k)
					held = true
		if z:
			var shot = z.p.get("shot") if z.p.get("shot") else "room"
			var L = z.x - z.w / 2.0
			var U = z.y - z.h / 2.0
			held = true
			if shot == "still":
				tx = z.x - vw / 2.0
				ty = z.y - vh / 2.0
			elif shot == "shift":
				tx += N(z.p.get("dx")) * TILE
				ty = N(ty) + (N(z.p.get("dy")) * TILE)
			else:
				tx = clampf(tx, L, L + z.w - vw) if z.w > vw else z.x - vw / 2.0
				ty = clampf(N(ty), U, U + z.h - vh) if z.h > vh else z.y - vh / 2.0
		for q in zones.get("camera"):
			if q.alive and q.p.get("shot") == "wall" and active(q):
				if q.h >= q.w:
					if absf(py - q.y) <= (q.h / 2.0):
						tx = minf(tx, q.x - vw) if px < q.x else maxf(tx, q.x)
						held = true
				elif absf(px - q.x) <= (q.w / 2.0):
					ty = minf(N(ty), q.y - vh) if py < q.y else maxf(N(ty), q.y)
					held = true
		tx = clampf(tx, 0.0, maxX)
		ty = clampf(N(ty), 0.0, maxY)
		camArea = z
		if z != was:
			camEase = 1.0
	if camEase > 0.0:
		camEase -= dt
	var q1 = ((N(camArea.p.get("speed")) if camArea and N(camArea.p.get("speed")) > 0.0 else 1.0) * 4.5) if held or camEase > 0.0 else 7.0 * quick
	var q2 = q1 if held or camEase > 0.0 else 3.2 * quick if how == "steady" else 6.0 * quick
	if camShot:
		var k = 0.0 if camHold > 0.0 else clampf(1.0 - camGlide / camGlide0, 0.0, 1.0)
		var e = k * k * (3.0 - 2.0 * k)
		camX = lerpf(camShot.x - vw / 2.0, tx, e)
		camY = lerpf(camShot.y - vh / 2.0, N(ty), e)
	else:
		camX = tx if snap else lerpf(camX, tx, 1.0 - exp((-dt) * (9.0 if how == "screens" else q1)))
		camY = ty if snap else lerpf(N(camY), N(ty), 1.0 - exp((-dt) * (9.0 if how == "screens" else q2)))
	if N(scene.get("scroll")) > 0.0 and side:
		camX = scrollX
	camX = clampf(camX, 0.0, N(scene.get("w")) - vw) if N(scene.get("w")) > vw else (N(scene.get("w")) - vw) / 2.0
	if RU.get("noBack") and side:
		camX = maxf(camX, minf(backX, maxf(0.0, N(scene.get("w")) - vw)))
	camY = clampf(N(camY), 0.0, N(scene.get("h")) - vh) if N(scene.get("h")) > vh else N(scene.get("h")) - vh if side else (N(scene.get("h")) - vh) / 2.0


## Camera: the level says how it follows, and camera pieces on the stage take over where they stand
## The smallest camera area around a point
func areaAt(x, y):
	var best = null
	for z in zones.get("camera"):
		if ((((((z.alive and ((z.p.get("shot") if z.p.get("shot") else "room") != "start")) and z.p.get("shot") != "wall") and z.p.get("shot") != "look") and absf(x - z.x) <= (z.w / 2.0)) and absf(y - z.y) <= (z.h / 2.0)) and active(z)) and (not best or (z.w * z.h) < (best.w * best.h)):
			best = z
	return best


## The player
func jumpV():
	var jh = clampf(num(player.p.get("jump"), 3.2), 0.5, 14.0) * TILE
	var gm = gmul * (clampf(N(player.p.get("weight")), 0.2, 3.0) if N(player.p.get("weight")) > 0.0 else 1.0)
	return thing({"g": (2.0 * jh) / (0.36 * 0.36) * gm, "v0": (2.0 * jh) / 0.36 * sqrt(gm)})


func camZoom():
	return camZoom1() * (clampf((vw * 0.62) / maxf(vw * 0.62, absf(player.x - at(mates, 0.0).x) + 200.0), 0.55, 1.0) if mateMode == "two" and mates.size() else 1.0)


func camZoom1():
	if camShot and N(camShot.p.get("zoom")) > 0.0:
		return clampf(N(camShot.p.get("zoom")), 0.25, 4.0)
	var z = areaAt(player.x, player.y) if zones.get("camera").size() else null
	var by = uz if scene.get("cam") and scene.get("cam").get("zoomable") else 1.0
	if z and z.p.get("fit"):
		return clampf(maxf(VW / z.w, VH / z.h) * by, 0.2, 6.0)
	return clampf((N(z.p.get("zoom")) if z and N(z.p.get("zoom")) > 0.0 else num(scene.get("zoom"), 1.0)) * by, 0.2, 6.0)


## Tiny or giant: grows from the feet up, and only where there is room
func setSize(k):
	var p = player
	if p.sz == k:
		return
	var feet = p.y + p.hoy + p.hh
	var f = k / p.sz
	var o = thing({"x": p.x, "hw": p.hw0 * k, "hh": p.hh0 * f, "hoy": p.hoy0 * f})
	o.y = feet - o.hoy - o.hh
	if k > p.sz and solids.any(func(q): return blocks(q) and q.role != "valve" and not q.p.get("foeWall") and ovl(thing({"x": o.x, "y": o.y - 1.0, "hw": o.hw - 1.0, "hh": o.hh - 1.0, "hoy": o.hoy}), q)):
		return
	p.sz = k
	p.hw = o.hw
	p.hh0 = o.hh
	p.hh = p.hh0
	p.hoy0 = o.hoy
	p.hoy = p.hoy0
	p.py = o.y
	p.y = p.py
	p.o["w"] = p.w0 * k
	p.w = p.o.get("w")
	p.o["h"] = p.h0 * k
	p.h = p.o.get("h")
	p.low = false
	p.s["sy"] = 1.0
	burst(p.x, p.y, "#ffffff", 10.0, 500.0)


func canFire():
	var p = player
	return ((p.p.get("shoot") if p.p.get("shoot") else p.blasterT > 0.0) if p.p.get("shoot") or p.blasterT > 0.0 else WEAP.any(func(k): return N(p.buff.get(k)) > 0.0)) if p else p


func fire():
	var p = player
	if (not p or p.cool > 0.0) or state != "play" or ending or p.gone or p.mute:
		return
	if kitShowT > 0.0:
		return
	if not side:
		for e in ents:
			if e.alive and e.role == "sign" and e.p.get("talk") and e.p.get("auto") == "press" and e.s.get("near"):
				p.cool = 0.3
				startTalk(e)
				return
	var pw = maxf(1.0, rnd(num(p.p.get("power"), 1.0)))
	if has("bomb"):
		p.cool = 0.6
		bombs.append(thing({"x": p.x, "y": p.y + p.hoy + p.hh - 30.0, "t": 1.0}))
		sfx("tick")
		return
	if canFire():
		if N(RU.get("ammo")) > 0.0:
			if ammo <= 0.0:
				sfx("tick")
				p.cool = 0.2
				return
			ammo -= 1.0
		p.cool = 0.1 if has("rapid") else 0.26
		var a = (0.0 if p.facing > 0.0 else PI) if side else p.aimA
		if side and has("aimUp") and input.y < -0.5:
			a = (-PI) / 2.0
		if side and has("aimDown") and input.y > 0.5 and not p.grounded:
			a = PI / 2.0
		if has("autoAim"):
			var t = nearFoe(p.x, p.y, 1500.0)
			if t:
				a = atan2(t.y + t.hoy - p.y, t.x - p.x)
		volley(a, pw)
		if has("echoShot"):
			p.echoT = 0.22
			p.echoA = a
		if has("recoil"):
			p.vx -= cos(a) * 1100.0
			p.vy = -1500.0 if sin(a) > 0.5 else p.vy - sin(a) * 700.0
			p.kb = maxf(p.kb, 0.1)
			if sin(a) > 0.5:
				p.jumping = false
		sfx("shoot")
	elif p.p.get("sword") or tool("sword"):
		p.cool = 0.34
		p.swordT = 0.16
		sfx("dash")
		var a = (0.0 if p.facing > 0.0 else PI) if side else p.aimA
		for k in [1.0, -1.0] if has("spin") else [1.0]:
			var cx = p.x + cos(a) * 110.0 * N(k)
			var cy = p.y + sin(a) * 110.0 * N(k)
			for e in ents:
				if not e.alive:
					continue
				if absf(e.x - cx) < (e.hw + 110.0) and absf(e.y + e.hoy - cy) < (e.hh + 90.0):
					if e.role == "enemy" and not (e.dying > 0.0):
						hitEnemy(e, pw)
						if kitOn() and not side and not e.p.get("boss"):
							moveX(e, cos(a) * 110.0, false)
							moveY(e, sin(a) * 110.0, false, false)
							e.px = e.x
							e.py = e.y
					elif e.role == "breakable":
						breakBlock(e)


func nearFoe(x, y, reach):
	var best = null
	var bd = reach
	for e in ents:
		if e.alive and e.role == "enemy" and not (e.dying > 0.0) and not e.ghosted:
			var d = hyp(e.x - x, e.y - y)
			if d < bd:
				bd = d
				best = e
	return best


func wind(e, dt):
	for f in zones.get("fan"):
		if (not f.alive or not active(f)) or not ovl(e, f) or (N(f.p.get("on")) > 0.0 and N(f.p.get("off")) > 0.0 and fmod(tLevel, N(f.p.get("on")) + N(f.p.get("off"))) >= N(f.p.get("on"))):
			continue
		var r = (N(f.o.get("rot")) * PI) / 180.0
		var dx = sin(r)
		var dy = -cos(r)
		var pw = clampf(num(f.p.get("power"), 1.0), 0.2, 4.0)
		if side:
			if absf(dy) > 0.5:
				e.vy += clampf(dy * 900.0 * pw - e.vy, -15000.0 * dt, 15000.0 * dt)
				e.jumping = false
				e.grounded = false
			if absf(dx) > 0.5:
				moveX(e, dx * 560.0 * pw * dt, false)
		else:
			moveX(e, dx * 520.0 * pw * dt, true)
			moveY(e, dy * 520.0 * pw * dt, true, true)
	if e == player and RU.get("wind"):
		moveX(e, N(RU.get("wind")) * (-1.0 if N(RU.get("windFlip")) > 0.0 and fmod(floorf(tLevel / N(RU.get("windFlip"))), 2.0) else 1.0) * dt, false)


func ladderAt(p):
	for l in zones.get("ladder"):
		if l.alive and absf(p.x - l.x) < (l.hw + 6.0) and (p.y + p.hoy + p.hh + 6.0) > (l.y - l.hh) and (p.y + p.hoy - p.hh) < (l.y + l.hh):
			return l
	return null


## Back to where the hero stood two seconds ago
func recall():
	var p = player
	if p.dashCd > 0.0 or p.hist.size() < 3.0:
		return
	burst(p.x, p.y, "#7be3ff", 12.0, 500.0)
	var h = at(p.hist, 0.0)
	p.px = at(h, 0.0)
	p.x = p.px
	p.py = at(h, 1.0)
	p.y = p.py
	p.vy = 0.0
	p.vx = p.vy
	p.hist = []
	p.dashCd = 1.0
	p.inv = maxf(p.inv, 0.4)
	p.jumping = false
	p.climb = false
	p.hang = null
	sfx("tele")
	burst(p.x, p.y, "#7be3ff", 12.0, 500.0)


## The nearest ledge above, in front first, with room to stand on it
func grappleTo():
	var p = player
	var best = null
	var bd = 1000000000.0
	for s in solids + plats:
		if (not blocks(s) or (s.role != "solid" and s.role != "platform")) or s.p.get("foeWall"):
			continue
		var top = s.y - s.hh
		var up = p.y + p.hoy + p.hh - top
		if up < 100.0 or up > 1300.0:
			continue
		var tx = clampf(p.x + p.facing * 120.0, s.x - maxf(0.0, s.hw - p.hw), s.x + maxf(0.0, s.hw - p.hw))
		var dx = absf(tx - p.x)
		if dx > 1100.0:
			continue
		var at = thing({"x": tx, "y": top - p.hh - p.hoy - 2.0, "hw": p.hw, "hh": p.hh, "hoy": p.hoy})
		if (at.y - p.hh) < 0.0 or solids.any(func(q): return blocks(q) and q.role != "valve" and not q.p.get("foeWall") and ovl(at, q)):
			continue
		var d = hyp(dx, up) + (0.0 if signf(tx - p.x) == p.facing else 500.0)
		if d < bd:
			bd = d
			best = at
	return best


## Enemies
func standing(x, y):
	for s in near(x, 10.0):
		if blocks(s) and s.role != "valve" and x > (s.x - s.hw) and x < (s.x + s.hw) and y > (s.y - s.hh) and y < (s.y + s.hh):
			return true
	for s in plats:
		if s.alive and s.role == "platform" and x > (s.x - s.hw) and x < (s.x + s.hw) and y > (s.y - s.hh) and y < (s.y + s.hh):
			return true
	for s in hills:
		if inHill(s, x, y) or inHill(s, x, y + 60.0):
			return true
	return false


func inHill(s, x, y):
	return s.alive and x > (s.x - s.hw) and x < (s.x + s.hw) and y < (s.y + s.hh) and y > hillTop(s, x)


## Something solid moved or closed onto the player: slide them out the short way
func unstick(e):
	for s in solids:
		if (not blocks(s) or s.role == "valve") or not (s.m or s.role == "gate" or s.role == "crate" or s.role == "crumble" or s.p.get("wire") or s.p.get("back") or N(s.p.get("on")) > 0.0) or s.p.get("foeWall") or not ovl(e, s):
			continue
		var ox = e.hw + s.hw - absf(e.x - s.x)
		var cy = e.y + e.hoy
		var oy = e.hh + s.hh - absf(cy - s.y)
		if ox < oy:
			e.x += (-ox) - 0.01 if e.x < s.x else ox + 0.01
		elif cy < s.y:
			e.y -= oy + 0.01
			e.vy = minf(e.vy, 0.0)
			e.grounded = true
			e.ground = s
		else:
			e.y += oy + 0.01
			e.vy = maxf(e.vy, 0.0)


func stepMates(dt):
	var was = player
	var ix = input.x
	var iy = input.y
	var jh = input.jumpHeld
	var dh = input.dashHeld
	for q in mates:
		if mateMode == "two":
			input.x = input2.x
			input.y = input2.y
			input.jumpHeld = input2.jumpHeld
			input.dashHeld = input2.dashHeld
		else:
			input.x = 0.0
			input.y = 0.0
			input.jumpHeld = false
			input.dashHeld = false
			q.sincePress = 9.0
			q.wantDash = false
		player = q
		stepPlayer(dt)
		player = was
		if mateMode == "two" and not ending:
			var far = absf(q.x - was.x) > (vw * 0.95) or absf(q.y - was.y) > (vh * 1.1)
			q.farT = q.farT + dt if far else 0.0
			if q.farT > 0.8 and not was.gone:
				q.farT = 0.0
				q.px = was.x
				q.x = q.px
				q.py = was.y - 60.0
				q.y = q.py
				q.vx = 0.0
				q.vy = -400.0
				q.inv = 1.0
				burst(q.x, q.y, "#8fe0ff", 12.0, 500.0)
				sfx("tele")
	input.x = ix
	input.y = iy
	input.jumpHeld = jh
	input.dashHeld = dh
	if swapT > 0.0:
		swapT -= dt


func nearestHero(e):
	var b = player
	var d = 1000000000.0 if player.gone else absf(player.x - e.x) + absf(player.y - e.y)
	for q in mates:
		var k = 1000000000.0 if q.gone else absf(q.x - e.x) + absf(q.y - e.y)
		if k < d:
			d = k
			b = q
	return b


## An adventure is split into screens, and nothing follows from one into the next
func stepEnemy(e, dt):
	if e.dying > 0.0:
		e.dying -= dt
		e.s["sy"] = maxf(0.08, e.dying / 0.25)
		if e.dying <= 0.0:
			e.alive = false
			if N(RU.get("respawnFoes")) > 0.0 and not e.kid:
				e.backT = RU.get("respawnFoes")
			elif N(e.p.get("revive")) > 0.0 and not e.revived:
				e.revived = true
				e.backT = N(e.p.get("revive"))
				e.bx = e.x
				e.by = e.y
		return
	if e.hurtT > 0.0:
		e.hurtT -= dt
	e.s["blink"] = e.hurtT > 0.0 and fmod(floorf(e.hurtT * 20.0), 2.0) == 0.0
	e.s["frozen"] = frozenT > 0.0
	if e.iceT > 0.0:
		e.iceT -= dt
		e.s["frozen"] = true
	if frozenT > 0.0 or e.iceT > 0.0:
		e.px = e.x
		e.py = e.y
		return
	if e.p.get("wakes") and e.p.get("wakes") != "none" and not e.awake:
		if chanOn.get(e.p.get("wakes")):
			e.awake = true
			e.s["nap"] = false
			sfx("pop")
			burst(e.x, e.y - e.hh, "#ffffff", 6.0, 300.0)
		else:
			e.s["nap"] = true
			rest(e, dt)
			return
	if zones.get("field").size():
		var z = zoneAt(zones.get("field"), e)
		e.s["nap"] = z and z.p.get("kind") == "calm" and active(z)
		if e.s.get("nap"):
			rest(e, dt)
			return
	if e.stunT > 0.0:
		e.stunT -= dt
		e.s["nap"] = e.stunT > 0.0
		rest(e, dt)
		return
	if e.kbx:
		e.x0 = e.x
		if moveX(e, e.kbx * dt, false):
			e.kbx = 0.0
		else:
			e.kbx *= exp((-dt) * 5.0)
		if absf(e.kbx) < 60.0:
			e.kbx = 0.0
	if e.p.get("boss") or e.p.get("pat"):
		bossPlan(e, dt)
		if e.wakeT > 0.0:
			e.wakeT -= dt
			rest(e, dt)
			return
	if N(e.p.get("phase")) > 0.0:
		e.ghosted = fmod(floorf(tLevel / N(e.p.get("phase"))), 2.0) == 1.0
	if e.arrive:
		e.px = e.x
		e.py = e.y
	var P = e.p
	var sp = clampf(N(P.get("speed")), 0.0, 3000.0) * N(RU.get("enemySpeed") if N(RU.get("enemySpeed")) > 0.0 else 1.0) * (1.5 if e.s.get("rage") else 1.0)
	var mv = P.get("move") if P.get("move") else "patrol"
	var seen = (not player.gone and not player.ghost) and not (N(player.buff.get("invis")) > 0.0) and not (has("camouflage") and player.stillT > 0.4) and sameRoom(e)
	if N(P.get("pull")) > 0.0 and seen and not player.inCannon:
		var dx = e.x - player.x
		var d = hyp(dx, e.y - player.y)
		if d < 1000.0 and absf(dx) > 40.0:
			moveX(player, signf(dx) * clampf(N(P.get("pull")), 0.0, 1500.0) * dt, false)
	if N(P.get("ring")) > 0.0:
		e.ringT = e.ringT + dt
		if e.ringT >= clampf(num(P.get("rate"), 2.2), 0.4, 30.0) and seen and hyp(player.x - e.x, player.y - e.y) < 2600.0:
			e.ringT = 0.0
			var n = clampf(rnd(N(P.get("ring"))), 3.0, 16.0)
			for i in range(int(n)):
				var a = i / n * TAU
				ebul.append(thing({"x": e.x + cos(a) * e.hw, "y": e.y + sin(a) * e.hh, "vx": cos(a) * 700.0, "vy": sin(a) * 700.0, "life": 3.0}))
			sfx("zap")
	if N(P.get("heal")) > 0.0 and e.hp < e.hp0:
		e.healT = e.healT + dt
		if e.healT >= N(P.get("heal")):
			e.healT = 0.0
			e.hp += 1.0
			pop(e.x, e.y - e.hh, "+1", "#57c27a")
	if N(P.get("summon")) > 0.0:
		e.sumT = e.sumT + dt
		e.brood = (e.brood if e.brood else []).filter(func(k): return k.alive)
		if e.sumT >= N(P.get("summon")) and e.brood.size() < 3.0 and seen:
			e.sumT = 0.0
			var k = makeEnt(makeObject("en-slime", e.x, e.y - 10.0))
			k.kid = true
			k.dir = e.dir
			k.vy = -700.0
			e.brood.append(k)
			spawnQ.append(k)
			sfx("pop")
			burst(e.x, e.y, e.o.get("color2"), 6.0, 300.0)
	if P.get("trail"):
		e.trT = e.trT + dt
		if e.trT >= 0.5 and (absf(e.x - N(e.bx if e.trX == null else e.trX)) > 100.0):
			e.trT = 0.0
			e.trX = e.x
			var k = makeEnt(makeObject("lv-lava", e.x, e.y + e.hoy + e.hh - 18.0, {"w": 110.0, "h": 36.0}))
			k.ttl = 2.5
			spawnQ.append(k)
	if P.get("shoots") and mv != "turret":
		e.cool -= dt
		if e.cool <= 0.0 and seen and hyp(player.x - e.x, player.y - e.y) < 2200.0:
			shootAt(e, P.get("aim") != false)
			e.cool = clampf(num(P.get("rate"), 2.2), 0.4, 30.0)
	if mv == "turret":
		var near2 = hyp(player.x - e.x, player.y - e.y) < 2600.0 and seen
		if P.get("aim") != false and near2:
			e.s["aimA"] = atan2(player.y - e.y, player.x - e.x)
			e.s["facing"] = 1.0
		else:
			e.s["aimA"] = 0.0 if e.dir > 0.0 else PI
			e.s["facing"] = 1.0
		if near2 or P.get("aim") == false:
			e.cool -= dt
		e.s["charge"] = 1.0 - maxf(0.0, e.cool) / 0.5 if e.cool < 0.5 else 0.0
		if e.burstN > 0.0:
			e.burstT -= dt
			if e.burstT <= 0.0:
				shootAt(e, P.get("aim") != false and near2)
				e.burstN -= 1.0
				e.burstT = 0.14
		if e.cool <= 0.0:
			shootAt(e, P.get("aim") != false and near2)
			e.cool = clampf(num(P.get("rate"), 2.2), 0.4, 30.0)
			if N(P.get("burst")) > 1.0:
				e.burstN = rnd(N(P.get("burst"))) - 1.0
				e.burstT = 0.14
		if not e.m:
			return
	if e.m:
		if mv != "turret":
			e.s["facing"] = 1.0
		return
	e.px = e.x
	e.py = e.y
	var carry = func():
		var g = e.ground
		if g and g.alive:
			if g.mdx or g.mdy:
				e.x += g.mdx
				e.y += g.mdy
			var sf = g.p.get("surface")
			if sf == "beltR" or sf == "beltL":
				e.x += beltDir(g) * 320.0 * dt
	var fall = func():
		if side:
			e.vy = minf(2700.0, e.vy + 5600.0 * gmul * dt)
			moveY(e, e.vy * dt, false, false)
	var edge = func(): return side and e.grounded and not standing(e.x + e.dir * (e.hw + 8.0), e.y + e.hoy + e.hh + 14.0)
	var bounds = func(): return (e.x - e.hw) < 0.0 or (e.x + e.hw) > N(scene.get("w"))
	if mv == "patrol":
		carry.call()
		fall.call()
		var turn = T(moveX(e, e.dir * sp * dt, false))
		if not turn and edge.call():
			turn = true
			e.x = e.px
		var rg = N(P.get("range"))
		if (not turn and rg > 0.0) and ((e.x - e.bx) * e.dir) > rg:
			turn = true
		if not turn and bounds.call():
			turn = true
			e.x = e.px
		if turn:
			e.dir = -e.dir
	elif mv == "hop":
		carry.call()
		var was = e.grounded
		fall.call()
		if e.grounded:
			e.wait -= dt
			if e.wait <= 0.0:
				e.vy = -1750.0 * sqrt(gmul)
				e.wait = 0.8
				e.grounded = false
		elif moveX(e, e.dir * sp * dt, false) or bounds.call():
			e.dir = -e.dir
			e.x = clampf(e.x, e.hw, N(scene.get("w")) - e.hw)
		e.s["vy"] = 0.0 if e.grounded else e.vy
		if not side:
			e.wait -= dt
			if moveX(e, e.dir * sp * dt, false) or bounds.call():
				e.dir = -e.dir
	elif mv == "charge":
		carry.call()
		fall.call()
		var dx = player.x - e.x
		var sees = seen and absf(dx) < 950.0 and signf(dx) == e.dir and absf(player.y - e.y) < 170.0
		if e.st == 0.0:
			var turn = T(moveX(e, e.dir * sp * 0.5 * dt, false))
			if not turn and edge.call():
				turn = true
				e.x = e.px
			if not turn and bounds.call():
				turn = true
				e.x = e.px
			if turn:
				e.dir = -e.dir
			elif sees:
				e.st = 1.0
				e.tm = 0.45
		elif e.st == 1.0:
			e.tm -= dt
			if e.tm <= 0.0:
				e.st = 2.0
		elif e.st == 2.0:
			if moveX(e, e.dir * sp * 3.2 * dt, false) or edge.call() or bounds.call():
				e.x = e.px if edge.call() or bounds.call() else e.x
				e.st = 3.0
				e.tm = 0.7
				if settings.shake:
					shake = maxf(shake, 0.08)
		else:
			e.tm -= dt
			if e.tm <= 0.0:
				e.st = 0.0
		e.s["charge"] = 1.0 if e.st == 1.0 or e.st == 2.0 else 0.0
	elif mv == "fly":
		var rg = num(P.get("range"), 360.0)
		if moveX(e, e.dir * sp * dt, false) or ((e.x - e.bx) * e.dir) > rg or bounds.call():
			e.dir = -e.dir
		e.y = e.by + sin(tLevel * 2.4 + e.bx * 0.01) * 36.0
	elif mv == "chase" or mv == "swoop":
		var dx = player.x - e.x
		var dy = player.y - e.y
		var d = hyp(dx, dy)
		var k = 1.0
		var want = d < 1500.0 and sameRoom(e) if mv == "chase" else absf(dx) < 900.0 and dy > -60.0 and dy < 1000.0
		if not want or not seen:
			dx = e.bx - e.x
			dy = e.by - e.y
			d = hyp(dx, dy)
			k = 0.6
		if d > 4.0 and RU.get("tall") and not side:
			moveX(e, dx / d * sp * k * dt, false)
			moveY(e, dy / d * sp * k * dt, false, false)
			e.dir = 1.0 if dx > 0.0 else -1.0
		elif d > 4.0:
			e.x += dx / d * sp * k * dt
			e.y += dy / d * sp * k * dt
			if absf(dx) > 6.0:
				e.dir = 1.0 if dx > 0.0 else -1.0
	elif mv == "walker":
		carry.call()
		fall.call()
		var dx = player.x - e.x
		var sees = seen and absf(dx) < 1500.0 and absf(player.y - e.y) < 400.0
		if sees and absf(dx) > 30.0:
			e.dir = 1.0 if dx > 0.0 else -1.0
			if moveX(e, e.dir * sp * dt, false) or edge.call() or bounds.call():
				e.x = e.px
	elif mv == "jumper":
		carry.call()
		fall.call()
		var blocked = T(moveX(e, e.dir * sp * dt, false))
		var ax = e.x + e.dir * (e.hw + 8.0)
		var fy = e.y + e.hoy + e.hh
		var pit = e.grounded and not [14.0, 134.0, 254.0, 374.0].any(func(k): return standing(ax, fy + N(k)))
		if e.grounded:
			if blocked or pit:
				if e.tried:
					e.dir = -e.dir
					e.tried = false
				else:
					e.vy = -1900.0 * sqrt(gmul)
					e.grounded = false
					e.tried = true
			else:
				e.tried = false
		if bounds.call():
			e.dir = -e.dir
			e.x = e.px
	elif mv == "sine":
		var rg = num(P.get("range"), 600.0)
		if moveX(e, e.dir * sp * dt, false) or ((e.x - e.bx) * e.dir) > rg or bounds.call():
			e.dir = -e.dir
		e.y = e.by + sin(tLevel * 3.0 + e.bx * 0.01) * num(P.get("amp"), 240.0)
	elif mv == "circle":
		var r = num(P.get("range"), 300.0)
		var w = num(sp, 300.0) / r
		e.x = e.bx + cos(tLevel * w) * r
		e.y = e.by + sin(tLevel * w) * r
		e.dir = 1.0 if sin(tLevel * w) < 0.0 else -1.0
	elif mv == "dive":
		if not e.st:
			var d = num(hyp(player.x - e.x, player.y - e.y), 1.0)
			if seen and d < 1300.0:
				e.dvx = (player.x - e.x) / d
				e.dvy = (player.y - e.y) / d
				e.st = 1.0
				e.tm = 0.4
		elif e.tm > 0.0:
			e.tm -= dt
		else:
			e.x += e.dvx * sp * 2.2 * dt
			e.y += e.dvy * sp * 2.2 * dt
			e.dir = 1.0 if e.dvx > 0.0 else -1.0
			if standing(e.x, e.y) or e.x < -200.0 or e.x > (N(scene.get("w")) + 200.0) or e.y < -400.0 or e.y > (N(scene.get("h")) + 200.0):
				burst(e.x, e.y, e.o.get("color"), 10.0, 500.0)
				e.alive = false
		e.s["charge"] = 1.0 if e.st and e.tm > 0.0 else 0.0
	elif mv == "bomber":
		var rg = num(P.get("range"), 720.0)
		if moveX(e, e.dir * sp * dt, false) or ((e.x - e.bx) * e.dir) > rg or bounds.call():
			e.dir = -e.dir
		e.cool -= dt
		if e.cool <= 0.0 and seen and absf(player.x - e.x) < 110.0 and player.y > e.y:
			ebul.append(thing({"x": e.x, "y": e.y + e.hh, "vx": 0.0, "vy": 200.0, "g": 2400.0, "life": 4.0}))
			sfx("zap")
			e.cool = clampf(num(P.get("rate"), 1.2), 0.4, 30.0)
	elif mv == "shy":
		var dx = player.x - e.x
		var dy = player.y - e.y
		var d = hyp(dx, dy)
		var looked = signf(e.x - player.x) == player.facing
		e.s["shy"] = looked
		if (not looked and seen) and d < 1700.0 and d > 4.0:
			e.x += dx / d * sp * dt
			e.y += dy / d * sp * dt
			e.dir = 1.0 if dx > 0.0 else -1.0
	elif mv == "bounce":
		if not e.bvx:
			e.bvx = e.dir
			e.bvy = 1.0
		e.x += e.bvx * sp * dt
		e.y += e.bvy * sp * dt
		if standing(e.x + e.bvx * e.hw, e.y) or (e.x - e.hw) < 0.0 or (e.x + e.hw) > N(scene.get("w")):
			e.bvx = -e.bvx
			e.x += e.bvx * sp * dt * 2.0
		if standing(e.x, e.y + e.bvy * e.hh) or (e.y - e.hh) < 0.0 or (e.y + e.hh) > N(scene.get("h")):
			e.bvy = -e.bvy
			e.y += e.bvy * sp * dt * 2.0
		e.dir = e.bvx
	elif mv == "slam":
		if e.st == 0.0:
			if seen and absf(player.x - e.x) < (e.hw + 150.0) and player.y > e.y:
				e.st = 1.0
				e.vy = 0.0
		elif e.st == 1.0:
			e.vy = minf(3200.0, e.vy + 9000.0 * dt)
			moveY(e, e.vy * dt, false, false)
			if e.grounded or e.y > N(scene.get("h")):
				e.st = 2.0
				e.tm = 0.7
				if settings.shake:
					shake = maxf(shake, 0.12)
				sfx("stomp")
		elif e.st == 2.0:
			e.tm -= dt
			if e.tm <= 0.0:
				e.st = 3.0
		else:
			e.y -= num(sp, 300.0) * dt
			if e.y <= e.by:
				e.y = e.by
				e.st = 0.0
		e.s["charge"] = 1.0 if e.st == 1.0 else 0.0
	elif mv == "mimic":
		carry.call()
		fall.call()
		if absf(player.vx) > 30.0 and not player.gone:
			e.dir = -1.0 if player.vx > 0.0 else 1.0
			if moveX(e, (-player.vx) * (clampf(sp / 300.0, 0.2, 2.0) if sp > 0.0 else 1.0) * dt, false) or bounds.call():
				e.x = e.px
	elif mv == "rise":
		e.y -= sp * dt
		e.x = e.bx + sin(tLevel * 2.0 + e.by) * 40.0
		if e.y < (-e.hh):
			e.y = N(scene.get("h")) + e.hh
			e.py = e.y
	elif mv == "rain":
		e.y += sp * dt
		if e.y > (N(scene.get("h")) + e.hh):
			e.y = -e.hh
			e.py = e.y
	elif mv == "updown":
		if not e.vd:
			e.vd = 1.0
		var rg = num(P.get("range"), 360.0)
		e.y += e.vd * sp * dt
		if ((e.y - e.by) * e.vd) > rg or standing(e.x, e.y + e.vd * (e.hh + 4.0)):
			e.vd = -e.vd
			e.y = e.py
	elif mv == "stalk":
		var R0 = num(P.get("range"), 520.0)
		if e.stA == null:
			e.stA = atan2(e.y - player.y, e.x - player.x)
		e.stA = N(e.stA) + (sp / R0 * dt)
		var tx = player.x + cos(N(e.stA)) * R0 if seen else e.bx
		var ty = player.y + sin(N(e.stA)) * R0 * 0.8 if seen else e.by
		var dx = tx - e.x
		var dy = ty - e.y
		var d = hyp(dx, dy)
		if d > 4.0:
			var v = minf(d, sp * 1.6 * dt)
			e.x += dx / d * v
			e.y += dy / d * v
		e.dir = 1.0 if player.x > e.x else -1.0
	elif mv == "crawl":
		if not e.cn:
			e.cn = [0.0, 1.0]
			e.cr = minf(e.hw, e.hh)
			var i = 0.0
			while i < 60.0 and not standing(e.x, e.y + e.cr + 6.0):
				e.y += 8.0
				i += 1.0
		var n = e.cn
		var r = e.cr
		var t = [at(n, 1.0), -N(at(n, 0.0))] if e.dir > 0.0 else [-N(at(n, 1.0)), at(n, 0.0)]
		e.x += N(at(t, 0.0)) * sp * dt
		e.y += N(at(t, 1.0)) * sp * dt
		e.px = e.x
		e.py = e.y
		if standing(e.x + N(at(t, 0.0)) * (r + 4.0), e.y + N(at(t, 1.0)) * (r + 4.0)):
			e.cn = t
		elif not standing(e.x + N(at(n, 0.0)) * (r + 8.0), e.y + N(at(n, 1.0)) * (r + 8.0)):
			if e.lost:
				e.x += N(at(n, 0.0)) * r + N(at(t, 0.0)) * 2.0
				e.y += N(at(n, 1.0)) * r + N(at(t, 1.0)) * 2.0
				e.x += N(at(n, 0.0)) * 6.0
				e.y += N(at(n, 1.0)) * 6.0
				e.cn = [-N(at(t, 0.0)), -N(at(t, 1.0))]
				e.lost = false
			else:
				e.x += N(at(t, 0.0)) * r
				e.y += N(at(t, 1.0)) * r
				e.lost = true
		else:
			e.lost = false
		e.s["spin"] = (atan2(-N(at(e.cn, 0.0)), N(at(e.cn, 1.0))) * 180.0) / PI
	elif mv == "leap":
		carry.call()
		fall.call()
		var dx = player.x - e.x
		if e.grounded:
			e.lvx = 0.0
			e.wait -= dt
			if dx:
				e.dir = 1.0 if dx > 0.0 else -1.0
			e.s["charge"] = 1.0 if e.wait < 0.3 else 0.0
			if e.wait <= 0.0 and seen and absf(dx) < num(P.get("range"), 1100.0):
				e.vy = -1800.0 * sqrt(gmul)
				e.lvx = clampf(dx * 1.4, (-sp) * 3.0, sp * 3.0)
				e.wait = 1.1
				e.grounded = false
		elif moveX(e, e.lvx * dt, false) or bounds.call():
			e.x = clampf(e.x, e.hw, N(scene.get("w")) - e.hw)
			e.lvx = 0.0
	elif mv == "roll":
		carry.call()
		fall.call()
		e.rv = minf((e.rv if e.rv else sp) + sp * 0.8 * dt, sp * 4.0)
		if moveX(e, e.dir * e.rv * dt, false) or bounds.call():
			e.x = e.px if bounds.call() else e.x
			e.dir = -e.dir
			e.rv = sp
			if settings.shake:
				shake = maxf(shake, 0.06)
		e.s["spin"] = fmod(N(e.s.get("spin")) + e.dir * e.rv * dt * 0.7, 360.0)
	elif mv == "guard":
		carry.call()
		fall.call()
		var rg = num(P.get("range"), 480.0)
		var tx = clampf(player.x, e.bx - rg, e.bx + rg) if seen and absf(player.x - e.bx) < (rg * 2.5) else e.bx
		var dx = tx - e.x
		if absf(dx) > 8.0:
			e.dir = 1.0 if dx > 0.0 else -1.0
			if moveX(e, clampf(dx, (-sp) * dt, sp * dt), false) or edge.call() or bounds.call():
				e.x = e.px
	elif mv == "pop":
		var rg = num(P.get("range"), 200.0)
		var ph = fmod(tLevel + e.bx * 0.003, 4.5)
		var k = ph if ph < 1.0 else 1.0 if ph < 2.0 else 3.0 - ph if ph < 3.0 else 0.0
		e.y = e.by - rg * k
	elif mv == "flee":
		carry.call()
		fall.call()
		var dx = player.x - e.x
		if seen and absf(dx) < 900.0:
			e.dir = -1.0 if dx > 0.0 else 1.0
			if moveX(e, e.dir * sp * dt, false) or edge.call() or bounds.call():
				e.x = e.px
	elif mv == "ambush":
		var dx = player.x - e.x
		var dy = player.y - e.y
		var d = hyp(dx, dy)
		if (not e.st and seen) and d < num(P.get("range"), 600.0):
			e.st = 1.0
			sfx("pop")
			burst(e.x, e.y, e.o.get("color"), 8.0, 400.0)
		if e.st and seen and d > 4.0:
			e.x += dx / d * sp * dt
			e.y += dy / d * sp * dt
			e.dir = 1.0 if dx > 0.0 else -1.0
	elif mv == "blink":
		e.cool -= dt
		if e.cool <= 0.0 and seen:
			e.cool = clampf(num(P.get("rate"), 2.5), 0.6, 30.0)
			burst(e.x, e.y, e.o.get("color"), 8.0, 400.0)
			var a = dice() * TAU
			e.x = clampf(player.x + cos(a) * 420.0, e.hw, N(scene.get("w")) - e.hw)
			e.y = clampf(player.y - 60.0 - absf(sin(a)) * 300.0, e.hh, N(scene.get("h")) - e.hh)
			e.px = e.x
			e.py = e.y
			burst(e.x, e.y, e.o.get("color"), 8.0, 400.0)
			sfx("tele")
	if P.get("syncJump") and side:
		if mv == "still":
			carry.call()
			fall.call()
		if heroJump > 0.0 and e.grounded:
			e.vy = -1900.0 * sqrt(gmul)
			e.grounded = false
	if e.y > (N(scene.get("h")) + 800.0):
		e.alive = false
	e.s["facing"] = 1.0 if mv == "crawl" or mv == "roll" else e.dir


func rest(e, dt):
	e.px = e.x
	e.py = e.y
	if side and not rx(FLYERS, e.p.get("move") if e.p.get("move") else ""):
		e.vy = minf(2700.0, e.vy + 5600.0 * gmul * dt)
		moveY(e, e.vy * dt, false, false)


func bossPlan(e, dt):
	var n = 1.0
	for k in [2.0, 3.0, 4.0]:
		if N(e.p.get("ph" + S(k) + "At")) > 0.0 and e.hp <= ((e.hp0 * clampf(N(e.p.get("ph" + S(k) + "At")), 1.0, 99.0)) / 100.0):
			n = k
	if not e.ph:
		e.ph = 1.0
		e.pat0 = e.p.get("pat") if e.p.get("pat") else ""
		e.secs0 = num(e.p.get("patSecs"), 4.0)
		e.patT = 0.0
		e.patI = 0.0
	if n > e.ph:
		e.ph = n
		var q = "ph" + S(n)
		e.s["rage"] = true
		e.wakeT = 0.9
		e.hurtT = 0.9
		e.patT = 0.0
		e.patI = 0.0
		newMove(e, e.p.get(S(q) + "Move"))
		if N(e.p.get(S(q) + "Speed")) > 0.0:
			e.p["speed"] = N(e.p.get(S(q) + "Speed"))
		if N(e.p.get(S(q) + "Rate")) > 0.0:
			e.p["rate"] = N(e.p.get(S(q) + "Rate"))
			e.p["shoots"] = true
		if N(e.p.get(S(q) + "Ring")) > 0.0:
			e.p["ring"] = N(e.p.get(S(q) + "Ring"))
		e.p["pat"] = e.p.get(S(q) + "Pat") if e.p.get(S(q) + "Pat") else ""
		var call_ = e.p.get(S(q) + "Call")
		if call_ and call_ != "none":
			for d in [-1.0, 1.0]:
				var k = makeEnt(makeObject(call_, e.x + d * (e.hw + 150.0), e.y - 60.0))
				k.kid = true
				k.dir = d
				spawnQ.append(k)
		if e.p.get(S(q) + "Say"):
			e.saying = S(e.p.get(S(q) + "Say"))
			e.sayT = 3.2
		sfx("bossin")
		if settings.shake:
			shake = 0.4
		burst(e.x, e.y, "#ffb13b", 24.0, 900.0)
	if e.p.get("pat"):
		var L = S(S(e.p.get("pat"))).split(",")
		e.patT += dt
		if e.patT >= maxf(0.5, num(e.p.get("patSecs"), 4.0)):
			e.patT = 0.0
			e.patI = fmod(e.patI + 1.0, L.size())
			newMove(e, at(L, e.patI))
		elif e.patI == 0.0 and e.patT <= dt:
			newMove(e, at(L, 0.0))


## A boss in phases: each starts at a share of its health and can change how it moves, shoots and calls for help. A pattern goes through several moves in turn.
func newMove(e, m):
	if not m or m == e.p.get("move"):
		return
	e.p["move"] = m
	e.bx = e.x
	e.by = e.y
	e.st = 0.0
	e.tm = 0.0
	e.wait = 0.4
	e.vy = 0.0
	e.s["spin"] = 0.0
	e.s["sy"] = 1.0


## An adventure is split into screens, and nothing follows from one into the next
func sameRoom(e):
	return side or not RU.get("tall") or (floorf(e.x / vw) == floorf(player.x / vw) and floorf(e.y / vh) == floorf(player.y / vh))


func shootAt(e, aimed):
	var a = 0.0 if e.dir > 0.0 else PI
	if aimed:
		a = atan2(player.y - e.y, player.x - e.x)
	var n = clampf(rnd(num(e.p.get("fan"), 1.0)), 1.0, 9.0)
	var lob = T(e.p.get("lob"))
	var v = 700.0 if lob else 900.0
	for i in range(int(n)):
		var b2 = a + (i - (n - 1.0) / 2.0) * 0.28
		ebul.append(thing({"x": e.x + cos(b2) * e.hw, "y": e.y - e.h * 0.08 + sin(b2) * e.hh, "vx": cos(b2) * v, "vy": sin(b2) * v - (1100.0 if lob else 0.0), "g": 2400.0 if lob else 0.0, "life": 4.5, "seek": T(e.p.get("seek"))}))
	sfx("zap")


func foeTime():
	return (0.4 if slowT > 0.0 else 1.0) * (0.06 if RU.get("timeStill") and player.stillT > 0.08 and player.grounded else 1.0)


func stepSpawner(e, dt):
	e.kids = e.kids.filter(func(k): return k.alive)
	var near2 = hyp(player.x - e.x, player.y - e.y) < 2800.0
	if (not near2 or not active(e)) or e.kids.size() >= clampf(num(e.p.get("max"), 3.0), 1.0, 12.0) or frozenT > 0.0:
		e.s["charge"] = 0.0
		return
	e.cool -= dt
	e.s["charge"] = 1.0 if e.cool < 0.6 else 0.0
	if e.cool <= 0.0:
		e.cool = clampf(num(e.p.get("every"), 5.0), 1.0, 120.0)
		var kind = e.p.get("kind") if CAT_BY_ID.get(e.p.get("kind")) and CAT_BY_ID.get(e.p.get("kind")).role == "enemy" else "en-slime"
		var k = makeEnt(makeObject(kind, e.x, e.y - 10.0))
		k.dir = 1.0 if player.x > e.x else -1.0
		k.vy = -700.0
		e.kids.append(k)
		spawnQ.append(k)
		sfx("pop")
		burst(e.x, e.y, e.o.get("color2"), 6.0, 300.0)


func touches(dt, extra):
	var p = player
	if not extra:
		var now = {}
		for sw in switches:
			if not sw.alive:
				continue
			var mode = sw.p.get("mode") if sw.p.get("mode") else "hold"
			var was = sw.on
			var down = (not p.gone and not p.ghost) and ovl(p, sw)
			if not down:
				for q in mates:
					if not q.gone and ovl(q, sw):
						down = true
						break
			if mode == "heavy":
				down = false
			elif mode == "pound":
				down = p.poundHit > 0.0 if down else down
			elif mode == "near":
				down = (not p.gone and not p.ghost) and hyp(p.x - sw.x, p.y - sw.y) < num(sw.p.get("radius"), 360.0)
			elif mode == "use":
				var use = input.y < -0.5 if down else down
				down = not sw.useWas if use else use
				sw.useWas = use
			if not down and mode != "use":
				for cr in crates:
					if cr.alive and ovl(cr, sw):
						down = true
						break
			if not down and sw.p.get("foes"):
				for q in ents:
					if q.alive and q.role == "enemy" and not (q.dying > 0.0) and ovl(q, sw):
						down = true
						break
			if mode == "hold" or mode == "heavy" or mode == "near":
				sw.on = down
			elif mode == "shot":
				sw.on = sw.shotOn
			elif mode == "lit":
				sw.on = sw.lit
			elif mode == "clear":
				if not sw.on and down:
					sw.seen = true
				if sw.seen and not ents.any(func(q): return q.alive and q.role == "enemy" and not (q.dying > 0.0) and absf(q.x - sw.x) < sw.hw and absf(q.y - sw.y) < sw.hh):
					sw.on = true
			elif mode == "use":
				if down:
					sw.on = not sw.on
			elif mode == "charge":
				var n = clampf(num(sw.p.get("secs"), 2.0), 0.2, 60.0)
				if not sw.on:
					sw.chT = sw.chT + dt if down else maxf(0.0, sw.chT - dt * 2.0)
					sw.s["left"] = clampf(sw.chT / n, 0.0, 1.0)
					if sw.chT >= n:
						sw.on = true
			elif mode == "timer":
				if down and not sw.was:
					sw.left = clampf(num(sw.p.get("secs"), 5.0), 0.5, 120.0)
				if N(sw.left) > 0.0:
					sw.left = N(sw.left) - dt
				sw.on = N(sw.left) > 0.0
				sw.s["left"] = 1.0 - N(sw.left) / clampf(num(sw.p.get("secs"), 5.0), 0.5, 120.0) if sw.on else 0.0
			elif down and not sw.was:
				sw.on = not sw.on if mode == "toggle" else true
			sw.was = down
			sw.s["on"] = sw.on
			if sw.on != was:
				sfx("switch", sw.p.get("snd"))
				if sw.on:
					tally(sw)
			if sw.on:
				now[sw.p.get("channel") if sw.p.get("channel") else "A"] = true
		for k in coinChan.keys():
			if coinChan.get(k):
				now[k] = true
		chanOn = now
		for g in gates:
			if not g.alive:
				continue
			var need = rnd(N(g.p.get("need")))
			var open = enough(g.p.get("needCount"), "least", rnd(num(g.p.get("needN"), 1.0))) if g.p.get("needCount") and g.p.get("needCount") != "none" else coinsGot >= need if need > 0.0 else not ents.any(func(q): return q.alive and q.role == "enemy") if g.p.get("needFoes") else score >= N(g.p.get("needScore")) if N(g.p.get("needScore")) > 0.0 else fmod(tLevel, N(g.p.get("on")) + N(g.p.get("off"))) >= N(g.p.get("on")) if N(g.p.get("on")) > 0.0 and N(g.p.get("off")) > 0.0 else ((switches.filter(func(q): return q.alive and ((q.p.get("channel") if q.p.get("channel") else "A") == (g.p.get("channel") if g.p.get("channel") else "A"))).all(func(q): return q.on) and now.get(g.p.get("channel") if g.p.get("channel") else "A")) if g.p.get("all") else T(now.get(g.p.get("channel") if g.p.get("channel") else "A"))) != T(g.p.get("invert"))
			if g.p.get("latch") and g.wasOpen:
				open = true
			if open:
				g.wasOpen = true
			if open != g.open:
				g.open = open
				sfx("gate", g.p.get("snd"))
			g.s["open"] = clampf(N(g.s.get("open")) + (dt if open else -dt) * 4.0, 0.0, 1.0)
	if p.gone or p.ghost:
		return
	for e in live():
		if (not e.alive or e == p) or e.role == "player":
			continue
		var r = e.role
		if e.p.get("wireMode") and e.p.get("wire") and e.p.get("wire") != "none" and r != "crumble":
			var on = T(chanOn.get(e.p.get("wire")))
			e.gone = 1000000000.0 if (not on if e.p.get("wireMode") == "show" else on) else 0.0
		if e.p.get("ifCount") and e.p.get("ifCount") != "none" and r != "crumble":
			e.gone = 0.0 if enough(e.p.get("ifCount"), e.p.get("ifOp") if e.p.get("ifOp") else "least", rnd(num(e.p.get("ifN"), 1.0))) else 1000000000.0
		if N(e.gone) > 0.0 and r != "crumble":
			continue
		if e.ghosted or (r == "enemy" and (e.s.get("nap") or e.iceT > 0.0) and not (p.vy > 100.0 and side) and not (p.dashT > 0.0) and p.sz <= 1.0):
			continue
		if r == "shop" and e.inside and not ovl(p, e):
			e.inside = false
		if r == "none" or r == "field" or r == "solid" or r == "platform" or r == "ladder" or r == "water" or r == "fan" or r == "floor" or r == "gate" or r == "switch" or r == "crate" or r == "valve" or r == "breakable" or r == "spawner" or r == "music" or r == "sound":
			continue
		if r == "crumble":
			if e.crT > 0.0:
				e.crT -= dt
				e.s["shake"] = 1.0
				if e.crT <= 0.0:
					e.gone = num(clampf(N(e.p.get("back")), 0.0, 120.0), 1000000000.0)
					e.s["shake"] = 0.0
					burst(e.x, e.y, e.o.get("color"), 8.0, 300.0)
			elif N(e.gone) > 0.0:
				e.gone = N(e.gone) - dt
				if e.gone != null and N(e.gone) <= 0.0:
					if ovl(p, e):
						e.gone = 0.2
					else:
						e.gone = 0.0
						e.crT = 0.0
			e.s["gone"] = N(e.gone) > 0.0
			continue
		if r == "door" and N(e.p.get("toll")) > 0.0:
			if (p.x + p.hw + 14.0) > (e.x - e.hw) and (p.x - p.hw - 14.0) < (e.x + e.hw) and (p.y + p.hoy + p.hh + 14.0) > (e.y - e.hh) and (p.y + p.hoy - p.hh - 14.0) < (e.y + e.hh):
				var c0 = rnd(N(e.p.get("toll")))
				if score >= c0:
					score -= c0
					e.alive = false
					sfx("door", e.p.get("snd"))
					burst(e.x, e.y, e.o.get("color"), 14.0, 500.0)
					pop(e.x, e.y - e.hh, "-" + S(c0), "#ffc93c")
				elif hintT <= 0.0:
					say("Opens for " + S(c0) + " points. You have " + S(score))
			continue
		if r == "door":
			if keys > 0.0 and (p.x + p.hw + 14.0) > (e.x - e.hw) and (p.x - p.hw - 14.0) < (e.x + e.hw) and (p.y + p.hoy + p.hh + 14.0) > (e.y - e.hh) and (p.y + p.hoy - p.hh - 14.0) < (e.y + e.hh) and useKey(e.p.get("lock")):
				e.alive = false
				sfx("door", e.p.get("snd"))
				burst(e.x, e.y, e.o.get("color"), 14.0, 500.0)
			continue
		if r == "sign" and e.p.get("talk"):
			var was = e.s.get("near")
			e.s["near"] = absf(p.x - e.x) < (e.w / 2.0 + 170.0) and absf(p.y - e.y) < (e.h / 2.0 + 200.0)
			if e.s.get("near") and not was and e.p.get("auto") != "press" and not (e.p.get("onceOnly") and e.told):
				startTalk(e)
			elif side and e.s.get("near") and input.y < -0.5 and not e.useWas and p.grounded:
				startTalk(e)
			e.useWas = input.y < -0.5
			if not e.s.get("near"):
				e.useWas = true
			continue
		if r == "sign":
			var was = e.s.get("near")
			e.s["near"] = absf(p.x - e.x) < (e.w / 2.0 + 260.0) and absf(p.y - e.y) < (e.h / 2.0 + 300.0)
			if e.s.get("near") and not was:
				sfx("talk")
			if e.p.get("gift") and e.p.get("gift") != "none" and not e.gave and ovl(p, e):
				e.gave = true
				give(e.p.get("gift"), e)
			continue
		if r == "enemy" and e.dying > 0.0:
			continue
		if r == "coin":
			var dx = e.x - p.x
			var near2 = absf(dx) < 1700.0 and absf(e.y - p.y) < 1200.0
			if N(e.p.get("vanish")) > 0.0 and not (e.ttl > 0.0) and near2:
				e.ttl = N(e.p.get("vanish"))
			if e.ttl > 0.0:
				e.s["blink"] = e.ttl < 1.5 and fmod(floorf(e.ttl * 10.0), 2.0) == 0.0
			if e.p.get("flee") and near2 and absf(dx) < 520.0:
				e.px = e.x
				e.py = e.y
				moveX(e, signf(num(dx, 1.0)) * 560.0 * dt, false)
				e.x = clampf(e.x, e.hw, N(scene.get("w")) - e.hw)
		if r == "hazard":
			if N(e.p.get("follow")) > 0.0 and absf(p.x - e.x) < 1900.0:
				var v = N(e.p.get("follow")) * dt
				e.px = e.x
				e.py = e.y
				e.x += clampf(p.x - e.x, -v, v)
				if not side:
					e.y += clampf(p.y - e.y, -v, v)
			if e.p.get("mine"):
				var d = hyp(p.x - e.x, p.y - e.y)
				if not e.fuse and d < 320.0:
					e.fuse = 0.7
					e.s["fuse"] = 1.0
					sfx("tick")
				if e.fuse > 0.0:
					e.fuse -= dt
					if e.fuse <= 0.0 or ovl(p, e):
						e.alive = false
						sfx("boom")
						burst(e.x, e.y, "#ffb13b", 26.0, 1100.0)
						if settings.shake:
							shake = 0.3
						if hyp(p.x - e.x, p.y - e.y) < 340.0:
							hurt(false, e.x, e.y)
				continue
			if e.p.get("drop"):
				if (not e.falling and absf(p.x - e.x) < (e.hw + 70.0)) and p.y > e.y and (p.y - e.y) < 1500.0:
					e.falling = true
					e.vy = 0.0
					e.wob = 0.28
				if e.falling:
					if e.wob > 0.0:
						e.wob -= dt
						e.s["spin"] = sin(tLevel * 60.0) * 5.0
					else:
						e.s["spin"] = 0.0
						e.vy = minf(3000.0, e.vy + 5600.0 * dt)
						e.px = e.x
						e.py = e.y
						e.y += e.vy * dt
						if standing(e.x, e.y + e.hh) or e.y > (N(scene.get("h")) + 400.0):
							e.alive = false
							burst(e.x, e.y, e.o.get("color"), 8.0, 400.0)
							sfx("break")
			if not hazardOn(e):
				continue
		if not ovl(p, e):
			continue
		if r == "coin" and N(e.p.get("seq")) > 0.0:
			var next = 1000000000.0
			for q in ents:
				if q.alive and q.role == "coin" and N(q.p.get("seq")) > 0.0:
					next = minf(next, N(q.p.get("seq")))
			if N(e.p.get("seq")) > next:
				if hintT <= 0.0:
					say("Number " + S(next) + " comes first")
				continue
		if r == "coin" and e.p.get("trigger") and e.p.get("trigger") != "none" and not ents.any(func(q): return q != e and q.alive and q.role == "coin" and q.p.get("trigger") == e.p.get("trigger")):
			coinChan[e.p.get("trigger")] = true
			sfx("switch")
			pop(e.x, e.y - 90.0, "Channel " + S(e.p.get("trigger")) + " is on", "#7be3ff")
		if r == "coin" or r == "life" or r == "key" or r == "powerup":
			tally(e)
		if r == "coin":
			e.alive = false
			coinsGot += 1.0
			if not p.p.get("kit") or not e.p.get("count"):
				purse += 1.0
			coinPop = 0.25
			hungerT = 0.0
			if N(RU.get("heartEvery")) > 0.0 and fmod(coinsGot, rnd(N(RU.get("heartEvery")))) == 0.0 and (lives != null and N(lives) < 9.0):
				lives = N(lives) + 1.0
				pop(p.x, p.y - 120.0, "+1 heart", "#ff8da3")
			if N(RU.get("coinTime")) > 0.0 and scene.get("timeLimit"):
				timeLeft = N(timeLeft) + N(RU.get("coinTime"))
			combo = minf(5.0, combo + 1.0) if comboT > 0.0 else 1.0
			comboT = 1.0
			addScore(rnd(N(e.p.get("points"))) * (2.0 if has("lucky") else 1.0) * (combo if RU.get("coinCombo") else 1.0), e.x, e.y - 30.0)
			sfx("coin", e.p.get("snd"))
			burst(e.x, e.y, e.o.get("color"), 6.0, 420.0)
		elif r == "life":
			e.alive = false
			lives = minf(topHearts() if p.p.get("kit") else 9.0, N(lives) + 1.0)
			sfx("life", e.p.get("snd"))
			burst(e.x, e.y, e.o.get("color"), 8.0, 420.0)
			pop(e.x, e.y - 30.0, "+1 heart", "#ff8da3")
		elif r == "key":
			e.alive = false
			keys += 1.0
			var kc = e.p.get("lock") if e.p.get("lock") and e.p.get("lock") != "any" else ""
			keyBag[kc] = N(keyBag.get(kc)) + 1.0
			sfx("key", e.p.get("snd"))
			burst(e.x, e.y, e.o.get("color"), 8.0, 420.0)
		elif r == "powerup":
			e.alive = false
			sfx("power", e.p.get("snd"))
			burst(e.x, e.y, e.o.get("color"), 14.0, 620.0)
			if N(e.p.get("respawn")) > 0.0:
				e.backT = N(e.p.get("respawn"))
			givePower(e.p.get("kind"), clampf(num(e.p.get("secs"), 8.0), 1.0, 120.0), e)
		elif r == "hazard":
			var lava = e.o.get("a") == "lv-lava" or e.p.get("lava")
			if p.starT > 0.0 and not e.p.get("fill") and not lava:
				continue
			if lava and has("fireproof"):
				continue
			if (e.o.get("a") == "lv-spikes" or e.p.get("spiky")) and has("spikeproof"):
				continue
			hurt(lava or e.p.get("fill"), e.x, e.y, 2.0 if lava else 0.0)
		elif r == "enemy":
			if p.starT > 0.0 or p.sz > 1.0:
				killEnemy(e)
				addScore(50.0, e.x, e.y)
				continue
			if p.dashT > 0.0:
				if hitEnemy(e, 1.0) and e.dying > 0.0:
					addScore(50.0, e.x, e.y)
				continue
			var stomp = side and (e.p.get("stomp") != false or has("heavyBoots")) and p.vy > 100.0 and (p.py + p.hoy + p.hh) <= (e.y + e.hoy - e.hh + e.hh * 0.9)
			if stomp and e.p.get("trampoline"):
				p.vy = (-jumpV().v0) * 1.7
				p.jumping = false
				p.grounded = false
				p.pounding = false
				p.airDash = true
				e.s["squash"] = 1.0
				sfx("spring")
				continue
			if stomp:
				if hitEnemy(e, (2.0 if p.pounding else 1.0) * maxf(1.0, rnd(num(p.p.get("power"), 1.0)))) and e.dying > 0.0:
					p.combo += 1.0
					addScore(50.0 * minf(8.0, p.combo), e.x, e.y - e.hh)
					if p.combo > 1.0:
						pop(p.x, p.y - 120.0, "Combo ×" + S(p.combo), "#7be3ff")
				p.vy = (-jumpV().v0) * (1.4 if has("highBounce") else 0.85 if input.jumpHeld else 0.6)
				p.jumping = false
				p.grounded = false
				p.pounding = false
				p.airDash = true
			elif frozenT > 0.0 or e.iceT > 0.0 or e.s.get("nap"):
				continue
			elif e.p.get("grab"):
				if p.inv > 0.0 or p.grabT > 0.0:
					continue
				p.grabT = 1.6
				p.grabE = e
				e.stunT = 1.9
				p.jumping = false
				p.dashT = 0.0
				sfx("hurt")
				pop(p.x, p.y - 140.0, "Held! Press jump", "#ff8a3c")
			elif e.p.get("thief"):
				if p.inv > 0.0:
					continue
				var got = minf(score, 50.0)
				score -= got
				p.inv = 1.2
				p.kb = 0.15
				p.vx = (-1.0 if p.x < e.x else 1.0) * 500.0
				pop(p.x, p.y - 120.0, "-" + S(got) + " points" if got else "Nothing to steal", "#ff8a3c")
				sfx("hurt")
			else:
				if e.p.get("chill") and not (p.inv > 0.0):
					p.buff["chill"] = 3.0
				if has("thorns"):
					hitEnemy(e, 1.0)
				hurt(false, e.x, e.y, 1.0)
		elif r == "spring":
			if (not side or p.vy >= 0.0) or e.p.get("radial") or fmod(N(e.o.get("rot")), 360.0) != 0.0:
				if e.cd > 0.0:
					continue
				var pw = clampf(num(e.p.get("power"), 1.7), 0.3, 6.0)
				var v0 = jumpV().v0
				var ax = 0.0
				var ay = -1.0
				if e.p.get("radial"):
					var d = num(hyp(p.x - e.x, p.y - e.y), 1.0)
					ax = (p.x - e.x) / d
					ay = (p.y - e.y) / d
				else:
					var rr2 = ((N(e.o.get("rot")) + (180.0 if e.o.get("flip") else 0.0)) * PI) / 180.0
					ax = sin(rr2)
					ay = -cos(rr2)
				if side:
					p.vy = ay * v0 * pw
					if absf(ax) > 0.2:
						p.vx = ax * v0 * pw
						p.kb = 0.22
					p.jumping = false
					p.grounded = false
					p.sinceGround = 9.0
					p.pounding = false
					p.airDash = true
				else:
					if not e.p.get("radial") and not (e.o.get("rot") or e.o.get("flip")):
						ax = cos(p.aimA)
						ay = sin(p.aimA)
					p.vx = (ax * 2400.0 * pw) / 1.7
					p.vy = (ay * 2400.0 * pw) / 1.7
					p.kb = 0.18
				e.cd = 0.15
				e.s["squash"] = 1.0
				sfx("spring", e.p.get("snd"))
		elif r == "checkpoint":
			if not e.s.get("on"):
				tally(e)
				if e.p.get("heal"):
					lives = maxf(N(lives), N(project.get("lives")))
				for o in ents:
					if o.role == "checkpoint":
						o.s["on"] = false
				e.s["on"] = true
				respawn = thing({"x": e.x, "y": e.y + e.h / 2.0 - p.hh - p.hoy - 2.0})
				sfx("check", e.p.get("snd"))
				burst(e.x, e.y - e.h / 2.0, e.o.get("color2"), 8.0, 420.0)
				pop(e.x, e.y - e.h / 2.0 - 30.0, "Checkpoint", e.o.get("color2"))
		elif r == "teleport":
			if p.tpCool > 0.0 or e.p.get("exit") or not active(e) or (e.p.get("enter") and not (input.y < -0.5)):
				continue
			var list = zones.get("tele").filter(func(t): return t.alive and ((t.p.get("channel") if t.p.get("channel") else "A") == (e.p.get("channel") if e.p.get("channel") else "A")))
			var others = list.filter(func(t): return t != e)
			var to = at(others, floorf(dice() * others.size())) if e.p.get("random") and others.size() else at(list, fmod(list.find(e) + 1.0, list.size()))
			if to and to != e:
				burst(p.x, p.y, CH.get(e.p.get("channel")) if CH.get(e.p.get("channel")) else CH.get("A"), 14.0, 600.0)
				p.x = to.x
				p.y = to.y + to.h / 2.0 - p.hh - p.hoy - 2.0 if side else to.y
				if not side and to.p.get("out"):
					var o9 = to.p.get("out")
					if o9 == "down":
						p.y = to.y + to.hh + p.hh + 14.0 - p.hoy
					elif o9 == "up":
						p.y = to.y - to.hh - p.hh - 14.0 - p.hoy
					elif o9 == "left":
						p.x = to.x - to.hw - p.hw - 14.0
					elif o9 == "right":
						p.x = to.x + to.hw + p.hw + 14.0
					if to.p.get("out") == "up" or to.p.get("out") == "down":
						p.aimA = (-PI) / 2.0 if to.p.get("out") == "up" else PI / 2.0
					if kitOn():
						respawn = thing({"x": p.x, "y": p.y})
				p.px = p.x
				p.py = p.y
				if not e.p.get("keep"):
					p.vy = 0.0
				else:
					p.kb = maxf(p.kb, 0.25)
				p.tpCool = 1.0
				sfx("tele", e.p.get("snd"))
				burst(p.x, p.y, CH.get(e.p.get("channel")) if CH.get(e.p.get("channel")) else CH.get("A"), 14.0, 600.0)
				if absf(p.x - camX - vw / 2.0) > (vw * 0.7) or absf(p.y - N(camY) - vh / 2.0) > (vh * 0.7):
					iris = 0.6
					updateCamera(0.0, true)
		elif r == "chest":
			if e.opened:
				continue
			if not e.p.get("locked") or useKey(e.p.get("lock")):
				tally(e)
				e.opened = true
				e.s["on"] = true
				e.s["squash"] = 1.0
				var n = clampf(rnd(5.0 if N(e.p.get("coins")) == null else N(e.p.get("coins"))), 0.0, 99.0)
				if n:
					addScore(n * 10.0, e.x, e.y - 60.0)
				if e.p.get("gives") and e.p.get("gives") != "none":
					give(e.p.get("gives"), e)
				sfx("power", e.p.get("snd"))
				burst(e.x, e.y, "#ffc93c", 16.0, 700.0)
			elif hintT <= 0.0:
				say("Locked. Find a key.")
		elif r == "shop":
			if e.inside:
				continue
			e.inside = true
			var cost = rnd(num(e.p.get("cost"), 50.0))
			if score >= cost:
				score -= cost
				give(e.p.get("gives") if e.p.get("gives") else "heart", e)
				pop(e.x, e.y - e.hh - 90.0, "-" + S(cost), "#ffc93c")
				sfx("power")
			else:
				say("Costs " + S(cost) + " points. You have " + S(score))
		elif r == "cannon":
			if e.cd > 0.0 or p.inCannon:
				continue
			p.inCannon = e
			e.load = clampf(num(e.p.get("delay"), 0.6), 0.1, 5.0)
			p.vy = 0.0
			p.vx = p.vy
			p.dashT = 0.0
			p.pounding = false
			p.climb = false
			sfx("pop")
		elif r == "goal":
			var foes = ents.filter(func(q): return q.alive and q.role == "enemy" and not (q.dying > 0.0)).size() if e.p.get("needFoes") else 0.0
			var needS = rnd(N(e.p.get("needScore")))
			var needK = rnd(N(e.p.get("needKeys")))
			if needK > 0.0 and keys < needK:
				if hintT <= 0.0:
					say("Bring " + S(needK) + S(" key" if needK == 1.0 else " keys") + ". You have " + S(keys))
			elif e.p.get("needAll") and coinsGot < coinsTotal:
				if hintT <= 0.0:
					say("Collect everything first: " + S(coinsTotal - coinsGot) + " left")
			elif e.p.get("needChan") and e.p.get("needChan") != "none" and not chanOn.get(e.p.get("needChan")):
				if hintT <= 0.0:
					say("Not open yet: find the switch")
			elif foes > 0.0:
				if hintT <= 0.0:
					say("Defeat every enemy first: " + S(foes) + " left")
			elif e.p.get("needCount") and e.p.get("needCount") != "none" and not enough(e.p.get("needCount"), "least", rnd(num(e.p.get("needN"), 1.0))):
				if hintT <= 0.0:
					var q = counterOf(e.p.get("needCount"))
					say(S(q.name if q else "Not yet") + ": " + S(N(count.get(e.p.get("needCount")))) + " of " + S(rnd(num(e.p.get("needN"), 1.0))))
			elif needS > 0.0 and score < needS:
				if hintT <= 0.0:
					say("Score " + S(needS) + " to finish. You have " + S(score))
			else:
				tally(e)
				secretOut = T(e.p.get("secret"))
				finishLevel(e.x, e.y, rnd(N(e.p.get("toLevel"))))


## A plain lock takes any key; a coloured lock only its own
func useKey(lock):
	var want = lock if lock and lock != "any" else ""
	var bag = want if want else "" if N(keyBag.get("")) > 0.0 else find_in(keyBag.keys(), func(k): return N(keyBag.get(k)) > 0.0)
	if bag == null or not (N(keyBag.get(bag)) > 0.0) or keys <= 0.0:
		return false
	keyBag[bag] = N(keyBag.get(bag)) - 1.0
	keys -= 1.0
	return true


func hazardOn(e):
	var on = N(e.p.get("on"))
	var off = N(e.p.get("off"))
	if on <= 0.0 or off <= 0.0:
		e.s["off"] = false
		return true
	var ph = fmod(tLevel, on + off)
	e.s["off"] = ph >= on
	e.s["warn"] = ph >= (on + off - 0.45)
	return ph < on


func givePower(k, secs, e):
	var p = player
	if k == "mystery":
		var l = ["shield", "speed", "star", "feather", "heal", "ghost", "spread", "wings", "slow", "coins", "jump", "dizzy", "heavy"]
		k = at(l, floorf(dice() * l.size()))
	lastPower = k
	if kitGive(k, e):
		return
	if k == "shield":
		p.shield = true
	elif k == "speed":
		p.speedT = secs
	elif k == "magnet":
		p.magnetT = secs
	elif k == "star":
		p.starT = secs
	elif k == "feather":
		p.featherT = secs
	elif k == "blaster":
		p.blasterT = secs
	elif k == "jet":
		p.jetT = secs
	elif k == "freeze":
		frozenT = secs
	elif k == "double":
		doubleT = secs
	elif k == "time":
		if scene.get("timeLimit"):
			timeLeft = N(timeLeft) + secs
		else:
			addScore(100.0, e.x, e.y)
	elif k == "heal":
		lives = maxf(N(lives), N(project.get("lives")))
	elif k == "slow":
		slowT = secs
	elif k == "nuke":
		if settings.shake:
			shake = 0.3
		sfx("boom")
		for q in ents:
			if q.alive and q.role == "enemy" and not (q.dying > 0.0) and absf(q.x - p.x) < (vw * 0.6) and absf(q.y - p.y) < (vh * 0.7):
				killEnemy(q)
				addScore(50.0, q.x, q.y)
	elif k == "coins":
		for i in range(8):
			var q = makeEnt(makeObject("it-coin", clampf(p.x + (i - 3.5) * 110.0, 60.0, N(scene.get("w")) - 60.0), p.y - 240.0 - sin(i / 7.0 * PI) * 160.0))
			spawnQ.append(q)
		coinsTotal += 8.0
	elif k == "jump":
		p.bonusJumps += 1.0
		p.airJumps += 1.0
	elif k == "save":
		respawn = thing({"x": p.x, "y": p.y})
	elif k == "forward":
		var best = null
		for q in ents:
			if q.alive and q.role == "checkpoint" and not q.s.get("on") and q.x > (p.x + 60.0) and (not best or q.x < best.x):
				best = q
		if best:
			p.px = best.x
			p.x = p.px
			p.py = best.y + best.h / 2.0 - p.hh - p.hoy - 2.0
			p.y = p.py
			p.vy = 0.0
			p.vx = p.vy
			iris = 0.6
			sfx("tele")
			updateCamera(0.0, true)
		else:
			addScore(100.0, e.x, e.y)
	elif k == "midas":
		for q in ents:
			if q.alive and q.role == "enemy" and not (q.dying > 0.0) and not q.p.get("boss") and absf(q.x - p.x) < (vw * 0.6) and absf(q.y - p.y) < (vh * 0.7):
				q.alive = false
				burst(q.x, q.y, "#ffc93c", 12.0, 600.0)
				kills += 1.0
				spawnQ.append(makeEnt(makeObject("it-coin", q.x, q.y)))
				coinsTotal += 1.0
	elif k == "tiny" or k == "giant":
		p.buff["tiny"] = 0.0
		p.buff["giant"] = 0.0
		p.buff[k] = secs
	elif PNAME.has(k):
		p.buff[k] = secs
		if WEAP.find(k) >= 0.0 or k == "bomb":
			pass
	pop(e.x, e.y - 40.0, "+" + S(secs) + " seconds" if k == "time" else PNAME.get(k) if PNAME.get(k) else "Power", e.o.get("color"))


func finishLevel(x, y, to = null):
	jumpTo = N(to) - 1.0 if N(to) > 0.0 and N(to) <= project.get("scenes").size() and (N(to) - 1.0) != sceneIx else -1.0
	ending = 1.1
	endKind = "won" if jumpTo < 0.0 and nextIx(sceneIx) >= project.get("scenes").size() else "done"
	audio_stopMusic()
	sfx("win")
	burst(x, y, project.get("accent"), 26.0, 900.0)
	burst(player.x, player.y, "#ffffff", 12.0, 700.0)
	addScore(100.0, x, y)
	if N(RU.get("timeBonus")) > 0.0 and N(scene.get("timeLimit")) > 0.0 and N(timeLeft) > 0.0:
		var n = rnd(N(timeLeft) * N(RU.get("timeBonus")))
		addScore(n)
		pop(player.x, player.y - 410.0, "Time left +" + S(n), "#ffe08a")
	if N(RU.get("par")) > 0.0 and levelTime <= N(RU.get("par")):
		addScore(500.0)
		pop(player.x, player.y - 200.0, "Under par +500", "#ffd23f")
	if RU.get("bonusAll") and coinsTotal > 0.0 and coinsGot >= coinsTotal:
		addScore(300.0)
		pop(player.x, player.y - 270.0, "Perfect +300", "#7be3ff")
	if RU.get("bonusNoHit") and hits == 0.0:
		addScore(300.0)
		pop(player.x, player.y - 340.0, "No hits +300", "#57c27a")


## What happens when the player touches things
func nextIx(i):
	var j = i + 1.0
	while j < project.get("scenes").size() and onlySecret(j):
		j += 1.0
	return j


func rulesStep(dt):
	var p = player
	for i in range(int(bombs.size() - 1.0), 0 - 1, -1):
		var b = at(bombs, i)
		b.t -= dt
		if b.t <= 0.0:
			bombs.remove_at(int(i))
			if b.e:
				b.e.alive = false
			explode(b.x, b.y, 340.0, b.e or b.bad)
	if RU.get("winCount") and RU.get("winCount") != "none" and enough(RU.get("winCount"), "least", rnd(num(RU.get("winN"), 1.0))):
		return finishLevel(p.x, p.y)
	if N(RU.get("survive")) > 0.0 and levelTime >= N(RU.get("survive")):
		return finishLevel(p.x, p.y)
	if N(RU.get("goalScore")) > 0.0 and (score - score0) >= N(RU.get("goalScore")):
		return finishLevel(p.x, p.y)
	if N(RU.get("goalCoins")) > 0.0 and coinsGot >= N(RU.get("goalCoins")):
		return finishLevel(p.x, p.y)
	if RU.get("clearFoes") and foes0 > 0.0 and not ents.any(func(e): return e.alive and e.role == "enemy"):
		return finishLevel(p.x, p.y)
	if N(RU.get("goalKills")) > 0.0 and kills >= N(RU.get("goalKills")):
		return finishLevel(p.x, p.y)
	if N(RU.get("goalFar")) > 0.0 and p.x >= (N(RU.get("goalFar")) * TILE):
		return finishLevel(p.x, p.y)
	if RU.get("goalSwitches") and switches.size() and switches.all(func(q): return q.on):
		return finishLevel(p.x, p.y)
	if RU.get("goalBreak") and brk0 > 0.0 and not ents.any(func(q): return q.alive and q.role == "breakable"):
		return finishLevel(p.x, p.y)
	if N(RU.get("hotFloor")) > 0.0 and side:
		if p.grounded and not p.climb and not p.inWater:
			floorT += dt
			p.s["shake"] = 1.0 if floorT > (N(RU.get("hotFloor")) * 0.6) else 0.0
			if floorT >= N(RU.get("hotFloor")):
				floorT = 0.0
				hurt(false, p.x - p.facing * 50.0, p.y)
				say("The floor is hot: keep jumping")
		else:
			floorT = 0.0
			p.s["shake"] = 0.0
	if N(RU.get("arrivals")) > 0.0:
		arriveT += dt
		if arriveT >= N(RU.get("arrivals")):
			arriveT = 0.0
			arrived = arrived.filter(func(q): return q.alive)
			if arrived.size() < 8.0:
				var kinds = scene.get("objects").filter(func(q): return q.role == "enemy").map(func(q): return q.a)
				var id = at(kinds, floorf(dice() * kinds.size())) if kinds.size() else "en-slime" if side else "en-ghost"
				var sd = -1.0 if dice() < 0.5 else 1.0
				var k = makeEnt(makeObject(id, clampf(p.x + sd * 1000.0, 80.0, N(scene.get("w")) - 80.0), maxf(60.0, N(camY) + 80.0) if side else clampf(p.y + (dice() - 0.5) * 900.0, 80.0, N(scene.get("h")) - 80.0)))
				k.dir = 1.0 if p.x > k.x else -1.0
				if not side:
					k.p["move"] = "chase"
					k.p["speed"] = 240.0
				arrived.append(k)
				spawnQ.append(k)
				burst(k.x, k.y, "#ffffff", 8.0, 400.0)
				sfx("pop")
	if N(RU.get("gifts")) > 0.0:
		giftT += dt
		if giftT >= N(RU.get("gifts")):
			giftT = 0.0
			var l = ["pu-shield", "pu-boots", "pu-magnet", "pu-power", "pu-feather", "pu-double", "pu-heal", "pu-slow"]
			var k = makeEnt(makeObject(at(l, floorf(dice() * l.size())), clampf(p.x + p.facing * 420.0, 80.0, N(scene.get("w")) - 80.0), maxf(60.0, N(camY) + 60.0) if side else clampf(p.y - 200.0, 80.0, N(scene.get("h")) - 80.0)))
			k.dropIn = side
			k.ttl = 14.0
			spawnQ.append(k)
			sfx("pop")
	if floodE and tLevel > 2.0 and floodE.top > 240.0:
		floodE.top -= N(RU.get("flood")) * dt
		var hh = N(scene.get("h")) + 160.0 - floodE.top
		floodE.h = hh
		floodE.o["h"] = floodE.h
		floodE.hh = hh / 2.0
		floodE.by = floodE.top + hh / 2.0
		floodE.py = floodE.by
		floodE.y = floodE.py
		floodE.hoy = 0.0
	if comboT > 0.0:
		comboT -= dt
	for i in range(int(chainQ.size() - 1.0), 0 - 1, -1):
		var q = at(chainQ, i)
		q.t -= dt
		if q.t <= 0.0:
			chainQ.remove_at(int(i))
			breakBlock(q.b, true)
	if N(RU.get("quake")) > 0.0:
		quakeT += dt
		if quakeT >= N(RU.get("quake")):
			quakeT = 0.0
			if settings.shake:
				shake = 0.4
			sfx("boom")
			rumble(250.0, 0.8)
			if side and p.grounded:
				p.vy = -1300.0
				p.grounded = false
				p.sinceGround = 9.0
				p.jumping = false
	if N(RU.get("meteor")) > 0.0 and side:
		meteorT += dt
		if meteorT >= N(RU.get("meteor")):
			meteorT = 0.0
			var k = makeEnt(makeObject("sc-meteor", clampf(p.x + (dice() - 0.5) * 1200.0, 80.0, N(scene.get("w")) - 80.0), N(camY) - 90.0, {"role": "hazard", "w": 130.0, "h": 110.0, "rot": -40.0, "p": {"drop": true}}))
			k.falling = true
			k.vy = 500.0
			spawnQ.append(k)
	if N(RU.get("scoreDrain")) > 0.0 and score > 0.0:
		drainT += dt * N(RU.get("scoreDrain"))
		if drainT >= 1.0:
			var n = floorf(drainT)
			drainT -= n
			score = maxf(0.0, score - n)
	if N(RU.get("hunger")) > 0.0:
		hungerT += dt
		if hungerT >= N(RU.get("hunger")):
			hungerT = 0.0
			say("Hungry! Collect something")
			hurt(false, p.x - p.facing * 50.0, p.y)
	if N(RU.get("rise")) > 0.0 and side:
		if tLevel > 2.0:
			riseY -= N(RU.get("rise")) * dt
		if (p.y + p.hoy + p.hh) > (riseY + 20.0):
			hurt(true, p.x)
			riseY = maxf(riseY, respawn.y + 1000.0)


func sayStep(dt):
	for e in ents:
		if e.sayT > 0.0:
			e.sayT -= dt
			e.sayA += dt
		if (not e.p.get("says") or not e.alive) or N(e.gone) > 0.0 or e.dying > 0.0:
			continue
		if e.sayOn:
			e.sayC -= dt
			if e.sayC <= 0.0:
				e.sayI += 1.0
				if e.sayI >= S(S(e.p.get("says"))).split("\n\n").size():
					e.sayOn = false
					e.sayDone = true
				else:
					sayLine(e)
		var r = num(e.p.get("sayNear"), 4.0) * TILE
		var near9 = absf(player.x - e.x) < (e.w / 2.0 + player.hw) and absf(player.y - e.y) < (e.h / 2.0 + player.hh) if e.p.get("spot") else absf(player.x - e.x) < r and absf(player.y - e.y) < (r * 0.8)
		if near9 and not e.sayIn and not e.sayOn and not (e.sayDone and e.p.get("sayOnce")) and not ending:
			e.sayOn = true
			e.sayI = 0.0
			sayLine(e)
		e.sayIn = near9


func sayLine(e):
	var L = S(S(e.p.get("says"))).split("\n\n")
	var line = S(at(L, e.sayI))
	var w = sayTo(e)
	w.saying = line
	w.sayB = e.p.get("bub") if e.p.get("bub") else ""
	w.sayT = clampf(1.3 + S(line).split("").size() * 0.055, 1.6, 9.0) * clampf(num(e.p.get("sayTime"), 1.0), 0.3, 4.0)
	w.sayA = 0.0
	e.sayC = w.sayT + 0.12
	sfx("say")


## Words over a piece when the hero comes near. A speech spot lets somebody else say them: the hero, the nearest enemy, the nearest person or one piece by name.
func sayTo(e):
	var who = (e.p.get("who") if e.p.get("who") else "here") if e.p.get("says") else "here"
	if not e.p.get("spot") or who == "here":
		return e
	if who == "hero":
		return player
	var best = null
	var far = 1000000000.0
	for q in ents:
		if (not q.alive or q == e) or q == player:
			continue
		var fit = q.role == "enemy" and not (q.dying > 0.0) if who == "foe" else q.role == "sign" if who == "person" else q.o.get("id") == who
		if not fit:
			continue
		var d = absf(q.x - e.x) + absf(q.y - e.y)
		if d < far:
			far = d
			best = q
	return best if best else e


func stepShots(dt):
	for i in range(int(shots.size() - 1.0), 0 - 1, -1):
		var s = at(shots, i)
		var p = player
		if s.lob:
			s.vy += 2600.0 * dt
		if s.home:
			var best = null
			var bd = 1000.0
			for e in ents:
				if e.alive and e.role == "enemy" and not (e.dying > 0.0):
					var d = hyp(e.x - s.x, e.y - s.y)
					if d < bd:
						bd = d
						best = e
			if best:
				var k = minf(1.0, 9.0 * dt)
				s.vx += ((best.x - s.x) / bd * 2500.0 - s.vx) * k
				s.vy += ((best.y - s.y) / bd * 2500.0 - s.vy) * k
		if s.boom > 0.0:
			s.boom -= dt
			if s.boom <= 0.0:
				s.back = true
		if s.back:
			var dx = p.x - s.x
			var dy = p.y - s.y
			var d = num(hyp(dx, dy), 1.0)
			s.vx = dx / d * 2500.0
			s.vy = dy / d * 2500.0
			if d < 90.0:
				s.life = 0.0
		s.x += s.vx * dt
		s.y += s.vy * dt
		s.life -= dt
		var dead = s.life <= 0.0
		var struck = false
		if not dead and has("deflect"):
			for j in range(int(ebul.size() - 1.0), 0 - 1, -1):
				if absf(at(ebul, j).x - s.x) < 60.0 and absf(at(ebul, j).y - s.y) < 60.0:
					burst(s.x, s.y, "#7be3ff", 6.0, 300.0)
					ebul.remove_at(int(j))
					dead = true
					break
		if (not dead and not s.back) and not s.ghost:
			for b in solids:
				if blocks(b) and b.role != "valve" and not b.p.get("shotPass") and not b.p.get("foeWall") and s.x > (b.x - b.hw) and s.x < (b.x + b.hw) and s.y > (b.y - b.hh) and s.y < (b.y + b.hh):
					if b.role == "breakable" and not b.p.get("tough"):
						breakBlock(b)
						dead = true
					elif b.role == "crate" and b.p.get("tnt") and not b.lit:
						b.lit = true
						bombs.append(thing({"x": b.x, "y": b.y, "t": 0.05, "e": b}))
						dead = true
					elif s.bounce > 0.0:
						s.bounce -= 1.0
						var ox = s.x - s.vx * dt
						if ox <= (b.x - b.hw) or ox >= (b.x + b.hw):
							s.vx = -s.vx
						else:
							s.vy = -s.vy
						s.x += s.vx * dt
						s.y += s.vy * dt
					else:
						dead = true
						if s.step and side:
							var lf = s.vx > 0.0
							var k = makeEnt(makeObject("t-plank", b.x - b.hw - 90.0 if lf else b.x + b.hw + 90.0, s.y, {"w": 180.0, "h": 40.0, "role": "platform"}))
							if absf(s.vx) > absf(s.vy):
								k.ttl = 5.0
								spawnQ.append(k)
								sfx("pop")
					struck = dead
					break
		if (not dead and not s.back) and not s.ghost:
			for b in hills:
				if inHill(b, s.x, s.y):
					if s.bounce > 0.0:
						s.bounce -= 1.0
						s.vy = (-absf(s.vy)) - 120.0
						s.y = hillTop(b, s.x) - 14.0
					else:
						dead = true
					struck = dead
					break
		if not dead:
			for e in ents:
				if e.alive and not e.ghosted and (e.role == "enemy" or (e.role == "hazard" and e.p.get("brittle")) or (e.role == "spawner" and N(e.p.get("hp")) > 0.0) or (e.role == "switch" and e.p.get("mode") == "shot")) and not (e.dying > 0.0) and absf(s.x - e.x) < (e.hw + 16.0) and absf(s.y - e.y - e.hoy) < (e.hh + 16.0):
					if s.seen.find(e) >= 0.0:
						continue
					if e.role == "switch":
						e.shotOn = not e.shotOn
						sfx("switch")
						dead = true
						break
					if e.role == "hazard":
						e.alive = false
						burst(e.x, e.y, e.o.get("color"), 14.0, 600.0)
						sfx("break")
						addScore(20.0, e.x, e.y)
						struck = true
						dead = struck
						break
					if e.role == "spawner":
						e.left = N(rnd(N(e.p.get("hp"))) if e.left == null else e.left) - num(s.dmg, 1.0)
						burst(e.x, e.y, e.o.get("color"), 8.0, 500.0)
						if e.left != null and N(e.left) <= 0.0:
							e.alive = false
							sfx("boom")
							burst(e.x, e.y, "#ffb13b", 24.0, 900.0)
							addScore(100.0, e.x, e.y)
						else:
							sfx("stomp")
							pop(e.x, e.y - e.hh, S(e.left) + " left", "#ffffff")
						struck = true
						dead = struck
						break
					if e.p.get("reflect"):
						ebul.append(thing({"x": s.x, "y": s.y, "vx": (-s.vx) * 0.5, "vy": (-s.vy) * 0.5, "life": 3.0}))
						sfx("zap")
						burst(s.x, s.y, "#ffffff", 5.0, 300.0)
						s.life = 0.0
						dead = true
						break
					var front = signf(s.vx) == (-e.dir) if e.p.get("shieldFront") else e.p.get("shieldFront")
					if s.knock:
						e.kbx = signf(num(s.vx, 1.0)) * 1500.0
						if not e.m and e.p.get("move") == "still":
							e.px = e.x
					if s.ice and not (e.iceT > 0.0) and not e.p.get("boss"):
						e.iceT = 3.0
						sfx("power")
						burst(e.x, e.y, "#bfe9ff", 10.0, 400.0)
						struck = true
						dead = struck
						break
					if e.p.get("armored") or front:
						sfx("tick")
						burst(s.x, s.y, "#c9d1d9", 4.0, 300.0)
						dead = true
						break
					if hitEnemy(e, num(s.dmg, 1.0)) and e.dying > 0.0:
						addScore(50.0, e.x, e.y)
					if s.pierce:
						s.seen.append(e)
					else:
						struck = true
						dead = struck
						break
		if dead:
			if s.blast and struck:
				explode(s.x, s.y, 220.0, false)
			burst(s.x, s.y, "#fff3b0", 3.0, 240.0)
			shots.remove_at(int(i))
	for i in range(int(ebul.size() - 1.0), 0 - 1, -1):
		var s = at(ebul, i)
		var ts = foeTime()
		if s.g:
			s.vy += N(s.g) * dt * ts
		if s.seek and not player.gone:
			var v = num(hyp(s.vx, s.vy), 1.0)
			var d = num(hyp(player.x - s.x, player.y - s.y), 1.0)
			var k = minf(1.0, 2.6 * dt * ts)
			s.vx += ((player.x - s.x) / d * v - s.vx) * k
			s.vy += ((player.y - s.y) / d * v - s.vy) * k
		s.x += s.vx * dt * ts
		s.y += s.vy * dt * ts
		s.life -= dt * ts
		var dead = s.life <= 0.0
		if not dead:
			for b in solids:
				if blocks(b) and b.role != "valve" and not b.p.get("shotPass") and not b.p.get("foeWall") and s.x > (b.x - b.hw) and s.x < (b.x + b.hw) and s.y > (b.y - b.hh) and s.y < (b.y + b.hh):
					dead = true
					break
		if not dead:
			for b in hills:
				if inHill(b, s.x, s.y):
					dead = true
					break
		var p = player
		if (not dead and not p.gone) and not p.ghost and absf(s.x - p.x) < (p.hw + 14.0) and absf(s.y - p.y - p.hoy) < (p.hh + 14.0):
			hurt(false, s.x - s.vx, s.y - s.vy, 1.0)
			dead = true
		if dead:
			burst(s.x, s.y, "#ff7a7a", 4.0, 260.0)
			ebul.remove_at(int(i))


func index():
	var by = func(r): return ents.filter(func(e): return e.role == r)
	solids = ents.filter(func(e): return e.role == "solid" or e.role == "door" or e.role == "gate" or e.role == "crumble" or e.role == "breakable" or e.role == "crate" or e.role == "valve")
	plats = ents.filter(func(e): return e.role == "platform" or e.role == "ladder")
	hills = by.call("hill")
	movers = ents.filter(func(e): return e.m)
	crates = by.call("crate")
	switches = by.call("switch")
	gates = by.call("gate")
	spawners = by.call("spawner")
	zones = {"water": by.call("water"), "fan": by.call("fan"), "floor": by.call("floor"), "ladder": by.call("ladder"), "tele": by.call("teleport"), "field": by.call("field"), "camera": by.call("camera")}
	hiddenL = ents.filter(func(e): return e.hid2)
	blinkL = ents.filter(func(e): return (e.role == "solid" or e.role == "platform") and N(e.p.get("on")) > 0.0 and N(e.p.get("off")) > 0.0)
	sort_ground()


func loadLevel(ix):
	sceneIx = clampf(floorf(N(ix)), 0.0, project.get("scenes").size() - 1.0)
	scene = at(project.get("scenes"), sceneIx)
	if scene.get("kind") == "3d":
		pass
	side = scene.get("gravity") != false
	uz = 1.0
	zoom = num(scene.get("zoom"), 1.0)
	vw = VW / zoom
	vh = VH / zoom
	gmul = num(scene.get("gravityMul"), 1.0)
	RU = orr(scene.get("rules"), {})
	ents = scene.get("objects").map(func(o): return makeEnt(o.duplicate(true)))
	player = orr(find_in(ents, func(e): return e.role == "player"), null)
	noPlayer = not player
	if not player:
		player = makeEnt({"a": "sh-rect", "x": vw / 2.0, "y": N(scene.get("h")) - vh / 2.0, "w": 40.0, "h": 40.0, "role": "player", "color": "#ffffff", "color2": "#ffffff"})
		player.ghost = true
	mateMode = RU.get("heroes") if RU.get("heroes") == "swap" or RU.get("heroes") == "two" else "two" if twoOn else ""
	mates = []
	if mateMode and not noPlayer:
		for e in ents:
			if e.role == "player" and e != player:
				mates.append(e)
		if mateMode == "two":
			mates = mates.slice(int(0.0), int(1.0))
		if not mates.size():
			var k = makeEnt(player.o.duplicate(true))
			k.bx = player.x - 110.0
			k.px = k.bx
			k.x = k.px
			k.by = player.y
			k.py = k.by
			k.y = k.py
			k.tint2 = true
			ents.append(k)
			mates.append(k)
	for e in ents:
		if e.role == "player" and e != player and mates.find(e) < 0.0:
			e.role = "none"
	index()
	coinsTotal = ents.filter(func(e): return e.role == "coin").size()
	coinsGot = 0.0
	keys = 0.0
	hits = 0.0
	keyBag = {}
	zoomT = zoom
	chainQ = []
	jumpTo = -1.0
	combo = 0.0
	comboT = 0.0
	quakeT = 0.0
	meteorT = 0.0
	drainT = 0.0
	if N(RU.get("startKeys")) > 0.0:
		keys = clampf(rnd(N(RU.get("startKeys"))), 0.0, 9.0)
		keyBag[""] = keys
	if ruleLives != null:
		lives = ruleLives
		ruleLives = null
	if RU.get("oneHit") or N(RU.get("hearts")) > 0.0:
		ruleLives = lives
		lives = 1.0 if RU.get("oneHit") else clampf(rnd(N(RU.get("hearts"))), 1.0, 9.0)
	for c in project.get("counters"):
		if c.level or count.get(c.id) == null:
			count[c.id] = c.start
	count0 = merged([count])
	talkNow = null
	levelLives = lives
	jumpsLeft = rnd(N(RU.get("jumpLimit"))) if N(RU.get("jumpLimit")) > 0.0 else -1.0
	ammo = rnd(N(RU.get("ammo"))) if N(RU.get("ammo")) > 0.0 else 0.0
	backX = 0.0
	riseY = N(scene.get("h")) + 260.0
	hungerT = 0.0
	kills = 0.0
	bombs = []
	slowT = 0.0
	foes0 = ents.filter(func(e): return e.role == "enemy").size()
	for q in mates + [player]:
		readyHero(q)
	kitStart()
	for q in mates:
		if RU.get("startShield"):
			q.shield = true
	if RU.get("startShield"):
		player.shield = true
	coinChan = {}
	purse = 0.0
	floorT = 0.0
	arriveT = 0.0
	giftT = 0.0
	heroJump = 0.0
	arrived = []
	brk0 = ents.filter(func(e): return e.role == "breakable").size()
	floodE = null
	if N(RU.get("flood")) > 0.0 and side:
		floodE = makeEnt(makeObject("lv-water", N(scene.get("w")) / 2.0, N(scene.get("h")) + 80.0, {"w": N(scene.get("w")) + 800.0, "h": 160.0}))
		floodE.top = scene.get("h")
		ents.append(floodE)
		index()
	respawn = thing({"x": player.x, "y": player.y})
	tLevel = 0.0
	levelTime = 0.0
	parts = []
	shots = []
	ebul = []
	pops = []
	spawnQ = []
	hint = ""
	hintT = 0.0
	ending = 0.0
	shake = 0.0
	freeze = 0.0
	lead = 0.0
	acc = 0.0
	chanOn = {}
	frozenT = 0.0
	doubleT = 0.0
	timeLeft = N(scene.get("timeLimit"))
	scrollX = 0.0
	iris = 1.0
	score0 = score
	banner = 2.6
	camArea = null
	camEase = 0.0
	camShot = orr(find_in(zones.get("camera"), func(z): return z.p.get("shot") == "start"), null)
	if camShot:
		camHold = clampf(1.0 if camShot.p.get("hold") == null else N(camShot.p.get("hold")), 0.0, 20.0)
		camGlide0 = clampf(num(camShot.p.get("glide"), 1.5), 0.1, 20.0)
		camGlide = camGlide0
	if zones.get("camera").size():
		zoomT = camZoom()
		zoom = zoomT
		vw = VW / zoom
		vh = VH / zoom
	if noPlayer:
		say("This level has no Player. Add a hero from the Library.", 6.0)
	updateCamera(0.0, true)


func readyHero(h):
	h.facing = -1.0 if h.o.get("flip") else 1.0
	h.sinceGround = 9.0
	h.sincePress = 9.0
	h.jumping = false
	h.airJumps = 0.0
	h.airDash = true
	h.inv = 0.0
	h.kb = 0.0
	h.cool = 0.0
	h.walk = 0.0
	h.aimA = (N(h.p.get("startAngle")) * PI) / 180.0 if h.p.get("car") and h.p.get("startAngle") else PI if h.o.get("flip") else 0.0
	h.gone = false
	h.climb = false
	h.dashT = 0.0
	h.dashCd = 0.0
	h.dashDir = 1.0
	h.wantDash = false
	h.wallT = 0.0
	h.wallSide = 0.0
	h.wjLock = 0.0
	h.sliding = false
	h.pounding = false
	h.inWater = false
	h.swimCd = 0.0
	h.tpCool = 0.0
	h.combo = 0.0
	h.trail = []
	h.shield = false
	h.speedT = 0.0
	h.magnetT = 0.0
	h.starT = 0.0
	h.featherT = 0.0
	h.blasterT = 0.0
	h.jetT = 0.0
	h.swordT = 0.0
	h.dust = 0.0
	h.buff = {}
	h.airDashN = 1.0
	h.hoverLeft = 0.0
	h.chargeT = 0.0
	h.armorLeft = maxf(0.0, rnd(N(h.p.get("armor"))))
	h.bonusJumps = 0.0
	h.regenT = 0.0
	h.dashV = false
	h.hh0 = h.hh
	h.hoy0 = h.hoy
	h.low = false
	h.hist = []
	h.histT = 0.0
	h.zip = null
	h.hang = null
	h.hangCd = 0.0
	h.echoT = 0.0
	h.digT = 0.0
	h.backT2 = 0.0
	h.cloudsLeft = 0.0
	h.dropT = 0.0
	h.dropS = null
	h.grabT = 0.0
	h.sz = 1.0
	h.hw0 = h.hw
	h.w0 = h.w
	h.h0 = h.h
	h.useWas = false
	h.runT = 0.0
	h.stillT = 0.0
	h.buddyT = 0.0
	h.usedChance = false
	h.usedChute = false
	h.safeX = h.x
	h.safeY = h.y


## What the hero of this level starts with, on top of what he already has
func kitStart():
	if not kitOn():
		return
	var l = S(S(player.p.get("tools") if player.p.get("tools") else "")).split(",")
	for k in l:
		if TOOLS.get(k) and not (N(kit.get(k)) > 0.0):
			kit[k] = 1.0
			kitFill(k)
	if not kitSel or not tool(kitSel):
		kitNext(1.0)


func kitNext(d):
	var l = TOOLKEYS.filter(func(k): return tool(k) if TOOLS.get(k).use else TOOLS.get(k).use)
	if not l.size():
		kitSel = ""
		return
	var i = l.find(kitSel)
	kitSel = at(l, fmod(i + d + l.size() * 2.0, l.size()))
	if i >= 0.0 and l.size() > 1.0:
		sfx("switch")


func pressJump():
	if player:
		player.sincePress = 0.0


func pickMusic():
	var p = player
	var now = tLevel
	var boss = null
	var foe = null
	var theme = null
	var area = null
	var fight = null
	var small = 1000000000000000000.0
	for e in ents:
		if not e.alive or N(e.gone) > 0.0:
			continue
		if e.role == "enemy" and not (e.dying > 0.0) and not e.s.get("nap"):
			var dx = absf(e.x - p.x)
			var dy = absf(e.y - p.y)
			if dx < (vw * 0.62) and dy < (vh * 0.9):
				if e.p.get("theme"):
					theme = e
				if e.p.get("boss"):
					boss = e
			if dx < 1100.0 and dy < 700.0:
				foe = e
		elif e.role == "music" and e.p.get("song") and within(e, N(e.p.get("reach"))):
			if e.p.get("foes"):
				if ents.any(func(q): return q.alive and q.role == "enemy" and not (q.dying > 0.0) and absf(q.x - e.x) < (e.w / 2.0) and absf(q.y - e.y) < (e.h / 2.0)):
					fight = e
			else:
				var a = e.w * e.h
				if a < small:
					small = a
					area = e
	var hold = func(k, e = null, any = null):
		if e:
			muHold[k] = thing({"t": now, "e": e})
		var q = muHold.get(k)
		return q.e if q and (now - q.t) <= N(AU.get("stay")) and (any or (q.e.alive and not (q.e.dying > 0.0))) else null
	theme = hold.call("theme", theme)
	boss = hold.call("boss", boss)
	foe = hold.call("battle", foe, true)
	if area and area.p.get("keep"):
		muKeep = area.p.get("song")
	if boss and not bossSeen:
		bossSeen = true
		sfx("bossin")
	var L = [["star", eventSong("star") if p.starT > 0.0 else false], ["encounter", theme.p.get("theme") if theme else theme], ["boss", eventSong("boss") if boss else boss], ["fight area", fight.p.get("song") if fight else fight], ["hurry", eventSong("hurry") if N(scene.get("timeLimit")) > 0.0 and (timeLeft != null and N(timeLeft) < 15.0) else false], ["area", area.p.get("song") if area else area], ["fast", eventSong("fast") if p.speedT > 0.0 else false], ["water", eventSong("water") if p.inWater and side else false], ["battle", eventSong("battle") if foe else foe], ["low", eventSong("low") if lives == 1.0 and startMax() > 1.0 else false], ["area", muKeep], ["level", scene.get("music") if scene.get("music") else "none"]]
	for q in L:
		if at(q, 1.0):
			muWhy = at(q, 0.0)
			return [at(q, 1.0), N(area.p.get("fade")) if at(q, 0.0) == "area" and area and area.p.get("fade") != null and (not same(area.p.get("fade"), "")) else null]
	return ["none", null]


func within(e, extra):
	var x = extra * TILE
	return absf(player.x - e.x) < (e.w / 2.0 + x) and absf(player.y - e.y) < (e.h / 2.0 + x)


## [radius, colour, strength] for glow and for lighting dark levels
func lightOf(e):
	var o = e.o
	var a = o.get("a")
	var big = maxf(e.w, e.h)
	if e == player:
		return null if e.gone else [520.0, "#ffe08a" if e.starT > 0.0 else "#ffffff", 0.0]
	if N(o.get("glow")) > 0.0:
		return [big * 0.7 + 260.0 * (0.5 + N(o.get("glow"))), o.get("gc") if o.get("gc") else "#ffd98a", 0.3 + N(o.get("glow")) * 0.4]
	if e.role == "coin" or e.role == "key" or e.role == "life":
		return [big * 1.3, o.get("color"), 0.3]
	if e.role == "powerup":
		return [big * 1.8, o.get("color"), 0.5]
	if e.role == "goal" or (e.role == "checkpoint" and e.s.get("on")):
		return [big * 1.1, o.get("color") if e.role == "goal" else o.get("color2"), 0.3]
	if a == "mc-laser" and e.s.get("off"):
		return null
	if LIGHTS.get(a):
		return [620.0 if LIGHTS.get(a) == 2.0 else big * 0.9, o.get("color") if a == "lv-portal" or a == "sc-crystal" else (CH.get(e.p.get("channel")) if CH.get(e.p.get("channel")) else CH.get("A")) if a == "mc-tele" else o.get("color") if a == "mc-laser" else o.get("color2"), 0.5 if LIGHTS.get(a) == 2.0 else 0.35]
	return null


func groundBelow(x, y):
	var best = 1000000000.0
	for s in near(x, 10.0):
		if blocks(s) and s.role != "valve" and N(x) > (s.x - s.hw) and N(x) < (s.x + s.hw):
			var t = s.y - s.hh
			if t >= (N(y) - 4.0) and t < best:
				best = t
	for s in plats:
		if s.alive and s.role == "platform" and N(x) > (s.x - s.hw) and N(x) < (s.x + s.hw):
			var t = s.y - s.hh
			if t >= (N(y) - 4.0) and t < best:
				best = t
	for s in hills:
		if s.alive and N(x) > (s.x - s.hw) and N(x) < (s.x + s.hw):
			var t = hillTop(s, x)
			if t >= (N(y) - 60.0) and t < best:
				best = t
	return best


func isDark():
	return scene.get("dark") or inDark() or (N(RU.get("dayNight")) > 0.0 and fmod(floorf(tLevel / N(RU.get("dayNight"))), 2.0) == 1.0)


func inDark():
	return player and zones.get("field").any(func(z): return z.alive and z.p.get("kind") == "dark" and absf(player.x - z.x) <= z.hw and absf(player.y - z.y) <= z.hh)


## An adventure goes on from the last lamp post: what was found, opened and beaten stays that way
func comeBack():
	var p = player
	p.gone = false
	ending = 0.0
	endKind = ""
	lives = topHearts()
	p.x = respawn.x
	p.y = respawn.y
	p.vy = 0.0
	p.vx = p.vy
	p.px = p.x
	p.py = p.y
	p.inv = 2.0
	p.kb = 0.0
	shots = []
	ebul = []
	bombs = []
	iris = 0.7
	updateCamera(0.0, true)
