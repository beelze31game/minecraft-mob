const ui={
fr:['Connais ton','ennemi.','Chaque créature. Chaque faiblesse. Maîtrise tes combats dans Minecraft.','Explorer les mobs','COLLECTION','Explorer les créatures','Rechercher un mob…','Tous','Hostiles','Neutres','Passifs','Boss','Favoris','créatures','GUIDE DE COMBAT','PV','cœurs','Catégorie','Équipement conseillé','Comment le vaincre ?','Faiblesses et résistances','Butin','Fiche Minecraft Wiki','Les dégâts varient selon les armes et les effets. Aucun temps garanti.','Projet communautaire non officiel','Langue'],
en:['Know your','enemy.','Every creature. Every weakness. Master Minecraft combat.','Explore mobs','COLLECTION','Explore creatures','Search mobs…','All','Hostile','Neutral','Passive','Bosses','Favorites','creatures','COMBAT GUIDE','HP','hearts','Category','Recommended gear','How to defeat it?','Weaknesses and resistances','Drops','Minecraft Wiki entry','Damage varies with weapons and effects. No guaranteed combat time.','Unofficial community project','Language'],
es:['Conoce a tu','enemigo.','Cada criatura. Cada debilidad. Domina el combate en Minecraft.','Explorar criaturas','COLECCIÓN','Explorar criaturas','Buscar criaturas…','Todos','Hostiles','Neutrales','Pasivos','Jefes','Favoritos','criaturas','GUÍA DE COMBATE','PV','corazones','Categoría','Equipo recomendado','¿Cómo derrotarlo?','Debilidades y resistencias','Botín','Ficha de Minecraft Wiki','El daño depende de las armas y los efectos. Sin tiempo garantizado.','Proyecto comunitario no oficial','Idioma'],
it:['Conosci il tuo','nemico.','Ogni creatura. Ogni debolezza. Padroneggia il combattimento in Minecraft.','Esplora i mob','COLLEZIONE','Esplora le creature','Cerca creature…','Tutti','Ostili','Neutrali','Passivi','Boss','Preferiti','creature','GUIDA AL COMBATTIMENTO','PS','cuori','Categoria','Equipaggiamento consigliato','Come sconfiggerlo?','Debolezze e resistenze','Bottino','Scheda Minecraft Wiki','I danni variano con armi ed effetti. Nessun tempo garantito.','Progetto comunitario non ufficiale','Lingua'],
ru:['Знай своего','врага.','Каждое существо. Каждая слабость. Освой бой в Minecraft.','Изучить мобов','КОЛЛЕКЦИЯ','Каталог мобов','Поиск мобов…','Все','Враждебные','Нейтральные','Мирные','Боссы','Избранное','существ','РУКОВОДСТВО ПО БОЮ','ОЗ','сердец','Категория','Рекомендуемое снаряжение','Как победить?','Слабости и сопротивления','Добыча','Статья Minecraft Wiki','Урон зависит от оружия и эффектов. Время боя не гарантировано.','Неофициальный проект сообщества','Язык'],
ar:['اعرف','عدوك.','كل مخلوق وكل نقطة ضعف. أتقن القتال في ماينكرافت.','استكشف المخلوقات','المجموعة','استكشف المخلوقات','ابحث عن مخلوق…','الكل','عدائية','محايدة','مسالمة','زعماء','المفضلة','مخلوق','دليل القتال','نقاط صحة','قلوب','الفئة','المعدات المقترحة','كيف تهزمه؟','نقاط الضعف والمقاومة','الغنائم','صفحة Minecraft Wiki','يختلف الضرر حسب السلاح والتأثيرات. لا توجد مدة قتال مضمونة.','مشروع مجتمعي غير رسمي','اللغة']};
// name | gear | strategy | resistance | drops, in original catalogue order
const translations={
en:`Iron Golem|Netherite sword · Sharpness V|Stand on a three-block pillar and strike from above.|Fire immune; Smite and Impaling give no special bonus.|3–5 iron ingots, 0–2 poppies
Zombie|Sword · Smite V|Keep your distance and use a shield.|Undead; burns in sunlight unless protected.|Rotten flesh
Skeleton|Sword · Smite V|Block arrows with a shield and approach.|Undead; vulnerable to Smite.|Bones, arrows
Creeper|Bow · Power V|Attack from range to avoid its explosion.|Knockback helps keep distance.|Gunpowder
Spider|Sword · Bane of Arthropods V|Strike in melee and avoid groups.|Arthropod; vulnerable to Bane of Arthropods.|String, spider eye
Enderman|Sword · Sharpness V|Shelter beneath a two-block-high ceiling.|Water damages it; dodges projectiles.|Ender pearls
Blaze|Bow · Power V|Use fire resistance and cover.|Snowballs damage it; fire immune.|Blaze rods
Wither Skeleton|Sword · Smite V and Looting III|Use a two-block-high passage.|Undead; fire immune.|Bones, coal, rare skull
Guardian|Trident · Impaling V|Break its beam with a block.|Aquatic; vulnerable to Impaling.|Prismarine shards and crystals, fish
Elder Guardian|Trident · Impaling V|Prepare water breathing and protection.|Aquatic; vulnerable to Impaling.|Prismarine, wet sponge
Warden|Avoid combat|Sneak, use wool and move away.|Detects vibrations and smell; dangerous sonic attack.|Sculk catalyst
Wither|Sword · Smite V|Use a bow first, then melee below half health.|Undead; projectile immune in second phase.|Nether star
Ender Dragon|Bow · Power V / sword · Sharpness V|Destroy crystals, then strike its head when perched.|Crystals heal it.|XP, egg on first victory
Cow|Sword · Looting III|Approach; prefer sustainable farming.|No special resistance.|Leather, raw beef
Pig|Sword · Looting III|Simply approach.|No special resistance.|Porkchop
Chicken|Sword · Looting III|Simply approach.|No special resistance.|Feathers, raw chicken
Sheep|Shears for wool|Shear without killing.|No special resistance.|Wool, raw mutton
Witch|Bow · Power V|Attack quickly to limit healing.|Resists many magical damage types.|Potion ingredients
Ravager|Bow · Power V|Keep distance and use obstacles.|Powerful melee attacks.|Saddle
Piglin|Sword · Sharpness V|Wear gold armor to avoid ordinary hostility.|Beware opening chests and mining gold.|Occasional equipment
Ghast|Bow · Power V|Reflect its fireball or shoot from range.|Fire immune.|Ghast tear, gunpowder`,
es:`Gólem de hierro|Espada de netherita · Filo V|Sube a una columna de tres bloques y golpea desde arriba.|Inmune al fuego; Castigo y Empalamiento sin bonificación especial.|3–5 lingotes de hierro, 0–2 amapolas
Zombi|Espada · Castigo V|Mantén distancia y usa escudo.|No muerto; arde al sol sin protección.|Carne podrida
Esqueleto|Espada · Castigo V|Bloquea flechas con escudo y acércate.|No muerto; vulnerable a Castigo.|Huesos, flechas
Creeper|Arco · Poder V|Ataca a distancia para evitar la explosión.|Empuje ayuda a mantener distancia.|Pólvora
Araña|Espada · Perdición de los artrópodos V|Ataca cuerpo a cuerpo y evita grupos.|Artrópodo; vulnerable a Perdición de los artrópodos.|Hilo, ojo de araña
Enderman|Espada · Filo V|Refúgiate bajo un techo de dos bloques.|Vulnerable al agua; esquiva proyectiles.|Perlas de ender
Blaze|Arco · Poder V|Usa resistencia al fuego y cobertura.|Vulnerable a bolas de nieve; inmune al fuego.|Varas de blaze
Esqueleto del Wither|Espada · Castigo V y Saqueo III|Usa un paso de dos bloques de altura.|No muerto; inmune al fuego.|Huesos, carbón, calavera rara
Guardián|Tridente · Empalamiento V|Interrumpe su rayo detrás de un bloque.|Acuático; vulnerable a Empalamiento.|Fragmentos y cristales de prismarina, pescado
Guardián anciano|Tridente · Empalamiento V|Prepara respiración acuática y protección.|Acuático; vulnerable a Empalamiento.|Prismarina, esponja mojada
Warden|Evita combatir|Agáchate, usa lana y aléjate.|Detecta vibraciones y olores; ataque sónico peligroso.|Catalizador de sculk
Wither|Espada · Castigo V|Arco primero, combate cercano bajo media vida.|No muerto; inmune a proyectiles en segunda fase.|Estrella del Nether
Dragón del End|Arco · Poder V / espada · Filo V|Destruye cristales y golpea la cabeza al posarse.|Los cristales lo curan.|Experiencia, huevo en primera victoria
Vaca|Espada · Saqueo III|Acércate; prioriza la cría sostenible.|Sin resistencia especial.|Cuero, ternera cruda
Cerdo|Espada · Saqueo III|Acércate.|Sin resistencia especial.|Chuleta de cerdo
Pollo|Espada · Saqueo III|Acércate.|Sin resistencia especial.|Plumas, pollo crudo
Oveja|Tijeras para lana|Esquila sin matar.|Sin resistencia especial.|Lana, cordero crudo
Bruja|Arco · Poder V|Ataca rápido para limitar su curación.|Resiste muchos daños mágicos.|Ingredientes de pociones
Devastador|Arco · Poder V|Mantén distancia y usa obstáculos.|Ataques cuerpo a cuerpo potentes.|Montura
Piglin|Espada · Filo V|Lleva armadura de oro para evitar hostilidad normal.|Cuidado con cofres y minería de oro.|Equipo ocasional
Ghast|Arco · Poder V|Devuelve su bola de fuego o dispara a distancia.|Inmune al fuego.|Lágrima de ghast, pólvora`,
it:`Golem di ferro|Spada di netherite · Affilatezza V|Sali su una colonna di tre blocchi e colpisci dall’alto.|Immune al fuoco; Anatema e Impalamento senza bonus speciale.|3–5 lingotti di ferro, 0–2 papaveri
Zombi|Spada · Anatema V|Mantieni la distanza e usa uno scudo.|Non morto; brucia al sole senza protezione.|Carne marcia
Scheletro|Spada · Anatema V|Blocca le frecce con lo scudo e avvicinati.|Non morto; vulnerabile ad Anatema.|Ossa, frecce
Creeper|Arco · Potenza V|Attacca da lontano per evitare l’esplosione.|Contraccolpo aiuta a mantenere la distanza.|Polvere da sparo
Ragno|Spada · Flagello degli artropodi V|Colpisci in mischia ed evita gruppi.|Artropode; vulnerabile al Flagello degli artropodi.|Filo, occhio di ragno
Enderman|Spada · Affilatezza V|Riparati sotto un soffitto alto due blocchi.|Vulnerabile all’acqua; evita proiettili.|Perle di ender
Blaze|Arco · Potenza V|Usa resistenza al fuoco e riparo.|Vulnerabile alle palle di neve; immune al fuoco.|Verghe di blaze
Scheletro wither|Spada · Anatema V e Saccheggio III|Usa un passaggio alto due blocchi.|Non morto; immune al fuoco.|Ossa, carbone, teschio raro
Guardiano|Tridente · Impalamento V|Interrompi il raggio dietro un blocco.|Acquatico; vulnerabile a Impalamento.|Frammenti e cristalli di prismarino, pesce
Guardiano antico|Tridente · Impalamento V|Prepara respirazione acquatica e protezione.|Acquatico; vulnerabile a Impalamento.|Prismarino, spugna bagnata
Warden|Evita il combattimento|Accovacciati, usa lana e allontanati.|Rileva vibrazioni e odori; attacco sonico pericoloso.|Catalizzatore di sculk
Wither|Spada · Anatema V|Arco prima, mischia sotto metà salute.|Non morto; immune ai proiettili nella seconda fase.|Stella del Nether
Drago dell’End|Arco · Potenza V / spada · Affilatezza V|Distruggi i cristalli e colpisci la testa quando si posa.|I cristalli lo curano.|Esperienza, uovo alla prima vittoria
Mucca|Spada · Saccheggio III|Avvicinati; preferisci allevamento sostenibile.|Nessuna resistenza speciale.|Cuoio, manzo crudo
Maiale|Spada · Saccheggio III|Avvicinati.|Nessuna resistenza speciale.|Costoletta di maiale
Gallina|Spada · Saccheggio III|Avvicinati.|Nessuna resistenza speciale.|Piume, pollo crudo
Pecora|Cesoie per lana|Tosa senza uccidere.|Nessuna resistenza speciale.|Lana, montone crudo
Strega|Arco · Potenza V|Attacca rapidamente per limitare le cure.|Resiste a molti danni magici.|Ingredienti per pozioni
Devastatore|Arco · Potenza V|Mantieni la distanza e usa ostacoli.|Potenti attacchi in mischia.|Sella
Piglin|Spada · Affilatezza V|Indossa armatura d’oro per evitare ostilità normale.|Attenzione a bauli e oro estratto.|Equipaggiamento occasionale
Ghast|Arco · Potenza V|Rimanda la palla di fuoco o tira da lontano.|Immune al fuoco.|Lacrima di ghast, polvere da sparo`,
ru:`Железный голем|Незеритовый меч · Острота V|Встань на столб из трёх блоков и бей сверху.|Иммунитет к огню; Небесная кара и Пронзатель без особого бонуса.|3–5 железных слитков, 0–2 мака
Зомби|Меч · Небесная кара V|Держи дистанцию и используй щит.|Нежить; горит на солнце без защиты.|Гнилая плоть
Скелет|Меч · Небесная кара V|Блокируй стрелы щитом и приближайся.|Нежить; уязвим к Небесной каре.|Кости, стрелы
Крипер|Лук · Сила V|Атакуй издалека, чтобы избежать взрыва.|Отдача помогает держать дистанцию.|Порох
Паук|Меч · Бич членистоногих V|Бей вблизи и избегай групп.|Членистоногое; уязвим к Бичу членистоногих.|Нить, паучий глаз
Эндермен|Меч · Острота V|Укройся под потолком высотой два блока.|Уязвим к воде; уклоняется от снарядов.|Жемчуг Эндера
Ифрит|Лук · Сила V|Используй огнестойкость и укрытие.|Уязвим к снежкам; иммунитет к огню.|Огненные стержни
Скелет-иссушитель|Меч · Небесная кара V и Добыча III|Используй проход высотой два блока.|Нежить; иммунитет к огню.|Кости, уголь, редкий череп
Страж|Трезубец · Пронзатель V|Прерви луч, скрывшись за блоком.|Водный моб; уязвим к Пронзателю.|Осколки и кристаллы призмарина, рыба
Древний страж|Трезубец · Пронзатель V|Подготовь подводное дыхание и защиту.|Водный моб; уязвим к Пронзателю.|Призмарин, мокрая губка
Хранитель|Избегай боя|Крадись, используй шерсть и уходи.|Чувствует вибрации и запахи; опасная звуковая атака.|Скалк-катализатор
Иссушитель|Меч · Небесная кара V|Сначала лук, затем ближний бой ниже половины здоровья.|Нежить; иммунитет к снарядам во второй фазе.|Звезда Незера
Дракон Края|Лук · Сила V / меч · Острота V|Уничтожь кристаллы и бей голову при посадке.|Кристаллы лечат его.|Опыт, яйцо при первой победе
Корова|Меч · Добыча III|Подойди; лучше разводить животных.|Нет особой устойчивости.|Кожа, сырая говядина
Свинья|Меч · Добыча III|Подойди.|Нет особой устойчивости.|Свинина
Курица|Меч · Добыча III|Подойди.|Нет особой устойчивости.|Перья, сырая курятина
Овца|Ножницы для шерсти|Стриги, не убивая.|Нет особой устойчивости.|Шерсть, сырая баранина
Ведьма|Лук · Сила V|Атакуй быстро, чтобы ограничить лечение.|Устойчива ко многим магическим видам урона.|Ингредиенты зелий
Разоритель|Лук · Сила V|Держи дистанцию и используй препятствия.|Мощные атаки вблизи.|Седло
Пиглин|Меч · Острота V|Носи золотую броню, чтобы избежать обычной агрессии.|Осторожно с сундуками и добычей золота.|Иногда снаряжение
Гаст|Лук · Сила V|Отрази огненный шар или стреляй издалека.|Иммунитет к огню.|Слеза гаста, порох`,
ar:`غولم الحديد|سيف نذرايت · الحدة V|اصعد عمودًا من ثلاث كتل واضرب من الأعلى.|مقاوم للنار؛ لا مكافأة خاصة من الضرب أو الطعن.|3–5 سبائك حديد، 0–2 زهور خشخاش
زومبي|سيف · الضرب V|حافظ على المسافة واستخدم الدرع.|من الموتى الأحياء؛ يحترق في الشمس دون حماية.|لحم فاسد
هيكل عظمي|سيف · الضرب V|صد السهام بالدرع ثم اقترب.|من الموتى الأحياء؛ يتأثر بتعويذة الضرب.|عظام، سهام
كريبر|قوس · القوة V|هاجم من بعيد لتجنب الانفجار.|الدفع للخلف يساعد في الحفاظ على المسافة.|بارود
عنكبوت|سيف · لعنة المفصليات V|اضرب عن قرب وتجنب المجموعات.|من المفصليات؛ يتأثر بلعنة المفصليات.|خيط، عين عنكبوت
إندرمان|سيف · الحدة V|احتم تحت سقف بارتفاع كتلتين.|يتضرر بالماء ويتفادى المقذوفات.|لآلئ الإندر
بليز|قوس · القوة V|استخدم مقاومة النار واحتم خلف الكتل.|يتضرر بكرات الثلج؛ مقاوم للنار.|عصي بليز
هيكل ويذر عظمي|سيف · الضرب V والنهب III|استخدم ممرًا بارتفاع كتلتين.|من الموتى الأحياء؛ مقاوم للنار.|عظام، فحم، جمجمة نادرة
الحارس|رمح ثلاثي · الطعن V|اقطع شعاعه بالاحتماء خلف كتلة.|مخلوق مائي؛ يتأثر بالطعن.|شظايا وبلورات بريزمارين، سمك
الحارس العتيق|رمح ثلاثي · الطعن V|جهز التنفس تحت الماء والحماية.|مخلوق مائي؛ يتأثر بالطعن.|بريزمارين، إسفنجة مبللة
واردن|تجنب القتال|تسلل واستخدم الصوف وابتعد.|يكتشف الاهتزازات والروائح؛ هجوم صوتي خطير.|محفز سكالك
ويذر|سيف · الضرب V|استخدم القوس أولًا ثم القتال القريب تحت نصف الصحة.|من الموتى الأحياء؛ مقاوم للمقذوفات في المرحلة الثانية.|نجمة النذر
تنين الإندر|قوس · القوة V / سيف · الحدة V|دمر البلورات واضرب رأسه عند هبوطه.|البلورات تشفيه.|خبرة، بيضة عند الفوز الأول
بقرة|سيف · النهب III|اقترب وفضل التربية المستدامة.|لا مقاومة خاصة.|جلد، لحم بقري نيء
خنزير|سيف · النهب III|اقترب ببساطة.|لا مقاومة خاصة.|لحم خنزير
دجاجة|سيف · النهب III|اقترب ببساطة.|لا مقاومة خاصة.|ريش، دجاج نيء
خروف|مقص للصوف|جز الصوف دون قتله.|لا مقاومة خاصة.|صوف، لحم ضأن نيء
ساحرة|قوس · القوة V|هاجم بسرعة للحد من شفائها.|تقاوم أنواعًا كثيرة من الضرر السحري.|مكونات الجرعات
رافاجر|قوس · القوة V|حافظ على المسافة واستخدم العوائق.|هجمات قريبة قوية.|سرج
بيغلن|سيف · الحدة V|ارتد درعًا ذهبيًا لتجنب عدائيته المعتادة.|احذر فتح الصناديق وتعدين الذهب.|معدات أحيانًا
غاست|قوس · القوة V|أعد كرة النار إليه أو أطلق من بعيد.|مقاوم للنار.|دمعة غاست، بارود`};
