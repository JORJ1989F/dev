extends Node
## Music and sound. Songs crossfade and can carry on where they stopped.
## Made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr.

var data := {}
var files := {}
var current: AudioStreamPlayer = null
var current_ref := ""
var why := ""
var fading: Array = []
var places := {}
var pool: Array = []
var turn := 0
var ambience: AudioStreamPlayer = null
var ambience_ref := ""
var spots: Array = []
var last := {}
var log_lines: Array = []


func setup(d: Dictionary) -> void:
	data = d
	files = d.get("files", {})
	for bus in ["Music", "Effects"]:
		if AudioServer.get_bus_index(bus) < 0:
			AudioServer.add_bus()
			AudioServer.set_bus_name(AudioServer.bus_count - 1, bus)
	AudioServer.set_bus_volume_db(AudioServer.get_bus_index("Music"), linear_to_db(max(0.0001, float(d.get("musicVol", 0.8)))))
	AudioServer.set_bus_volume_db(AudioServer.get_bus_index("Effects"), linear_to_db(max(0.0001, float(d.get("soundVol", 1.0)))))
	for i in 14:
		var p := AudioStreamPlayer.new()
		p.bus = "Effects"
		add_child(p)
		pool.append(p)
	ambience = AudioStreamPlayer.new()
	ambience.bus = "Effects"
	add_child(ambience)


func stream(ref: String, loop: bool) -> AudioStream:
	var f = files.get(ref)
	if f == null:
		return null
	var s: AudioStream = load("res://sound/" + str(f.file))
	if s == null or not loop:
		return s
	s = s.duplicate()
	if s is AudioStreamWAV:
		s.loop_mode = AudioStreamWAV.LOOP_FORWARD
		s.loop_begin = 0
		s.loop_end = int(s.get_length() * s.mix_rate)
	elif s is AudioStreamMP3 or s is AudioStreamOggVorbis:
		s.loop = true
	return s


## Plays a song. The one before it fades out while the new one fades in.
func music(ref: String, restart := false, fade := -1.0) -> void:
	if ref == "none":
		ref = ""
	if ref == current_ref and not restart:
		return
	var secs: float = fade if fade >= 0.0 else float(data.get("fade", 0.8))
	stop_music(secs if current else 0.0)
	if ref == "":
		return
	var s := stream(ref, true)
	if s == null:
		return
	log_lines.append("music " + ref)
	current_ref = ref
	current = AudioStreamPlayer.new()
	current.bus = "Music"
	current.stream = s
	current.volume_db = -60.0
	add_child(current)
	current.play(0.0 if restart or not data.get("resume", true) else float(places.get(ref, 0.0)))
	current.set_meta("vol", float(files[ref].get("vol", 1.0)))
	create_tween().tween_method(_fade.bind(current), 0.0, 1.0, max(0.02, secs if not fading.is_empty() else min(secs, 0.15)))


func _fade(v: float, p: AudioStreamPlayer) -> void:
	if is_instance_valid(p):
		p.volume_db = linear_to_db(max(0.001, v * float(p.get_meta("vol", 1.0))))


func stop_music(secs := 0.25) -> void:
	if current == null:
		return
	places[current_ref] = current.get_playback_position()
	var old := current
	current = null
	current_ref = ""
	if secs <= 0.02:
		old.queue_free()
		return
	fading.append(old)
	var from: float = db_to_linear(old.volume_db) / maxf(0.01, float(old.get_meta("vol", 1.0)))
	var tw := create_tween()
	tw.tween_method(_fade.bind(old), from, 0.0, secs)
	tw.tween_callback(func(): fading.erase(old); old.queue_free())


## Plays a game sound by name. A piece can have its own sound instead.
func fx(n: String, piece = null) -> void:
	var ref: String = str(data.get("sounds", {}).get(n, n))
	if piece != null and str(piece.options.get("snd", "")) != "":
		ref = str(piece.options.snd)
	play(ref)


func play(ref: String, vol := 1.0) -> void:
	if ref == "" or ref == "none":
		return
	var now := Time.get_ticks_msec()
	if last.has(ref) and now - int(last[ref]) < 24:
		return
	last[ref] = now
	var s := stream(ref, false)
	if s == null:
		return
	log_lines.append("sound " + ref)
	var p: AudioStreamPlayer = pool[turn]
	turn = (turn + 1) % pool.size()
	var f: Dictionary = files[ref]
	p.stream = s
	p.volume_db = linear_to_db(max(0.0001, vol * float(f.get("vol", 1.0))))
	p.pitch_scale = 1.0 + (randf() - 0.5) * float(f.get("vary", 0.0))
	p.play()


func set_ambience(ref: String, vol: float) -> void:
	if ref == "none":
		ref = ""
	if ref == ambience_ref:
		return
	ambience_ref = ref
	ambience.stop()
	if ref == "":
		return
	var s := stream("amb:" + ref, true)
	if s:
		log_lines.append("ambience " + ref)
		ambience.stream = s
		ambience.volume_db = linear_to_db(max(0.0001, vol))
		ambience.play()


## A sound that stays in one place and gets louder as the player comes near.
func spot(piece: Node2D, ref: String, radius: float, vol: float) -> void:
	var s := stream(ref if files.has(ref) else "amb:" + ref, true)
	if s == null:
		return
	var p := AudioStreamPlayer2D.new()
	p.bus = "Effects"
	p.stream = s
	p.max_distance = radius
	p.attenuation = 2.0
	p.volume_db = linear_to_db(max(0.0001, vol))
	piece.add_child(p)
	p.play()
	piece.player_node = p
	spots.append(p)
	log_lines.append("spot " + ref)


func quiet() -> void:
	set_ambience("", 0)
	for p in spots:
		if is_instance_valid(p):
			p.queue_free()
	spots.clear()
