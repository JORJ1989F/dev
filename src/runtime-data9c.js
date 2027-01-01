/* Languages: the words of the menus in thirteen, and the creator's own words next to them. Produced by Jack Orville Rose Jr. */
const LANGS = { en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', pt: 'Português', it: 'Italiano', nl: 'Nederlands', pl: 'Polski', tr: 'Türkçe', ru: 'Русский', ja: '日本語', ko: '한국어', zh: '中文' };
/* One line a word or phrase, in the order of LANGS. # stands for a number. */
const UIWORDS = `Play|Jugar|Jouer|Spielen|Jogar|Gioca|Spelen|Graj|Oyna|Играть|プレイ|플레이|开始
Two players|Dos jugadores|Deux joueurs|Zwei Spieler|Dois jogadores|Due giocatori|Twee spelers|Dwóch graczy|İki oyuncu|Два игрока|ふたりで遊ぶ|2인용|双人
Levels|Niveles|Niveaux|Level|Fases|Livelli|Levels|Poziomy|Bölümler|Уровни|ステージ|스테이지|关卡
Best times|Mejores tiempos|Meilleurs temps|Bestzeiten|Melhores tempos|Tempi migliori|Beste tijden|Najlepsze czasy|En iyi süreler|Лучшее время|ベストタイム|최고 기록|最佳时间
Settings|Ajustes|Réglages|Einstellungen|Configurações|Impostazioni|Instellingen|Ustawienia|Ayarlar|Настройки|設定|설정|设置
Full screen|Pantalla completa|Plein écran|Vollbild|Tela cheia|Schermo intero|Volledig scherm|Pełny ekran|Tam ekran|Полный экран|全画面|전체 화면|全屏
Leave full screen|Salir de pantalla completa|Quitter le plein écran|Vollbild verlassen|Sair da tela cheia|Esci da schermo intero|Volledig scherm verlaten|Wyłącz pełny ekran|Tam ekrandan çık|Выйти из полного экрана|全画面をやめる|전체 화면 끄기|退出全屏
Full screen is not available here|Aquí no hay pantalla completa|Plein écran indisponible ici|Vollbild geht hier nicht|Tela cheia não disponível aqui|Schermo intero non disponibile qui|Volledig scherm kan hier niet|Pełny ekran niedostępny|Tam ekran burada yok|Полный экран здесь недоступен|ここでは全画面にできません|여기서는 전체 화면을 쓸 수 없어요|此处无法全屏
Paused|En pausa|Pause|Pause|Pausado|In pausa|Gepauzeerd|Pauza|Duraklatıldı|Пауза|ポーズ中|일시 정지|已暂停
Pause|Pausa|Pause|Pause|Pausa|Pausa|Pauze|Pauza|Duraklat|Пауза|ポーズ|일시 정지|暂停
Resume|Continuar|Reprendre|Weiter|Continuar|Riprendi|Verder|Wznów|Devam et|Продолжить|つづける|계속하기|继续
Restart level|Reiniciar nivel|Recommencer le niveau|Level neu starten|Reiniciar fase|Ricomincia livello|Level opnieuw|Zacznij poziom od nowa|Bölümü yeniden başlat|Начать уровень заново|ステージをやり直す|스테이지 다시 시작|重新开始本关
Comfort and keys|Comodidad y teclas|Confort et touches|Komfort und Tasten|Conforto e teclas|Comodità e tasti|Comfort en toetsen|Wygoda i klawisze|Rahatlık ve tuşlar|Удобство и клавиши|見やすさとキー|편의와 키|辅助与按键
Change the keys|Cambiar las teclas|Changer les touches|Tasten ändern|Mudar as teclas|Cambia i tasti|Toetsen wijzigen|Zmień klawisze|Tuşları değiştir|Изменить клавиши|キーを変える|키 바꾸기|更改按键
Keys|Teclas|Touches|Tasten|Teclas|Tasti|Toetsen|Klawisze|Tuşlar|Клавиши|キー|키|按键
Back to the first keys|Volver a las teclas originales|Touches d’origine|Tasten zurücksetzen|Voltar às teclas originais|Ripristina i tasti|Oorspronkelijke toetsen|Przywróć klawisze|İlk tuşlara dön|Вернуть исходные клавиши|最初のキーに戻す|처음 키로 되돌리기|恢复默认按键
Back|Atrás|Retour|Zurück|Voltar|Indietro|Terug|Wstecz|Geri|Назад|もどる|뒤로|返回
Title screen|Pantalla de título|Écran titre|Titelbildschirm|Tela inicial|Schermata iniziale|Titelscherm|Ekran tytułowy|Ana ekran|На главный экран|タイトルへ|타이틀 화면|标题画面
Quit to title|Salir al título|Retour au titre|Zum Titel|Sair para o início|Torna al titolo|Naar titelscherm|Wyjdź do menu|Ana ekrana dön|Выйти в меню|タイトルにもどる|타이틀로 나가기|返回标题
Achievements|Logros|Succès|Erfolge|Conquistas|Obiettivi|Prestaties|Osiągnięcia|Başarılar|Достижения|実績|업적|成就
Level complete|Nivel completado|Niveau terminé|Level geschafft|Fase concluída|Livello completato|Level gehaald|Poziom ukończony|Bölüm tamamlandı|Уровень пройден|ステージクリア|스테이지 완료|关卡完成
Next level|Siguiente nivel|Niveau suivant|Nächstes Level|Próxima fase|Livello successivo|Volgend level|Następny poziom|Sonraki bölüm|Следующий уровень|次のステージ|다음 스테이지|下一关
You win|Has ganado|Tu as gagné|Gewonnen|Você venceu|Hai vinto|Gewonnen|Wygrana|Kazandın|Победа|クリアおめでとう|승리|你赢了
Play again|Jugar otra vez|Rejouer|Nochmal spielen|Jogar de novo|Gioca ancora|Opnieuw spelen|Zagraj ponownie|Tekrar oyna|Играть снова|もう一度遊ぶ|다시 플레이|再玩一次
Game over|Fin del juego|Partie terminée|Game over|Fim de jogo|Game over|Game over|Koniec gry|Oyun bitti|Игра окончена|ゲームオーバー|게임 오버|游戏结束
Try again|Inténtalo otra vez|Réessayer|Nochmal versuchen|Tente de novo|Riprova|Probeer opnieuw|Spróbuj ponownie|Tekrar dene|Попробовать снова|もう一度|다시 도전|再试一次
Language|Idioma|Langue|Sprache|Idioma|Lingua|Taal|Język|Dil|Язык|言語|언어|语言
Zoom|Zoom|Zoom|Zoom|Zoom|Zoom|Zoom|Zoom|Yakınlaştırma|Масштаб|ズーム|확대|缩放
Sound|Sonido|Son|Ton|Som|Suono|Geluid|Dźwięk|Ses|Звук|サウンド|소리|声音
Music|Música|Musique|Musik|Música|Musica|Muziek|Muzyka|Müzik|Музыка|音楽|음악|音乐
On|Sí|Oui|An|Sim|Sì|Aan|Wł.|Açık|Вкл.|オン|켜짐|开
Off|No|Non|Aus|Não|No|Uit|Wył.|Kapalı|Выкл.|オフ|꺼짐|关
Shake and rumble|Temblor y vibración|Secousses et vibrations|Wackeln und Vibration|Tremor e vibração|Scosse e vibrazione|Schudden en trillen|Wstrząsy i wibracje|Sarsıntı ve titreşim|Тряска и вибрация|ゆれと振動|흔들림과 진동|震动
Picture|Imagen|Image|Bild|Imagem|Immagine|Beeld|Obraz|Görüntü|Картинка|画質|화질|画质
Auto|Automática|Auto|Automatisch|Automática|Automatica|Automatisch|Auto|Otomatik|Авто|自動|자동|自动
Effects|Efectos|Effets|Effekte|Efeitos|Effetti|Effecten|Efekty|Efektler|Эффекты|エフェクト|효과|特效
Full|Completos|Complets|Alle|Completos|Completi|Volledig|Pełne|Tam|Полные|すべて|전체|完整
Simple|Sencillos|Simples|Einfach|Simples|Semplici|Eenvoudig|Proste|Basit|Простые|シンプル|간단히|简单
Hearts|Corazones|Cœurs|Herzen|Corações|Cuori|Harten|Serca|Kalpler|Сердца|ハート|하트|生命
Never run out|No se acaban|Illimités|Unendlich|Nunca acabam|Infiniti|Raken nooit op|Nie kończą się|Hiç bitmez|Не кончаются|なくならない|무제한|无限
Normal|Normal|Normal|Normal|Normal|Normale|Normaal|Normalne|Normal|Обычный|ふつう|보통|普通
One only|Solo uno|Un seul|Nur eins|Só um|Uno solo|Maar één|Tylko jedno|Sadece bir|Только одно|ひとつだけ|하나만|只有一颗
Colors|Colores|Couleurs|Farben|Cores|Colori|Kleuren|Kolory|Renkler|Цвета|色|색|颜色
Red and green, type 1|Rojo y verde, tipo 1|Rouge et vert, type 1|Rot und Grün, Typ 1|Vermelho e verde, tipo 1|Rosso e verde, tipo 1|Rood en groen, type 1|Czerwony i zielony, typ 1|Kırmızı ve yeşil, tip 1|Красный и зелёный, тип 1|赤と緑 タイプ1|빨강과 초록, 유형 1|红绿色，类型 1
Red and green, type 2|Rojo y verde, tipo 2|Rouge et vert, type 2|Rot und Grün, Typ 2|Vermelho e verde, tipo 2|Rosso e verde, tipo 2|Rood en groen, type 2|Czerwony i zielony, typ 2|Kırmızı ve yeşil, tip 2|Красный и зелёный, тип 2|赤と緑 タイプ2|빨강과 초록, 유형 2|红绿色，类型 2
Blue and yellow|Azul y amarillo|Bleu et jaune|Blau und Gelb|Azul e amarelo|Blu e giallo|Blauw en geel|Niebieski i żółty|Mavi ve sarı|Синий и жёлтый|青と黄|파랑과 노랑|蓝黄色
High contrast|Alto contraste|Contraste élevé|Hoher Kontrast|Alto contraste|Contrasto elevato|Hoog contrast|Wysoki kontrast|Yüksek karşıtlık|Высокий контраст|くっきり表示|고대비|高对比度
Hearts, score and words|Corazones, puntos y textos|Cœurs, score et textes|Herzen, Punkte und Texte|Corações, pontos e textos|Cuori, punti e testi|Harten, score en tekst|Serca, wynik i napisy|Kalp, puan ve yazılar|Сердца, счёт и слова|ハートと点と文字|하트, 점수, 글자|生命、分数和文字
Small|Pequeños|Petits|Klein|Pequenos|Piccoli|Klein|Małe|Küçük|Мелкие|小さい|작게|小
Large|Grandes|Grands|Groß|Grandes|Grandi|Groot|Duże|Büyük|Крупные|大きい|크게|大
Very large|Muy grandes|Très grands|Sehr groß|Muito grandes|Molto grandi|Heel groot|Bardzo duże|Çok büyük|Очень крупные|とても大きい|아주 크게|特大
Jump|Saltar|Sauter|Springen|Pular|Salta|Springen|Skok|Zıpla|Прыжок|ジャンプ|점프|跳跃
Left|Izquierda|Gauche|Links|Esquerda|Sinistra|Links|Lewo|Sol|Влево|左|왼쪽|左
Right|Derecha|Droite|Rechts|Direita|Destra|Rechts|Prawo|Sağ|Вправо|右|오른쪽|右
Up, climb, go|Arriba, trepar, entrar|Haut, grimper, entrer|Hoch, klettern, gehen|Cima, escalar, entrar|Su, arrampicati, entra|Omhoog, klimmen, gaan|Góra, wspinaj się, wejdź|Yukarı, tırman, gir|Вверх, лезть, войти|上・のぼる・入る|위, 오르기, 들어가기|上、攀爬、进入
Down, duck, brake|Abajo, agacharse, frenar|Bas, se baisser, freiner|Runter, ducken, bremsen|Baixo, abaixar, frear|Giù, abbassati, frena|Omlaag, bukken, remmen|Dół, kucnij, hamuj|Aşağı, eğil, fren|Вниз, присесть, тормоз|下・しゃがむ・ブレーキ|아래, 숙이기, 브레이크|下、蹲下、刹车
Shoot, hit, talk|Disparar, golpear, hablar|Tirer, frapper, parler|Schießen, schlagen, reden|Atirar, bater, falar|Spara, colpisci, parla|Schieten, slaan, praten|Strzelaj, uderz, mów|Ateş, vur, konuş|Стрелять, бить, говорить|撃つ・たたく・話す|쏘기, 때리기, 말하기|射击、攻击、对话
Dash or run|Correr|Foncer ou courir|Sprinten|Correr|Scatta o corri|Sprinten|Sprint|Atıl veya koş|Рывок или бег|ダッシュ|대시|冲刺
Use, next tool, swap hero|Usar, otra herramienta, cambiar héroe|Utiliser, outil suivant, changer de héros|Benutzen, nächstes Werkzeug, Held wechseln|Usar, próxima ferramenta, trocar herói|Usa, attrezzo dopo, cambia eroe|Gebruiken, volgend gereedschap, held wisselen|Użyj, następne narzędzie, zmień bohatera|Kullan, sonraki araç, kahraman değiştir|Использовать, другой предмет, сменить героя|使う・次の道具・交代|사용, 다음 도구, 영웅 교체|使用、下一工具、换角色
Start the level again|Empezar el nivel otra vez|Recommencer le niveau|Level neu beginnen|Começar a fase de novo|Ricomincia il livello|Level opnieuw beginnen|Zacznij poziom od nowa|Bölüme yeniden başla|Начать уровень заново|ステージを最初から|스테이지 처음부터|重新开始本关
Press a key…|Pulsa una tecla…|Appuie sur une touche…|Taste drücken…|Aperte uma tecla…|Premi un tasto…|Druk op een toets…|Naciśnij klawisz…|Bir tuşa bas…|Нажми клавишу…|キーを押してね…|키를 누르세요…|请按一个键…
Press the key you want. Esc leaves it as it was.|Pulsa la tecla que quieras. Esc la deja como estaba.|Appuie sur la touche voulue. Échap ne change rien.|Drücke die gewünschte Taste. Esc ändert nichts.|Aperte a tecla que quiser. Esc deixa como estava.|Premi il tasto che vuoi. Esc lascia tutto com’era.|Druk op de gewenste toets. Esc verandert niets.|Naciśnij wybrany klawisz. Esc nic nie zmienia.|İstediğin tuşa bas. Esc değiştirmez.|Нажми нужную клавишу. Esc оставит как было.|使いたいキーを押してね。Escでやめます。|원하는 키를 누르세요. Esc는 그대로 둡니다.|按下想用的键。Esc 保持不变。
Choose an action, then press the key you want for it.|Elige una acción y pulsa la tecla que quieras.|Choisis une action, puis la touche voulue.|Wähle eine Aktion und drücke die Taste dafür.|Escolha uma ação e aperte a tecla que quiser.|Scegli un’azione, poi premi il tasto che vuoi.|Kies een actie en druk op de toets die je wilt.|Wybierz akcję, potem naciśnij klawisz.|Bir eylem seç, sonra istediğin tuşa bas.|Выбери действие и нажми для него клавишу.|動作をえらんで、使いたいキーを押してね。|동작을 고른 뒤 원하는 키를 누르세요.|选择一个动作，然后按下对应的键。
Dash|Correr|Foncer|Sprint|Correr|Scatto|Sprint|Sprint|Atıl|Рывок|ダッシュ|대시|冲刺
Fire|Disparar|Tir|Feuer|Atirar|Spara|Vuur|Strzał|Ateş|Огонь|ショット|발사|射击
Next|Siguiente|Suivant|Weiter|Próximo|Avanti|Volgende|Dalej|İleri|Далее|次へ|다음|下一个
From everyone who plays|De todos los jugadores|De tous les joueurs|Von allen Spielern|De todos os jogadores|Di tutti i giocatori|Van alle spelers|Wszystkich graczy|Tüm oyunculardan|Всех игроков|みんなの記録|모든 플레이어|所有玩家
On this device|En este dispositivo|Sur cet appareil|Auf diesem Gerät|Neste aparelho|Su questo dispositivo|Op dit apparaat|Na tym urządzeniu|Bu cihazda|На этом устройстве|この端末の記録|이 기기에서|本设备
No time yet|Sin tiempo aún|Pas encore de temps|Noch keine Zeit|Sem tempo ainda|Ancora nessun tempo|Nog geen tijd|Brak czasu|Henüz süre yok|Пока нет времени|まだ記録なし|아직 기록 없음|暂无记录
Score|Puntos|Score|Punkte|Pontos|Punti|Score|Wynik|Puan|Счёт|スコア|점수|分数
Score #|Puntos: #|Score : #|Punkte: #|Pontos: #|Punti: #|Score: #|Wynik: #|Puan: #|Счёт: #|スコア #|점수 #|分数 #
Time #|Tiempo #|Temps #|Zeit #|Tempo #|Tempo #|Tijd #|Czas #|Süre #|Время #|タイム #|시간 #|时间 #
Collected # of #|Recogido: # de #|Ramassé : # sur #|Gesammelt: # von #|Coletado: # de #|Raccolti: # di #|Verzameld: # van #|Zebrano: # z #|Toplanan: # / #|Собрано: # из #|あつめた数 # / #|모은 것 # / #|已收集 # / #
Level #|Nivel #|Niveau #|Level #|Fase #|Livello #|Level #|Poziom #|Bölüm #|Уровень #|ステージ #|스테이지 #|第 # 关
level # of #|nivel # de #|niveau # sur #|Level # von #|fase # de #|livello # di #|level # van #|poziom # z #|bölüm # / #|уровень # из #|ステージ # / #|스테이지 # / #|第 # / # 关
Checkpoint|Punto de control|Point de passage|Kontrollpunkt|Ponto de controle|Punto di controllo|Controlepunt|Punkt kontrolny|Kontrol noktası|Контрольная точка|チェックポイント|체크포인트|检查点
Locked. Find a key.|Cerrado. Busca una llave.|Fermé. Trouve une clé.|Verschlossen. Finde einen Schlüssel.|Trancado. Ache uma chave.|Chiuso. Trova una chiave.|Op slot. Zoek een sleutel.|Zamknięte. Znajdź klucz.|Kilitli. Bir anahtar bul.|Закрыто. Найди ключ.|かぎがかかっている。かぎをさがそう。|잠겨 있어요. 열쇠를 찾으세요.|锁住了。找一把钥匙。
Bring # key. You have #|Trae # llave. Tienes #|Il faut # clé. Tu en as #|Bring # Schlüssel. Du hast #|Traga # chave. Você tem #|Porta # chiave. Ne hai #|Breng # sleutel. Je hebt er #|Przynieś # klucz. Masz #|# anahtar getir. Sende #|Нужен # ключ. У тебя #|かぎが#こ必要。いま#こ|열쇠 #개가 필요해요. 지금 #개|需要 # 把钥匙。现有 #
Bring # keys. You have #|Trae # llaves. Tienes #|Il faut # clés. Tu en as #|Bring # Schlüssel. Du hast #|Traga # chaves. Você tem #|Porta # chiavi. Ne hai #|Breng # sleutels. Je hebt er #|Przynieś klucze: #. Masz #|# anahtar getir. Sende #|Нужно ключей: #. У тебя #|かぎが#こ必要。いま#こ|열쇠 #개가 필요해요. 지금 #개|需要 # 把钥匙。现有 #
Collect everything first: # left|Primero recógelo todo: faltan #|Ramasse tout d’abord : reste #|Sammle erst alles: noch #|Colete tudo antes: faltam #|Prima raccogli tutto: ne restano #|Verzamel eerst alles: nog #|Najpierw zbierz wszystko: zostało #|Önce hepsini topla: # kaldı|Сначала собери всё: осталось #|ぜんぶ集めてから：のこり#|먼저 모두 모으세요: #개 남음|先收集全部：还剩 #
Defeat every enemy first: # left|Primero vence a todos: quedan #|Bats d’abord tous les ennemis : reste #|Besiege erst alle Gegner: noch #|Derrote todos antes: faltam #|Prima sconfiggi tutti: ne restano #|Versla eerst alle vijanden: nog #|Najpierw pokonaj wrogów: zostało #|Önce tüm düşmanları yen: # kaldı|Сначала победи всех: осталось #|敵をぜんぶたおしてから：のこり#|먼저 적을 모두 물리치세요: #명 남음|先打败所有敌人：还剩 #
Not open yet: find the switch|Aún cerrado: busca el interruptor|Pas encore ouvert : trouve l’interrupteur|Noch zu: finde den Schalter|Ainda fechado: ache o interruptor|Ancora chiuso: trova l’interruttore|Nog niet open: zoek de schakelaar|Jeszcze zamknięte: znajdź przełącznik|Henüz kapalı: düğmeyi bul|Ещё закрыто: найди переключатель|まだ開かない：スイッチをさがそう|아직 닫혀 있어요: 스위치를 찾으세요|还没开：找到开关
Opens for # points. You have #|Se abre con # puntos. Tienes #|S’ouvre à # points. Tu en as #|Öffnet bei # Punkten. Du hast #|Abre com # pontos. Você tem #|Si apre con # punti. Ne hai #|Opent bij # punten. Je hebt er #|Otwiera się za # pkt. Masz #|# puanla açılır. Sende #|Откроется за # очков. У тебя #|#点で開く。いま#点|#점이면 열려요. 지금 #점|需要 # 分才开。现有 #
Costs # points. You have #|Cuesta # puntos. Tienes #|Coûte # points. Tu en as #|Kostet # Punkte. Du hast #|Custa # pontos. Você tem #|Costa # punti. Ne hai #|Kost # punten. Je hebt er #|Kosztuje # pkt. Masz #|# puan tutar. Sende #|Стоит # очков. У тебя #|#点かかる。いま#点|#점이 필요해요. 지금 #점|需要 # 分。现有 #
Score # to finish. You have #|Haz # puntos para acabar. Tienes #|Marque # points pour finir. Tu en as #|Hol # Punkte fürs Ziel. Du hast #|Faça # pontos para terminar. Você tem #|Fai # punti per finire. Ne hai #|Haal # punten om te eindigen. Je hebt er #|Zdobądź # pkt, by skończyć. Masz #|Bitirmek için # puan. Sende #|Набери # очков. У тебя #|ゴールには#点必要。いま#点|#점이 있어야 끝나요. 지금 #점|得到 # 分才能过关。现有 #
Number # comes first|Primero va el número #|D’abord le numéro #|Erst kommt Nummer #|O número # vem primeiro|Prima il numero #|Eerst komt nummer #|Najpierw numer #|Önce # numara|Сначала номер #|#番がさき|#번이 먼저예요|先到 # 号
Out of time|Se acabó el tiempo|Temps écoulé|Zeit abgelaufen|Acabou o tempo|Tempo scaduto|Tijd is op|Koniec czasu|Süre doldu|Время вышло|時間切れ|시간 초과|时间到
Too heavy to push. There must be a way.|Pesa demasiado. Tiene que haber otra forma.|Trop lourd. Il doit y avoir un moyen.|Zu schwer. Es muss einen Weg geben.|Pesado demais. Deve haver um jeito.|Troppo pesante. Ci sarà un modo.|Te zwaar. Er moet een manier zijn.|Za ciężkie. Musi być jakiś sposób.|Çok ağır. Bir yolu olmalı.|Слишком тяжело. Должен быть способ.|重くて動かない。何か方法があるはず。|너무 무거워요. 방법이 있을 거예요.|太重了。一定有办法。
No arrows|Sin flechas|Plus de flèches|Keine Pfeile|Sem flechas|Niente frecce|Geen pijlen|Brak strzał|Ok yok|Нет стрел|矢がない|화살이 없어요|没有箭了
No bombs|Sin bombas|Plus de bombes|Keine Bomben|Sem bombas|Niente bombe|Geen bommen|Brak bomb|Bomba yok|Нет бомб|ばくだんがない|폭탄이 없어요|没有炸弹了
Quest done|Misión cumplida|Quête accomplie|Aufgabe geschafft|Missão cumprida|Missione compiuta|Opdracht klaar|Zadanie wykonane|Görev tamam|Задание выполнено|おねがい達成|퀘스트 완료|任务完成
New quest|Nueva misión|Nouvelle quête|Neue Aufgabe|Nova missão|Nuova missione|Nieuwe opdracht|Nowe zadanie|Yeni görev|Новое задание|新しいおねがい|새 퀘스트|新任务
Achievement|Logro|Succès|Erfolg|Conquista|Obiettivo|Prestatie|Osiągnięcie|Başarı|Достижение|実績|업적|成就
Shield|Escudo|Bouclier|Schild|Escudo|Scudo|Schild|Tarcza|Kalkan|Щит|シールド|방패|护盾
Found|Encontrado|Trouvé|Gefunden|Achou|Trovato|Gevonden|Znalezione|Bulundu|Найдено|みつけた|찾았다|找到了
Second chance|Segunda oportunidad|Seconde chance|Zweite Chance|Segunda chance|Seconda possibilità|Tweede kans|Druga szansa|İkinci şans|Второй шанс|もう一回|두 번째 기회|再来一次
Time left +#|Tiempo restante +#|Temps restant +#|Restzeit +#|Tempo restante +#|Tempo rimasto +#|Tijd over +#|Pozostały czas +#|Kalan süre +#|Осталось времени +#|のこり時間 +#|남은 시간 +#|剩余时间 +#
Perfect +#|Perfecto +#|Parfait +#|Perfekt +#|Perfeito +#|Perfetto +#|Perfect +#|Idealnie +#|Kusursuz +#|Идеально +#|パーフェクト +#|완벽해요 +#|完美 +#
No hits +#|Sin golpes +#|Sans dégât +#|Ohne Treffer +#|Sem dano +#|Senza colpi +#|Geen treffers +#|Bez trafień +#|Hiç darbe yok +#|Без урона +#|ノーダメージ +#|무피격 +#|无伤 +#
Under par +#|Más rápido +#|Sous le temps +#|Unter der Zeit +#|Abaixo do tempo +#|Sotto il tempo +#|Onder de tijd +#|Poniżej czasu +#|Hedef süre altı +#|Быстрее цели +#|目標より早い +#|목표보다 빠름 +#|低于目标时间 +#
# points|# puntos|# points|# Punkte|# pontos|# punti|# punten|# pkt|# puan|# очков|#点|#점|# 分
+# heart|+# corazón|+# cœur|+# Herz|+# coração|+# cuore|+# hart|+# serce|+# kalp|+# сердце|ハート+#|하트 +#|生命 +#
A key|Una llave|Une clé|Ein Schlüssel|Uma chave|Una chiave|Een sleutel|Klucz|Bir anahtar|Ключ|かぎ|열쇠|一把钥匙
Your turn|Tu turno|À toi|Du bist dran|Sua vez|Tocca a te|Jouw beurt|Twoja kolej|Sıra sende|Твой ход|きみの番|네 차례|轮到你了
The floor is hot: keep jumping|El suelo quema: no pares de saltar|Le sol brûle : saute sans arrêt|Der Boden ist heiß: weiter springen|O chão queima: continue pulando|Il pavimento scotta: continua a saltare|De vloer is heet: blijf springen|Podłoga parzy: skacz dalej|Zemin sıcak: zıplamaya devam et|Пол горячий: прыгай|床が熱い！ジャンプし続けて|바닥이 뜨거워요: 계속 점프!|地板很烫：不停地跳
Hungry! Collect something|¡Hambre! Recoge algo|Faim ! Ramasse quelque chose|Hunger! Sammle etwas|Fome! Colete algo|Fame! Raccogli qualcosa|Honger! Verzamel iets|Głód! Zbierz coś|Acıktı! Bir şey topla|Голод! Собери что-нибудь|おなかすいた！何かとって|배고파요! 뭔가 모으세요|饿了！快收集东西
World map|Mapa del mundo|Carte du monde|Weltkarte|Mapa do mundo|Mappa del mondo|Wereldkaart|Mapa świata|Dünya haritası|Карта мира|ワールドマップ|세계 지도|世界地图
Hero|Héroe|Héros|Held|Herói|Eroe|Held|Bohater|Kahraman|Герой|主人公|영웅|主角
Move|Mover|Bouger|Bewegen|Mover|Muovi|Bewegen|Ruch|Hareket|Движение|移動|이동|移动
arrow keys or A D|flechas o A D|flèches ou A D|Pfeiltasten oder A D|setas ou A D|frecce o A D|pijltjes of A D|strzałki lub A D|ok tuşları veya A D|стрелки или A D|矢印キーか A D|방향키 또는 A D|方向键或 A D
arrow keys or W A S D|flechas o W A S D|flèches ou W A S D|Pfeiltasten oder W A S D|setas ou W A S D|frecce o W A S D|pijltjes of W A S D|strzałki lub W A S D|ok tuşları veya W A S D|стрелки или W A S D|矢印キーか W A S D|방향키 또는 W A S D|方向键或 W A S D
Space|Espacio|Espace|Leertaste|Espaço|Spazio|Spatie|Spacja|Boşluk|Пробел|スペース|스페이스|空格
Look|Mirar|Regarder|Umsehen|Olhar|Guarda|Kijken|Rozglądanie|Bakış|Обзор|見まわす|둘러보기|视角
mouse|ratón|souris|Maus|mouse|mouse|muis|mysz|fare|мышь|マウス|마우스|鼠标
Action|Acción|Action|Aktion|Ação|Azione|Actie|Akcja|Eylem|Действие|アクション|액션|动作
Sword and talk|Espada y hablar|Épée et parler|Schwert und reden|Espada e falar|Spada e parla|Zwaard en praten|Miecz i rozmowa|Kılıç ve konuşma|Меч и разговор|剣・話す|검과 대화|剑与对话
Tool|Herramienta|Outil|Werkzeug|Ferramenta|Attrezzo|Gereedschap|Narzędzie|Araç|Предмет|道具|도구|工具
Change tool|Cambiar herramienta|Changer d’outil|Werkzeug wechseln|Trocar ferramenta|Cambia attrezzo|Ander gereedschap|Zmień narzędzie|Araç değiştir|Сменить предмет|道具を変える|도구 바꾸기|换工具
Q and E|Q y E|Q et E|Q und E|Q e E|Q ed E|Q en E|Q i E|Q ve E|Q и E|QとE|Q와 E|Q 和 E
Gamepad and touch work too|También con mando o táctil|Manette et tactile aussi|Auch mit Gamepad und Touch|Também com controle e toque|Anche con gamepad e touch|Ook met gamepad en touch|Działa też pad i dotyk|Oyun kolu ve dokunmatik de olur|Можно и геймпадом, и касанием|コントローラーとタッチもOK|게임패드와 터치도 됩니다|也支持手柄和触屏
Each level shows its own keys|Cada nivel muestra sus teclas|Chaque niveau montre ses touches|Jedes Level zeigt seine Tasten|Cada fase mostra suas teclas|Ogni livello mostra i suoi tasti|Elk level toont zijn toetsen|Każdy poziom pokazuje klawisze|Her bölüm kendi tuşlarını gösterir|Каждый уровень покажет свои клавиши|キーは各ステージで表示|스테이지마다 키를 보여 줘요|每关会显示按键
# level|# nivel|# niveau|# Level|# fase|# livello|# level|# poziom|# bölüm|# уровень|全#ステージ|스테이지 #개|共 # 关
# levels|# niveles|# niveaux|# Level|# fases|# livelli|# levels|Poziomy: #|# bölüm|Уровней: #|全#ステージ|스테이지 #개|共 # 关
Drawing at # × #|Se dibuja a # × #|Affichage en # × #|Gezeichnet in # × #|Desenhando em # × #|Disegno a # × #|Getekend op # × #|Rysowanie w # × #|Çizim: # × #|Картинка # × #|描画サイズ # × #|그리는 크기 # × #|绘制尺寸 # × #
Drawing at # × # to match this screen. Pick #K to force # × #.|Se dibuja a # × # para esta pantalla. Elige #K para forzar # × #.|Affichage en # × # pour cet écran. Choisis #K pour forcer # × #.|Gezeichnet in # × # für diesen Bildschirm. #K erzwingt # × #.|Desenhando em # × # para esta tela. Escolha #K para forçar # × #.|Disegno a # × # per questo schermo. Scegli #K per forzare # × #.|Getekend op # × # voor dit scherm. Kies #K voor # × #.|Rysowanie w # × # dla tego ekranu. Wybierz #K, by wymusić # × #.|Bu ekran için # × # çiziliyor. #K seçersen # × # olur.|Картинка # × # под этот экран. Выбери #K, чтобы было # × #.|この画面に合わせて # × # で描画中。#Kをえらぶと # × # になります。|이 화면에 맞춰 # × #로 그려요. #K를 고르면 # × #이 됩니다.|按此屏幕以 # × # 绘制。选 #K 可强制 # × #。
Press up to talk|Pulsa arriba para hablar|Haut pour parler|Hoch zum Reden|Cima para falar|Su per parlare|Omhoog om te praten|Góra, by rozmawiać|Konuşmak için yukarı|Вверх, чтобы говорить|上で話す|위를 눌러 말하기|按上键对话
talk|hablar|parler|reden|falar|parla|praten|rozmowa|konuş|говорить|話す|말하기|对话
Bye|Adiós|Au revoir|Tschüss|Tchau|Ciao|Dag|Pa|Hoşça kal|Пока|さようなら|안녕|再见
Jumps #|Saltos #|Sauts #|Sprünge #|Pulos #|Salti #|Sprongen #|Skoki #|Zıplama #|Прыжки #|ジャンプ #|점프 #|跳跃 #
Shots #|Disparos #|Tirs #|Schüsse #|Tiros #|Colpi #|Schoten #|Strzały #|Atış #|Выстрелы #|弾 #|탄환 #|弹药 #
Hold on #|Aguanta #|Tiens bon #|Halte durch #|Aguente #|Resisti #|Hou vol #|Wytrzymaj #|Dayan #|Держись #|がまん #|버티기 #|坚持 #
Star|Estrella|Étoile|Stern|Estrela|Stella|Ster|Gwiazda|Yıldız|Звезда|スター|별|星星
Speed|Velocidad|Vitesse|Tempo|Velocidade|Velocità|Snelheid|Prędkość|Hız|Скорость|スピード|속도|速度
Magnet|Imán|Aimant|Magnet|Ímã|Magnete|Magneet|Magnes|Mıknatıs|Магнит|マグネット|자석|磁铁
Slow motion|Cámara lenta|Ralenti|Zeitlupe|Câmera lenta|Rallentatore|Slow motion|Zwolnione tempo|Ağır çekim|Замедление|スロー|슬로 모션|慢动作
Quit|Salir|Quitter|Beenden|Sair|Esci|Afsluiten|Wyjdź|Çık|Выход|やめる|끝내기|退出
To the map|Al mapa|Vers la carte|Zur Karte|Para o mapa|Alla mappa|Naar de kaart|Na mapę|Haritaya|На карту|マップへ|지도로|去地图
You reached|Llegaste a|Tu as atteint|Du hast erreicht|Você chegou a|Hai raggiunto|Je bereikte|Dotarłeś do|Ulaştığın yer|Ты дошёл до|到達|도착한 곳|你到达了`;
let UIDICT = null;
function uiDict(l) { if (!UIDICT) { UIDICT = {}; const K = Object.keys(LANGS); K.forEach(k => { UIDICT[k] = {}; }); for (const row of UIWORDS.split('\n')) { const q = row.split('|'); K.forEach((k, i) => { if (i && q[i]) UIDICT[k][q[0]] = q[i]; }); } } return UIDICT[l] || {}; }
const numsOut = s => s.replace(/\d+(?:[.:,]\d+)*/g, '#');
/* One text in another language. The creator's own words come first, then the menus, then texts with numbers in them, then texts in parts. */
function wordIn(lang, own, s, deep) {
  if (!lang || !s || typeof s !== 'string') return s; const D = uiDict(lang), W = own || {}, t = s.trim(); if (!t) return s; const get = x => W[x] || D[x] || D[x.charAt(0).toLowerCase() + x.slice(1)] || D[x.charAt(0).toUpperCase() + x.slice(1)], back = v => s.replace(t, () => v);
  let v = get(t); if (v) return back(v); const k = numsOut(t), N = t.match(/\d+(?:[.:,]\d+)*/g) || [], put = q => { let i = 0; return q.replace(/#/g, () => N[i++] || ''); }; if (N.length && (v = get(k))) return back(put(v)); if (deep > 3) return s;
  if (t.length > 1 && t === t.toUpperCase() && t !== t.toLowerCase()) { const low = t.charAt(0) + t.slice(1).toLowerCase(), q = wordIn(lang, own, low, (deep || 0) + 1); if (q !== low) return back(q.toUpperCase()); for (const x in W) if (x.toUpperCase() === t) return back(W[x].toUpperCase()); }
  for (const c of [' · ', ': ', '. ', '  ']) { const i = t.indexOf(c); if (i > 0 && i < t.length - c.length) { const p = t.slice(0, i), q = t.slice(i + c.length), p2 = wordIn(lang, own, p, (deep || 0) + 1), q2 = wordIn(lang, own, q, (deep || 0) + 1); if (p2 !== p || q2 !== q) return back(p2 + c + q2); } }
  if (t.indexOf('You reached ') === 0) { const q = t.slice(12); return back((get('You reached') || 'You reached') + ' ' + wordIn(lang, own, q, (deep || 0) + 1)); }
  const m = /^([★☆✓+\-–×] ?)(.+)$/.exec(t); if (m) { const q = wordIn(lang, own, m[2], (deep || 0) + 1); if (q !== m[2]) return back(m[1] + q); } return s;
}
function normLangs(L) { const o = { base: 'en', on: [], words: {} }; if (!L || typeof L !== 'object') return o; if (LANGS[L.base]) o.base = L.base; for (const k of Array.isArray(L.on) ? L.on : []) if (LANGS[k] && o.on.indexOf(k) < 0) o.on.push(k); for (const k of Object.keys(L.words || {})) if (LANGS[k] && L.words[k] && typeof L.words[k] === 'object') { const w = {}; let n = 0; for (const t of Object.keys(L.words[k])) { const v = L.words[k][t]; if (typeof v === 'string' && v.trim() && t.length < 2000 && n++ < 3000) w[t] = v.slice(0, 2000); } o.words[k] = w; } return o; }
