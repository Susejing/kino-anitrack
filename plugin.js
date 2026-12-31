// AniTrack — marca tu progreso de anime en AniList y MyAnimeList desde Kino · github.com/Susejing/kino-anitrack
// Copyright (C) 2026 Susejing
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

// 0.15.13: la octava tanda del log (16 dic, 02:34-02:37, ya con la 0.15.12
// activa): (1) TRES series que seguían sin marcar entran al mapa con ids
// verificados contra las fichas oficiales: «El Apocalipsis Ya Está Aquí» =
// «The End Has Come» (AniList 189981, MAL 180788), «Take The Fairies Of
// The Cultivation World To Be Invincible» = «Daizhe Xiuzhen Jie Xianzimen
// Tianxia Wudi» (AniList 148617; sin MAL) y «An Evil Master and His
// Disciples» = «Fanpai Shizun De Wo Dai Zhe Tudi Men Tian Xia Wu Di»
// (AniList 154726; sin MAL). «Después de Obtener Riqueza y Libertad…» no
// está en AniList ni MAL (verificado hoy): solo el puente de MangaBaka
// puede conocerla. (2) EL PUENTE MANGABAKA YA DEJA RASTRO: cuando agota
// sus términos sin hallazgo, lo dice en el log (antes fallaba en
// silencio y no se sabía si corría). (3) El «resolver por id falló»
// ahora dice QUÉ id falló (el 404 de las 02:37 quedó sin culpable
// nombrado). Re-firmada con el cripto validado de la 0.15.12.
// 0.15.12: re-firmada con cripto validado (RFC 8032). Las firmas de la 0.15.10 y 0.15.11 nacieron inválidas: esa era la causa real del aviso.
// AniTrack v0.15.12 — EL PUENTE MANGABAKA Y LA SÉPTIMA TANDA. Del log
// del teléfono (15 dic): (1) PUENTE NUEVO — cuando AniList, MangaDex y
// MAL no hallan la serie, se pregunta a MangaBaka (api.mangabaka.org,
// API pública sin llave, base abierta de manga/manhwa/manhua que supera
// a MangaUpdates en alcance y trae los ids EXACTOS de AniList y MAL por
// serie); la vara de calce es la de siempre y los fallos se cachean 6 h.
// (2) CINCO series del log al mapa con ids verificados contra las fichas
// oficiales: «Sueños en libertad» = «Dreaming Freedom» (MAL 147636; el
// id de AniList se completa solo por idMal), «Cómo hacer dormir a la
// Reina de la Luna» = «Tsuki no Joou no Nekashitsukekata» (AniList
// 214107, MAL 193838), «El algoritmo del primer amor» = «Hatsukoi
// Algorithm» (AniList 215975), «Cállate dragona malvada, ya no quiero
// criar hijos contigo» = «Bizui Elong Wo Bu Xiang Zai Gen Ni Dai Haizi
// Le» (AniList 182852 — la misma serie que el log ya marcó por su
// nombre en pinyin) y «El Poema de un Corazón Palpitante» = «Ghost
// Dating Simulation» (AniList 187459, MAL 181148). Los dos manhua que
// NO están en AniList ni MAL («An Evil Master and His Disciples»,
// «Después de Obtener Riqueza y Libertad…») quedan en manos del puente
// de MangaBaka. (3) Sin cambios de lógica en el marcado: el puente solo
// entra cuando TODO lo demás falló, justo antes del rescate de IA.

// AniTrack v0.14.5 — LA SEXTA TANDA Y EL PISO HONESTO. Del log fresco
// del teléfono (12-13 dic): (1) CUATRO mangas con título en español que
// AniList guarda bajo su nombre en inglés/coreano entran al mapa del
// código con ids verificados en vivo contra WEBTOON, MangaDex, MAL y
// anilist.co: «¡Copiando Habilidades con Afinidad!» = «Copying Skills
// with Affinity!» (al 217660, mal 196874; el slug «hogamdoro-skill-
// boksa» de su ficha de MangaDex ES el romaji de AniList), «Manual de
// Reeducación de Damas Nobles» = «Noble Lady Reformation Guide» (al
// 206766, mal 190681), «Descubrí que era la hija de un actor top» =
// «Daughter of a Superstar» (mal 190193) y «No soy una leyenda marcial»
// = «Maybe Undefeatable» (mal 176975; la sinopsis de WEBTOON es
// idéntica letra por letra a la de la fuente española). «Profesor En La
// Nueva Ciudad XX» NO existe en AniList ni MAL (solo sitios 18+): no hay
// nada que marcar. (2) FILTRO DE BASURA: el log mostró «watched» de
// videos de 13-60 s (clips de redes reproducidos como película) que
// llegaban hasta el resolutor y ensuciaban el registro: nada de anime
// dura menos de 2 minutos, así que ya no se busca para nada eso. (3) EL
// PISO DE COMPATIBILIDAD («el primero del ranking de AniList») ahora
// pide vara suave (calzaSuave: todas las palabras de 3+ letras del
// título en algún nombre del candidato, o contención larga de 10+):
// doramas como «Doctor Crush» o «Unforgettable Love» que AniList no
// conoce ya NO marcan una serie equivocada por descarte ciego. (4) Los
// adornos «… S2» y «… · Ep. N» se quitan del título del anime y el «S2»
// cuenta como temporada (temporadaEnTitulo) para caminar la cadena de
// secuelas. Los episodios del log que llegaron con ids:{} y se
// detuvieron al 5-15% NO fallaron: nunca llegaron a «watched» (90%+
// visto), que es el único evento que marca — diseño de Kino, no descuido.
// AniTrack v0.14.4 — LA QUINTA TANDA Y EL PUENTE TESONERO. Del log
// fresco del teléfono: once series nuevas al mapa del código, con ids
// verificados uno a uno contra las fichas oficiales de AniList/MAL y
// los enlaces oficiales de MangaDex. Y el puente de MangaDex ya no se
// rinde a la primera: si la búsqueda con el título trae resultados que
// no calzan, sigue con el título sin signos y con los OTROS NOMBRES que
// manda el lector (MangaTrack 0.4.104 ya los envía de verdad), acepta
// hasta 8 candidatas por término y, en un empate entre calces, prefiere
// a la que trae enlaces oficiales al/mal. La vara de calce sigue
// estricta: sin parecido vago, sin marcar series parecidas.
// AniTrack v0.14.2 — LA CUARTA TANDA DEL MAPA. Tres series del log del
// usuario con título en español que AniList guarda bajo su nombre en
// inglés, verificadas en vivo contra las fichas oficiales: «Soy
// invencible cuando estoy con mi diosa» = «I Become Invincible after
// She Saves Me» (AniList 189221), «El asesino que reencarnó como un
// genio espadachín» = «The Reincarnated Assassin Is a Genius Swordsman»
// (AniList 168823, MAL 162380) y «Regresión Absoluta» = «Absolute
// Regression» (AniList 180891, MAL 172750). Solo datos: sin tocar una
// línea de lógica, el mapa del código resuelve estas a la primera, sin
// vínculo a mano y para todos los aparatos. Las que NO existen en
// ninguna base (monarca de los muertos, madre e hija, la del kotatsu…)
// siguen fuera: no hay nada que marcar.
// AniTrack v0.14.1 — LOS OTROS NOMBRES. Las fuentes en español bautizan
// cada serie a su manera («Dolor De Corazon», «¡Por favor, no mueras!») y
// ese nombre NO existe en AniList, que la guarda como «Heart Aching» /
// «Please Don't Die!» / 죽지 말아 줘! — ni AniList, ni MAL, ni el propio
// MangaDex la hallan así (verificado en vivo: 0 resultados). Tres ayudas
// nuevas, sin renunciar a la vara estricta de siempre: (1) AniTrack acepta
// ahora una lista de títulos alternativos (`alts`) en la puerta manga y
// los prueba en AniList cuando el título principal no dio; (2) el puente
// de MangaDex, cuando halla la serie pero SIN enlaces, ya no se rinde:
// devuelve los OTROS nombres de la ficha (inglés, original, romaji) y se
// buscan en AniList; (3) el título sin signos («¡…!») también se prueba
// en AniList, no solo en MangaDex. Lo que ninguna base conozca (la
// traducción española de un grupo) sigue necesitando el vínculo a mano,
// que el mapa aprendido recuerda para siempre.
// AniTrack v0.14.0 — EL CALCE QUE NO SE RINDE. El log del teléfono
// reveló dos trampas del resolutor de manga: (1) cuando la fuente trae
// ids (o el mapa los da) pero AniList responde 404 con esos ids — ids
// muertos que MangaDex a veces publica en sus enlaces, verificado en
// vivo (el 211878 de «Un Gato Tranquilo» no existe) —, el código JAMÁS
// intentaba la búsqueda por título: el «else if» la dejaba fuera. Ahora,
// si el camino por ids no da fruto, se sigue con el título. (2) El puente
// de MangaDex buscaba con los signos del título (¡¿!?"…) y MangaDex NO
// halla series con ellos: «Watashi no koto suki janakatta no ka yo!?:»
// existía (al 200432, mal 191089, verificado sin los signos) y la
// búsqueda con signos fallaba. Ahora una segunda pasada busca sin
// signos. Y el mapa de títulos gana su entrada nueva de esta tanda.
// AniTrack v0.13.5 — EL ALMACÉN ES DE TEXTO. El contrato oficial (kino.d.ts)
// dice que kino.storage solo guarda cadenas (set pide `value: string`, get
// devuelve `string | null`) y que su TTL máximo son 30 días (2.592.000.000
// ms: un TTL mayor hace LANZAR a set antes de tocar la entrada). La 0.13.4
// guardaba el mapa aprendido como OBJETO con TTL de 6 meses: set fallaba en
// silencio y el mapa jamás se guardaba — MangaTrack creía haber enseñado y
// aquí se olvidaba al instante (la misma trampa silenciosa de FlixTrack).
// Lo mismo pasaba con los cachés de resolución, el puente de MangaDex y la
// lista de eventos entregados: objetos que se perdían. Ahora todo lo
// estructurado viaja como JSON (guardarJson/leerJson), el mapa aprendido
// vive en una entrada permanente podada por edad (6 meses) y tope (300),
// y ningún TTL pasa del máximo del contrato.
// AniTrack v0.13.4 — EL MAPA QUE APRENDE. MangaTrack puede enseñar aquí los
// pares «título de la fuente → ids de AniList/MAL» cada vez que una serie
// queda vinculada con identidad cierta (elección de la persona o calce
// exacto). La llamada nueva de la puerta, «aprender», los guarda en el
// almacén (tope 300, TTL de 6 meses) y «idsDelMapa» los consulta igual que
// el mapa a mano: la próxima marca con ese título resuelve a la primera,
// aunque el otro plugin pierda su vínculo o la serie se lea desde otra
// fuente. Todo lo demás queda igual.

// AniTrack: plugin de Kino que actualiza tu progreso de anime en AniList y
// MyAnimeList, sin importar desde qué fuente (plugin) lo estés reproduciendo.
// Usa la capability "tracking" (apiVersion 7, Kino 0.9.51+): Kino llama a
// track(event) por cada película o episodio reproducido en el dispositivo,
// desde cualquier fuente, y encola los eventos hasta que se entregan.
// v0.13.3 — EL MAPA CRECE Y LA BÚSQUEDA SE HACE ANCHA. Seis series
// más del log del usuario entran al mapa (con ids verificados contra
// los enlaces oficiales de MangaDex y MAL), y la búsqueda por título
// en AniList pasa de 5 a 10 candidatas: más series resuelven solas.
// v0.13.2 — EL MAPA DE TÍTULOS. Series que las fuentes traen con el
// nombre traducido y el buscador no halla: van fijadas a mano, con ids
// verificados contra las páginas reales. markChapter y progress las
// consultan antes de buscar por título, así marcan a la primera.
// v0.13.1 — LA PUERTA VOLVIÓ A ABRIRSE. El resumen de la puerta en el
// manifiesto creció a 168 caracteres en la 0.13.0 y el límite del motor
// son 120: un bloque de enhancements que rompe una regla se DESCARTA
// entero (docs/protocol.md), así que Kino botó la puerta "manga"
// completa y TODAS sus llamadas (markChapter, progress, whoami)
// respondían not_declared — la sincronización de MangaTrack murió en
// silencio, sin toast ni marca en AniList/MAL. Arreglo: resumen corto
// (≤ 120 caracteres) y nada más; whoami queda igual. Lección: el
// summary de una puerta NUNCA pasa de 120, y una puerta que rompe una
// regla no da error visible — simplemente deja de existir.
// v0.13.0 — LA PUERTITA DISCRETA: la puerta "manga" gana la llamada
// "whoami". MangaTrack la usa para «Mi AniList»: si aquí ya hay sesión
// con nombre de usuario guardado (AniList o MAL), se lo dice SIN tocar
// la red y sin mandar tokens ni nada privado — solo el nombre público
// que esas plataformas ya muestran en las listas públicas. Con eso, quien
// tiene AniTrack con sesión no necesita escribir su nombre a mano en
// MangaTrack: se toma de aquí. Sin sesión responde {found: false} y
// MangaTrack sigue con su campo de texto de respaldo.
// v0.12.0 — EL RANGO DE LOS ANIMES. La lluvia de plugins de anime en Kino
// (JKAnime, MonosChinos, TioAnime, AnimeAV1, Latanime, AnimES, MundoDonghua
// y los animes de FlixLatam, GnulaHD, Megadede y tantos otros) hace que la
// mayoría de los episodios lleguen SOLO con el título — en español y con
// adornos del sitio — porque sus catálogos no nombran ids de AniList/MAL.
// El rango de identificación se amplía en varias vueltas: (1) el título se
// busca entre los 6 primeros de AniList y se VERIFICA el calce (romaji,
// inglés, nativo o sinónimo), como ya hacía el lado manga; (2) se reintenta
// limpio de adornos («Sub Español», «Temporada 2»…); (3) los +18 con la
// misma vara; (4) MAL por título con la llave pública del autor — guarda
// nombres en español entre sus títulos alternativos y rescata series que
// AniList no halla —, completando el AniList que falte; (5) de último, el
// «primero de la lista» de la búsqueda de siempre queda como piso de
// compatibilidad. Y las series por temporadas ya no se marcan en la
// primera: si el evento trae season >= 2 (o el título dice «Temporada N»),
// se sigue la cadena de secuelas de AniList hasta la entrada correcta.
// Todo con caché (7 días los aciertos, 6 h los fallos), como el manga.
// HONESTO: Kino nunca avisa de lo +18 marcado como adult (regla de su
// capability tracking), ni de lo que se ve por Chromecast/DLNA, canales en
// vivo o un capítulo sin número — eso no lo arregla ningún plugin.
// v0.11.0 — LA VUELTA DE LA INTEGRACIÓN: la puerta "manga" gana la llamada
// "progress". Hasta ahora el flujo era de una sola mano: MangaTrack avisaba
// aquí cada capítulo y estas listas se actualizaban. La petición de la
// persona: que lo visto en AniList y MAL también LLEGUE al plugin — si
// marcó el capítulo 10 o 20 en la web o donde sea, que MangaTrack lo
// muestre como visto. "progress" responde con el progreso que hay HOY en
// las listas de la persona: el de AniList (mediaListEntry, ya venía en
// resolverManga para no rebajar) y el de MAL (num_chapters_read), y manda
// el MAYOR de los dos con la etiqueta de dónde salió. MangaTrack decide
// qué hace con él (sus marcas ✓ solo suben, nunca bajan). La misma vara
// de identificación que markChapter: primero ids exactos, luego título,
// y sin sesión se responde con el motivo, no con error seco.
// v0.10.0 — el puente de MangaDex: precisión al emparejar mangas
// japoneses, chinos y coreanos, normales o +18. Cuando AniList y MAL no
// hallan la serie por su título (el nombre en español que puso la
// fuente, el original en japonés/chino/coreano, o un +18 que los
// catálogos esconden), MangaDex la busca en TODOS sus idiomas a la
// vez — título original, inglés y español entre sus títulos
// alternativos — y sus «links» traen los ids EXACTOS de AniList y
// MAL: metadato que los propios sitios conectan, no un parecido de
// nombre. También completa el enlace de MAL cuando AniList halló la
// serie pero sin él (manhuas chinos, series nuevas). La vara de
// siempre: solo vale si el título calza de verdad y sin empate, con
// resultados +18 incluidos y caché de éxitos (7 días) y fallos (6 h).
// v0.8.0 — los +18 existen: las búsquedas por título llevaban clavado el
// filtro «isAdult: false» de AniList, así que un manga o anime +18
// jamás aparecía por su nombre (la documentación de AniList lo dice:
// ese filtro aparta el contenido adulto). Ahora la búsqueda va en DOS
// pasadas: primero la de siempre (sin adultos, para que las búsquedas
// normales no cambien ni se les cuele nada raro) y, si no apareció,
// una segunda pasada SOLO entre los +18 — que solo acepta la serie si
// el título calza de verdad (nada de "el primero de la lista"): así
// un título normal que no exista en AniList no puede acabar marcado
// en una serie adulta equivocada.
// v0.7.3 — afinar el manga: (a) los títulos con adornos «(Sin Censura)»
// se reintentan sin el adorno en AniList y MAL (los catálogos los
// guardan limpios); (b) MAL rechazaba con HTTP 400 las búsquedas de
// títulos larguísimos: la búsqueda viaja ahora con el comienzo del
// título (64 letras), y el emparejamiento sigue siendo con el título
// completo.
// v0.9.2 — la pantalla aprende del plugin de YT Music: si ya existe la
// sesión, la tarjeta ya no ofrece el botón de iniciar sesión (queda el
// «✓ sesión como …» y «Cerrar sesión»; para cambiar de cuenta se cierra
// la sesión primero). Y al abrir la pantalla, si hay sesión pero el
// nombre no se sabía (p. ej. pegado a mano en Ajustes), se pregunta una
// sola vez y el «✓ sesión como …» se completa solo — si la red no
// ayuda, se queda en «tu cuenta» sin avisar: no es error.
// v0.9.1 — arreglo del manifiesto: el hint de la sección «Iniciar sesión»
// de Ajustes medía 308 letras y la regla oficial de los formularios es
// máximo 300 en una sección, así que la app rechazaba la actualización
// (la misma trampa del label de 43 de la v0.5.2). Se acorta el hint;
// ni una línea de código cambia.
// v0.9.0 — iniciar sesión es tocar y autorizar: nueva pantalla propia del
// plugin (Inicio ▸ AniTrack) con una ventanita de autorización que se
// cierra sola al caer en example.com; el plugin captura la dirección
// final y guarda la sesión. Nada de copiar ni pegar. El método manual
// de Ajustes queda como respaldo de siempre.
// v0.5.0: iniciar sesión es un botón y una pegada. AniList y MAL no ofrecen
// el flujo "introduce un código en la TV", y un plugin no puede recibir la
// respuesta del navegador: el mínimo físico posible es tocar el botón,
// autorizar en la web y pegar la dirección donde quedó el navegador.
/// <reference path="./kino.d.ts" />

const VERSION = "0.15.23";
// 0.15.23 «EL TRADUCTOR DE MANGABAKA»: la precisión salta el idioma.
// (1) La tanda decimoquinta del mapa: cuatro series más con ids
// verificados (Youth Diary/Cheongchunilgi 155442/179757, Jue Shi
// Qiangzhe Zhi Xiang Huijia Zhongtian 160142, la versión pinyin de
// «Me ofrecieron su lealtad…» 189980 y Apocalypse ni Zankou no Koi wo
// 221826/199061, que llegaba en romaji mayúscula y la llave del mapa
// de la tanda once no la reconocía). (2) EL TRADUCTOR: cuando MangaBaka
// conoce la serie pero su ficha no trae enlaces de AniList ni MAL, sus
// nombres nativos y oficiales (coreano, japonés, chino, inglés) viajan
// hasta AniList y MAL: el salto español ↔ nativo ya no depende solo de
// la IA. Con la vara de siempre: calza de verdad, o el nombre ES el
// native de la ficha hallada (o comparten al menos dos caracteres de la
// escritura nativa); nada de «el primero de la lista».
// 0.15.22 «EL OJO MÁS FINO»: la precisión sube otro escalón. (1) La
// tanda decimocuarta del mapa: seis series más con ids verificados
// (Yancha Gal no Anjou-san, THE KING de Semo, Diary of an Idol Manager,
// Sign-In for 90,000 Years, Su Tong Xiu Xian y Academy Goinmuri Da
// Haemeogeum). (2) LA CACHÉ NEGATIVA: un título que nadie halla quemaba
// 8-12 llamadas en CADA capítulo leído; ahora el fallo se recuerda 3
// días y la cascada no se repite (si el mapa lo aprende o la serie
// aparece, el caché se invalida solo). (3) LA IA MÁS DESPIERTA: el
// prompt de la ronda lleva ahora los otros nombres que la fuente trae,
// el log cuenta cuando la IA no reconoce la obra, y el anime también
// tiene su ronda de IA (el nombre original de un título en español ya
// se busca en AniList y MAL, con el parecido obligatorio de siempre).
// 0.15.21 «LA TANDA DECIMOTERCERA»: el log de la noche dejó seis series
// sin marcar y una que bangueaba. Las seis entran al mapa de títulos
// con ids verificados en vivo: «Mi Esposa Es Una Líder Mahayana»,
// «Mi esposa y yo dominamos los Tres Reinos», «Sobreviviendo en un
// Juego de Terror de RPG Maker», «Mahou to hajimeru RPG», «Soy un
// magnate en el Otro Mundo» y «Mi Harem Me Hizo NTR Con El Heroe
// Rencarnado…» (solo existe en MAL). Y la cura del 404 eterno: un id
// de AniList que responde 404 es una serie que su API esconde
// (exclusiva o retirada, como la 182741 de «La Reina Demonio
// transmigró como mi Jefa», que bangueaba desde que el puente la
// aprendió); ahora ese id queda registrado como muerto, el par
// aprendido se desaprende y ninguna pasada vuelve a llamarlo.
// 0.15.20 «EL VECINO DEL PROGRESO»: la ola C llega a AniTrack — su
// propia pieza en el Inicio del teléfono de Kino 1.2.0 (homeSections,
// apiVersion 44 por enhancements sobre la base 31: un Kino viejo lo
// ignora y sigue igual). «Tu AniList»: lo que la persona está
// leyendo o viendo AHORA (MediaListCollection de AniList, CURRENT y
// REPEATING, la lista fresca primero), en la pestaña Manga trae manga
// y en la de Anime, anime — la misma pieza sabe de las dos. Cada
// tarjeta con su portada, su título y su insignia de progreso (Cap. N
// / Ep. N); el toque abre la ficha de AniList en el navegador (go.url:
// aquí no hay ficha propia que abrir). Sin sesión iniciada: null
// honesto (la pieza no está). La cosecha vive 12 h en el almacén
// (atHs:MANGA / atHs:ANIME) y la pieza pinta sin red el resto del
// día (una sola llamada corta cuando expira).
// 0.15.19 «LA DECIMOSEGUNDA TANDA»: la revisión profunda de ZonaTMO que
// pidió la persona (log del 30-dic 20:10-20:15, ya con la 0.15.18):
// consulta directa a la API de MangaDex con los títulos en inglés de
// todo lo que el log no marcaba, verificando ids contra sus ENLACES
// oficiales (attributes.links.al/mal). Cuatro series entran al mapa:
// «Soy El Rey De Los Virus» = «Doomsday: Virus Monarch» (al 177363; su
// título alternativo oficial en MangaDex ES «Apocalipsis total: Soy el
// Monarca del Virus» y el pt-br «Eu Sou o Rei dos Vírus» — la misma
// frase que usa ZonaTMO), «SR. Chica Magica» = «Mr. Magical Girl» /
// 마법소녀 아저씨 (al 184163, mal 176099), «Me ofrecieron su lealtad
// después de que obtuviera mucho dinero» = «After Becoming Financially
// Free, They Offered Their Loyalty» (al 189980; su título alternativo
// inglés es la frase española traducida palabra por palabra) y «Sr.
// Kang» = «Mr. Kang» / 35세 강무열 (al 118518; única entrada con ese
// nombre en MangaDex). Las que NO entraron porque no tienen id vivo:
// «Mi Streamer Favorita» (MangaDex la trae sin enlaces a AniList ni
// MAL), «La Reina Demonio transmigró como mi Jefa» (MangaDex enlaza al
// 182741 pero AniList responde 404: entrada muerta), «Mi Esposa Es
// Una Líder Mahayana» y «Soy un magnate en el Otro Mundo» (candidatos
// sin calza verificable) y «Mi esposa y yo dominamos los Tres
// Reinos» / «El Caballero Caído…» (MangaDex no las conoce).
// 0.15.18 «EL SEMÁFORO Y EL PARECIDO»: el log del 31-dic (probando la
// fuente ZonaTMO) trajo dos culpas nuevas. (1) LA IA ALUCINABA SERIES
// AJENAS: cuando no conocía la obra, proponía una parecida PERO REAL
// («Mi ventana de estado está en huelga» → «My Roommate Is a Cat»,
// «Soy un Magnate Divino…» → «I'm the Evil Lord of an Intergalactic
// Empire!») y como esa serie SÍ existe en AniList, el hallazgo por
// título la marcaba igual: TRES series que la persona jamás leyó
// quedaron en su cuenta con cap 0. Dos curas: el prompt aprende la
// honestidad (si no la reconoce, devuelve la lista VACÍA) y todo
// candidato de la IA pasa por parecidoIA — solo se prueba en las bases
// si se PARECE al título que llegó (una palabra de contenido compartida
// o una subcadeña de 5 letras): la traducción real comparte
// vocabulario con el original, la alucinación no comparte nada. (2)
// ANILIST SATURADA: la cadena dispara muchas búsquedas por capítulo y
// AniList corta a 30 por minuto: las ráfagas de http 429 del log
// tiraron series que SÍ estaban («Skill of Lure» quedó solo-MAL a las
// 00:16 por eso). fetchJson gana EL SEMÁFORO: ante 429 espera 3,5 s y
// reintenta (hasta 2), y las peticiones siguientes de la ráfaga esperan
// su turno antes de salir. Además, LA UNDÉCIMA TANDA del mapa, con los
// títulos de ZonaTMO: «APOCALYPSE NI ZANKOU NO KOI WO» = «Apokaripusu
// ni Zanko no Koi o.» (al 221826 / mal 199061), «Mi ventana de estado
// está en huelga» = «My Status Window Went on Strike» (al 189358),
// «Juese Daolü Dou Shuo Wu Huang Tizhi Wudi» (el pinyin de ZonaTMO) =
// al 161417 y «Skill of Lure» (al 86214 / mal 88991) — ids verificados
// contra los enlaces oficiales de MangaDex.
// 0.15.17 «EL PINYIN QUE NADIE ADIVINA»: la persona leyó «Cultivo
// Dual con mi HAREM de Bellezas Inmortales» (MangaOni) y no marcaba;
// la serie ESTÁ en AniList, pero bajo «Juese Daolü Dou Shuo Wu Huang
// Tizhi Wudi» — el pinyin de 绝色道侣都说吾皇体质无敌, un título
// que ni la IA ni los puentes podían adivinar (MangaDex tampoco la
// tiene bajo el nombre en español). DOS cosas: (1) décima tanda del
// mapa con el id verificado contra el links.al de la ficha oficial de
// MangaDex (AniList 161417; sin MAL); (2) normTitulo aprende LOS TONOS
// DEL PINYIN (ā á ǎ à, ē é ě è, ī í ǐ ì, ō ó ǒ ò, ū ú ǔ ù, ǖ ǘ ǚ ǜ,
// más ń ǹ ň): AniList guarda manhuas chinos con su romanización y a
// veces lleva tonos — un título con tonos jamás calzaba con el mismo
// título escrito plano. Ahora sí.
// 0.15.16 «LA VENTANITA QUE SOBRA»: a pedido de la persona, el
// formulario «Vincular un título a mano» se retira de la pantalla — la
// vinculación a mano YA vive en MangaTrack (su sección de AniList ▸
// tocar la serie ▸ vincular), que además enseña los pares aquí por la
// puerta «aprender»: tenerlo dos veces era ruido. Sin pérdida alguna:
// el mapa que aprende, la puerta «aprender» (pares solo-MAL incluidos),
// la red completa de la IA y la cura del almacén de la 0.15.15 quedan
// intactos.
// 0.15.15 «LA RED COMPLETA»: el log del 30-dic mostró que los títulos en
// español de MangaOni (manhuas de cultivo, casi todos) caían TODOS: ni
// AniList, ni MAL, ni los puentes, ni la IA los hallaban. Cuatro cosas:
// (1) LA IA YA ALIMENTA LA RED ENTERA: sus candidatos (el nombre
// original) antes iban SOLO a AniList; ahora cada uno se prueba también
// en el puente de MangaDex, en el de MangaBaka y en la búsqueda de MAL —
// justo las bases que tragan mejor el inglés y el romaji. (2) El prompt
// de la IA sabe ahora que puede ser manhua/manhwa/manga y pide hasta 5
// candidatos (inglés oficial, romanización y nombre nativo). (3) La IA ya
// no acepta «el primero de la lista»: el hallazgo tiene que calzar con el
// candidato (vara suave): nada de marcar una parecida por una
// alucinación. (4) VINCULAR A MANO: la pantalla gana un formulario — el
// título tal cual lo muestra la fuente y el enlace (o id) de AniList o
// MAL — que guarda el par en el mapa que aprende: la persona se arregla
// una serie terca en 10 segundos. Además: la búsqueda de MAL con tope de
// 10 s (el log la mostró colgada 20 s), y la novena tanda del mapa con
// ids verificados contra los enlaces oficiales de MangaDex. (5) EL
// DESCUBRIMIENTO DEL BANCO: TODOS los storage.set del plugin pasaban el
// ttl como NÚMERO pelado y el contrato de Kino solo acepta {ttlMs} — el
// set lanzaba en silencio y NADA se guardaba jamás: ni el mapa
// aprendido, ni los cachés de los puentes, ni los tokens de AniList y
// MAL (por eso tocaba reautorizar tras cada reinicio y el «sincatalogo»
// salía cada pocas horas). Ahora guardarJson normaliza el ttl (número u
// objeto) y los sets directos van con {ttlMs}: el almacén por fin
// guarda (la misma trampa que tumbó a AniFeed en la ronda del Monitor).
// 0.15.14 «LA ADUANA DE LA BÚSQUEDA»: el Monitor contó 16 INVALID_OUTPUT
// de search (6 usuarios). Kino exige id ^[A-Za-z0-9._~-]{1,128}$, título
// no vacío y póster http(s): un solo ítem que no cumpla tumba la respuesta
// entera. Ahora cada ítem del catálogo pasa la aduana (el malo se omite, la
// búsqueda sigue con los sanos), los ids se deduplican y el póster solo
// viaja si es http(s) de verdad. Además fetchJson gana timeout propio de
// 10 s: una llamada de AniList colgada ya no se come el presupuesto.

// El Client ID de la app PÚBLICA de MyAnimeList del autor (la misma del
// botón "Iniciar sesión con MyAnimeList"). Es de tipo Android y no tiene
// Client Secret: MAL la acepta sin él, así que el botón funciona para
// cualquier persona sin registrar su propia app.
const MAL_CLIENT_ID_AUTOR = "e2de54b14a697f86d587ae52eeeb70b7";

// v0.9.0 — las direcciones de autorización (las mismas de los botones de
// Ajustes): la pantalla propia las abre en la ventanita, la ventana se
// cierra sola al caer en example.com y el plugin captura la dirección
// final — así ya no hay que copiar ni pegar nada.
const ANILIST_AUTH_URL = "https://anilist.co/api/v2/oauth/authorize?client_id=53178&response_type=token";
const MAL_AUTH_URL = "https://myanimelist.net/v1/oauth2/authorize?response_type=code&client_id=e2de54b14a697f86d587ae52eeeb70b7&code_challenge=Wy6~bfhephcek4z8A9NsmgdVH-Ie1wBEJsWknXoS~0Kn6Yqn5cWjEEkdu2LiBKfg";

// ---------- utilidades ----------

// QuickJS no tiene fetch ni setTimeout: todo pasa por kino.fetch y kino.sleep.
// Primera instrucción de toda función async: un await (regla de Kino 0.9.49-).

// En un fallo HTTP se lee el cuerpo de la respuesta para saber qué dijo el
// servidor: AniList explica en un campo "validation" qué campo rechazó y por qué.
// v0.15.18 — EL SEMÁFORO DE ANILIST: el log del 31-dic mostró ráfagas
// de http 429 (Too Many Requests): cada capítulo dispara una cadena de
// búsquedas (título, pasada +18, otros nombres, candidatos de la IA…)
// y AniList corta a 30 por minuto — varias series que SÍ estaban
// caían sin marca. Ahora un 429 se espera 3,5 s y se reintenta (hasta
// 2 veces), y las peticiones siguientes de la misma ráfaga aguardan
// su turno antes de salir. Si tras los reintentos sigue saturada, la
// cadena cae como siempre (MAL y los puentes siguen su curso).
let anilistHasta = 0;
function dormir(ms) {
  const t = Math.max(0, Math.floor(ms) || 0);
  if (typeof setTimeout !== "function") return Promise.resolve(null);
  return new Promise(function (res) { setTimeout(res, t); });
}
async function fetchJson(url, options) {
  // 0.15.14 — timeout propio: 10 s por defecto (las llamadas de AniList
  // colgadas se comían el presupuesto del job o del evento).
  const o = options || {};
  if (o.timeoutMs === undefined) o.timeoutMs = 10000;
  const esAniList = String(url || "").indexOf("graphql.anilist.co") >= 0;
  let intentos = 0;
  while (true) {
    if (esAniList && anilistHasta > Date.now()) {
      await dormir(anilistHasta - Date.now() + 30);
    }
    const r = await kino.fetch(url, o);
    if (!r.ok) {
      if (esAniList && r.status === 429 && intentos < 2) {
        intentos++;
        anilistHasta = Date.now() + 3500;
        kino.log("manga: AniList saturada (429): espera 3,5 s y reintenta (" + intentos + "/2)");
        await dormir(3500);
        continue;
      }
      let detalle = "http " + r.status;
      try {
        const cuerpo = await r.text();
        if (cuerpo) detalle = detalle + " " + String(cuerpo).slice(0, 500);
      } catch (e2) { /* sin cuerpo legible */ }
      const e = new Error(detalle);
      e.status = r.status;
      throw e;
    }
    return r.json();
  }
}

// Evita entregar dos veces el mismo evento (Kino reintenta; el id es la clave).
// Si el almacenamiento fallara, no debe tumbar la entrega: se ignora y sigue.
                                        
// v0.13.5 — el almacén de Kino solo guarda TEXTO (kino.d.ts): set pide
// `value: string` y get devuelve `string | null`. Todo lo estructurado
// viaja como JSON; el TTL máximo son 30 días (2.592.000.000 ms: uno mayor
// hace LANZAR a set antes de tocar la entrada).
// v0.15.15 — LA CAUSA GRANDE DEL BANCO: set solo acepta el ttl como
// OBJETO {ttlMs}; un número pelado en el tercer argumento LANZA en
// silencio y NADA se guardaba jamás (ni mapas, ni puentes, ni tokens).
// Aquí se normaliza: número → {ttlMs}, objeto → tal cual, sin ttl → nada.
function guardarJson(clave, valor, ttlMs) {
  try {
    const opciones = (typeof ttlMs === "number" && ttlMs > 0) ? { ttlMs: ttlMs }
      : (ttlMs && typeof ttlMs === "object" && typeof ttlMs.ttlMs === "number") ? ttlMs
      : undefined;
    kino.storage.set(clave, JSON.stringify(valor), opciones);
    return true;
  } catch (e) {
    kino.log("storage falló:", e.code || "sin código");
    return false;
  }
}

function leerJson(clave) {
  try {
    const t = kino.storage.get(clave);
    if (typeof t !== "string" || !t) return null;
    return JSON.parse(t);
  } catch (e) {
    return null;
  }
}

function yaEntregado(id) {
  try {
    let seen = leerJson("seen");
    if (!Array.isArray(seen)) seen = [];
    if (seen.indexOf(id) >= 0) return true;
    seen.push(id);
    while (seen.length > 50) seen.shift();
    guardarJson("seen", seen, { ttlMs: 2500000000 }); // margen bajo el máximo
  } catch (e) {
    kino.log("storage falló:", e.code || "sin código");
  }
  return false;
}

// Saca el token de AniList de una dirección pegada. Tras autorizar, el
// navegador queda en https://example.com/#access_token=...&token_type=...
function tokenAniListDeUrl(direccion) {
  const s = String(direccion || "").trim();
  if (!s) return "";
  const i = s.indexOf("access_token=");
  if (i < 0) return "";
  let t = s.slice(i + "access_token=".length);
  const fin = t.indexOf("&");
  if (fin >= 0) t = t.slice(0, fin);
  return t.replace(/\s+/g, "");
}

// Saca el código de MAL de una dirección pegada: tras autorizar, el navegador
// queda en https://example.com/?code=ALGO. Busca "code=" con delimitador para
// no confundirlo con "code_challenge" del propio link de autorización.
function codigoMALDeUrl(direccion) {
  const s = String(direccion || "").trim();
  if (!s) return "";
  const i = s.search(/[?#&]code=/);
  if (i < 0) return "";
  let c = s.slice(s.indexOf("=", i) + 1);
  const fin = c.indexOf("&");
  if (fin >= 0) c = c.slice(0, fin);
  return c.replace(/\s+/g, "");
}

// El token de AniList en el método antiguo superaba los 500 caracteres
// máximos de un campo de ajustes, así que se pegaba partido en tres: aquí se
// vuelve a unir.
function unirToken(objeto) {
  const limpio = (s) => String(s || "").replace(/\s+/g, "").trim();
  return limpio(objeto.anilistToken1) +
         limpio(objeto.anilistToken2) +
         limpio(objeto.anilistToken3);
}

// Token de AniList: primero la dirección pegada (método nuevo), y si no,
// las tres partes del método antiguo.
function tokenAniList() {
  // v0.9.0 — primero el token capturado por la ventanita de la pantalla.
  let auto = "";
  try { auto = String(kino.storage.get("alTokenAuto") || ""); } catch (e) { auto = ""; }
  if (auto) return auto;
  const deUrl = tokenAniListDeUrl(kino.config.get("anilistUrl"));
  if (deUrl) return deUrl;
  return unirToken({
    anilistToken1: kino.config.get("anilistToken1"),
    anilistToken2: kino.config.get("anilistToken2"),
    anilistToken3: kino.config.get("anilistToken3")
  });
}

// Código de MAL: primero la dirección pegada (método nuevo), y si no, las
// dos partes del método antiguo.
function codigoMAL() {
  // v0.9.0 — primero el código capturado por la ventanita de la pantalla.
  let auto = "";
  try { auto = String(kino.storage.get("malCodigoAuto") || ""); } catch (e) { auto = ""; }
  if (auto) return auto;
  const deUrl = codigoMALDeUrl(kino.config.get("malUrl"));
  if (deUrl) return deUrl;
  const limpio = (s) => String(s || "").replace(/\s+/g, "").trim();
  return limpio(kino.config.get("malCodigo1")) +
         limpio(kino.config.get("malCodigo2"));
}

// Credenciales de MAL: si la persona llenó las suyas, esas ganan; si no,
// la app pública del autor (client id público, client secret vacío).
function credencialesMAL() {
  const id = String(kino.config.get("malClientId") || "").trim();
  const sec = String(kino.config.get("malClientSecret") || "").trim();
  if (id && sec) return { clientId: id, clientSecret: sec };
  return { clientId: MAL_CLIENT_ID_AUTOR, clientSecret: "" };
}

// Prueba el token contra AniList. Devuelve el nombre del usuario si sirve.
// Lanza con el detalle si AniList lo rechaza.
async function probarTokenAniList(token) {
  await null;
  const r = await fetchJson("https://graphql.anilist.co", {
    method: "POST",
    headers: { Authorization: "Bearer " + token },
    body: { json: { query: "query { Viewer { name } }", variables: {} } }
  });
  const nombre = r && r.data && r.data.Viewer && r.data.Viewer.name;
  if (!nombre) throw new Error("token sin usuario");
  return nombre;
}

// ---------- resolver qué anime es ----------

// Kino ya manda ids.anilist / ids.mal cuando la fuente los nombra; si trae
// IMDb o TMDB, ARM los mapea. Y cuando lo único que llega es el TÍTULO — el
// caso más común entre los plugins de anime en español, que no traen ids —,
// la búsqueda va en pasadas: tal cual llegó, limpia de adornos del sitio,
// entre los +18, y en MAL, que guarda nombres en español entre sus títulos
// alternativos. La vara de siempre: gana el calce claro y verificado; el
// "primero de la lista" de la búsqueda queda de último, como piso de
// compatibilidad (era el único camino antes de la 0.12.0). Las series por
// temporadas se marcan en su entrada: si el evento trae season >= 2 (o el
// título nombra "Temporada N"), se sigue la cadena de secuelas de AniList.
// Con caché de éxitos (7 días) y fallos (6 h), como el lado manga.

// Adornos que ponen los sitios de anime al final del título: idiomas,
// "Temporada N" y similares. AniList y MAL no los conocen; sin ellos la
// búsqueda calza. El número de temporada no se pierde: track() lo lee del
// título tal cual llegó y lo usa para la cadena de secuelas.
function tituloAnime(t) {
  let s = tituloLimpio(t);
  let antes = "";
  while (antes !== s) {
    antes = s;
    s = s.replace(/\s*[-\u2013\u2014:|]?\s*(sub\s*espa[\u00f1n]ol|subtitulado(?:\s*(?:al\s*)?espa[\u00f1n]ol)?|espa[\u00f1n]ol\s*latino|audio\s*latino|audio\s*castellano|en\s*espa[\u00f1n]ol|castellano|latino|online)\s*$/i, "").trim();
    s = s.replace(/\s*[-\u2013\u2014:|]?\s*(temporada|temp|season)\s*(\d+)\s*$/i, "").trim();
    // v0.14.5 — los adornos cortos del log: «… S2» (Kikansha no Mahou…)
    // y «… · Ep. 1» (Películas de la fuente). El S2 queda anotado por
    // temporadaEnTitulo ANTES de llegar aquí (mismo orden de siempre).
    s = s.replace(/\s*[-\u2013\u2014:|·]?\s*s\d{1,2}\s*$/i, "").trim();
    s = s.replace(/\s*[-\u2013\u2014:|·]?\s*(?:ep|episodio)\.?\s*\d+\s*$/i, "").trim();
  }
  return s;
}

// El número de temporada que el propio título nombra ("… Temporada 2",
// "… Season 2"), o 0 si no lo dice.
function temporadaEnTitulo(t) {
  const mm = String(t || "").match(/\b(?:temporada|temp|season)\s*(\d+)\b/i)
    || String(t || "").match(/\bs(\d{1,2})\b/i); // v0.14.5: «… S2 Latino»
  return mm ? parseInt(mm[1], 10) : 0;
}

// Busca anime en AniList por título (sin adultos) y devuelve la lista con
// romaji, inglés, nativo y sinónimos para poder verificar el calce.
async function buscarAniListAnime(t) {
  await null;
  const s = String(t || "").trim();
  if (!s) return [];
  try {
    const r = await fetchJson("https://graphql.anilist.co", {
      method: "POST",
      body: { json: {
        query: "query ($s: String) { Page(perPage: 6) { media(search: $s, type: ANIME, isAdult: false) { id idMal title { romaji english native } synonyms } } }",
        variables: { s: s.slice(0, 64) }
      } }
    });
    return (r && r.data && r.data.Page && r.data.Page.media) || [];
  } catch (e) {
    kino.log("resolver: búsqueda en AniList falló:", String(e.status || e.code || e.message).slice(0, 120));
    return [];
  }
}

// ¿Alguno de la lista calza con el título de verdad? La misma vara de
// calzaMedia, aplicada a la lista entera.
function calzaListaAnime(lista, title) {
  if (!Array.isArray(lista) || !lista.length) return null;
  const q = normTitulo(title);
  if (!q) return lista[0];
  for (let i = 0; i < lista.length; i++) {
    if (calzaMedia(lista[i], title)) return lista[i];
  }
  return null;
}

// La segunda pasada de siempre entre los +18: solo se acepta si el título
// calza de verdad (nada de "el primero de la lista").
async function buscarAnimeAdulto(t) {
  await null;
  const s = String(t || "").trim();
  if (!s) return null;
  try {
    const r2 = await fetchJson("https://graphql.anilist.co", {
      method: "POST",
      body: { json: {
        query: "query ($s: String) { Page(perPage: 5) { media(search: $s, type: ANIME, isAdult: true) { id idMal title { romaji english } synonyms } } }",
        variables: { s: s.slice(0, 64) }
      } }
    });
    const lista2 = (r2 && r2.data && r2.data.Page && r2.data.Page.media) || [];
    for (let i = 0; i < lista2.length; i++) {
      if (calzaMedia(lista2[i], s)) return lista2[i];
    }
  } catch (e2) {
    kino.log("resolver: pasada +18 falló:", String(e2.status || e2.code || e2.message).slice(0, 120));
  }
  return null;
}

// v0.12.0 — busca anime en MAL por título con la llave PÚBLICA del autor
// (el mismo client id de los botones: MAL acepta consultas de lectura sin
// sesión con X-MAL-CLIENT-ID, y con sesión se usa el token de la persona).
// MAL guarda nombres en español entre sus títulos alternativos, así que
// esta pasada rescata series que AniList no halla por su nombre en español.
// La vara de buscarMangaMAL: calce claro y SIN empate, o no se marca.
async function buscarAnimeMAL(titulo) {
  await null;
  try {
    let headers = { "X-MAL-CLIENT-ID": MAL_CLIENT_ID_AUTOR };
    try {
      const tok = await malToken();
      if (tok) headers = { Authorization: "Bearer " + tok };
    } catch (eS) { /* sin sesión de MAL: la llave pública */ }
    const r = await kino.fetch("https://api.myanimelist.net/v2/anime?q=" + encodeURIComponent(String(titulo).slice(0, 64))
      + "&limit=8&fields=id,title,alternative_titles", { headers: headers });
    if (!r.ok) { kino.log("resolver: búsqueda en MAL HTTP " + r.status); return null; }
    const j = r.json();
    const datos = (j && j.data) || [];
    if (!Array.isArray(datos) || !datos.length) return null;
    const q = normTitulo(titulo);
    if (!q) return null;
    let mejor = null, mejorP = 0, empate = false;
    for (let i = 0; i < datos.length; i++) {
      const nodo = datos[i] && datos[i].node;
      if (!nodo || !nodo.id) continue;
      const alt = (nodo.alternative_titles && nodo.alternative_titles.synonyms) || [];
      const titulos = [nodo.title, nodo.alternative_titles && nodo.alternative_titles.en,
        nodo.alternative_titles && nodo.alternative_titles.ja].concat(alt);
      let p = 0;
      for (let t = 0; t < titulos.length; t++) {
        const nt = normTitulo(titulos[t]);
        if (!nt) continue;
        if (nt === q) { p = 3; break; }
        if (nt.length >= 10 && q.length >= 10 && (nt.indexOf(q) >= 0 || q.indexOf(nt) >= 0)) p = Math.max(p, 2);
      }
      if (p > mejorP) { mejorP = p; mejor = nodo.id; empate = false; }
      else if (p > 0 && p === mejorP && nodo.id !== mejor) empate = true;
    }
    if (mejor && mejorP >= 2 && !empate) return mejor;
    return null;
  } catch (e) {
    kino.log("resolver: búsqueda en MAL falló:", String((e && e.message) || e).slice(0, 80));
    return null;
  }
}

// v0.12.0 — las temporadas: AniList guarda cada temporada como su propia
// entrada, unida a la anterior por una relación SEQUEL. Si el evento dice
// season >= 2, se sigue la cadena esa cantidad de saltos para marcar la
// entrada correcta. Si la cadena se corta (una serie corrida como One Piece
// no tiene secuelas), se queda donde llegó. Solo se aplica cuando la serie
// se identificó por IMDb/TMDB o por título: los ids exactos de AniList/MAL
// que manda la fuente ya son la entrada de verdad.
async function conTemporada(anime, temporada) {
  await null;
  if (!anime || !anime.anilist || !(temporada >= 2)) return anime;
  let a = anime.anilist;
  let m = anime.mal;
  const saltos = Math.min(temporada - 1, 8);
  for (let hop = 0; hop < saltos; hop++) {
    let r;
    try {
      r = await fetchJson("https://graphql.anilist.co", {
        method: "POST",
        body: { json: {
          query: "query ($id: Int) { Media(id: $id) { relations { edges { relationType node { id idMal format } } } } }",
          variables: { id: a }
        } }
      });
    } catch (e) {
      kino.log("resolver: secuelas falló:", String(e.status || e.code || e.message).slice(0, 120));
      break;
    }
    const edges = (r && r.data && r.data.Media && r.data.Media.relations && r.data.Media.relations.edges) || [];
    let sig = null;
    for (let i = 0; i < edges.length; i++) {
      const ed = edges[i];
      if (ed && ed.relationType === "SEQUEL" && ed.node && ed.node.id
        && ed.node.format !== "MOVIE") { sig = ed.node; break; }
    }
    if (!sig) break;
    a = sig.id;
    m = sig.idMal || null;
  }
  if (a !== anime.anilist) {
    kino.log("resolver: temporada " + temporada + " → otra entrada de AniList");
    return { anilist: a, mal: m };
  }
  return anime;
}

// La clave del caché de resolución: por ids exactos cuando los hay (ese
// resultado no depende de la temporada), por IMDb/TMDB o por título cuando
// no, con la temporada cuando puede mover la entrada.
function claveResAnime(ids, title, temporada) {
  if (ids && (ids.anilist || ids.mal)) return "resA:id:" + (ids.anilist || 0) + "/" + (ids.mal || 0);
  if (ids && (ids.imdb || ids.tmdb)) return "resA:arm:" + (ids.imdb || "0") + "/" + (ids.tmdb || 0)
    + (temporada >= 2 ? "|s" + temporada : "");
  return "resA:t:" + normTitulo(title).slice(0, 60) + (temporada >= 2 ? "|s" + temporada : "");
}

async function resolverAnime(ids, title, temporada) {
  await null;
  // Caché: un acierto vale 7 días, un fallo 6 horas (la serie puede aparecer
  // en los catálogos cualquier día; los adornos del sitio no cambian solos).
  const clave = claveResAnime(ids, title, temporada || 0);
  let cache = null;
  try { cache = leerJson(clave); } catch (e) { cache = null; }
  if (cache && typeof cache === "object") {
    if ((cache.a || cache.m) && cache.ts && Date.now() - cache.ts < 7 * 24 * 3600000) {
      return { anilist: cache.a || null, mal: cache.m || null };
    }
    if (cache.fallo && Date.now() - cache.fallo < 6 * 3600000) return null;
  }

  let resuelto = null;
  let andarTemporada = false;

  if (ids && (ids.anilist || ids.mal)) {
    let a = ids.anilist || null;
    let m = ids.mal || null;
    // Si Kino trae solo uno de los dos ids, completar el que falta con una
    // consulta barata a AniList (Media tiene tanto id como idMal).
    if (a && !m) {
      try {
        const r = await fetchJson("https://graphql.anilist.co", {
          method: "POST",
          body: { json: { query: "query ($id: Int) { Media(id: $id) { id idMal } }", variables: { id: a } } }
        });
        if (r.data && r.data.Media) m = r.data.Media.idMal || null;
        kino.log("resolver: id de MAL completado:", m || "no encontrado");
      } catch (e) {
        kino.log("resolver: anilist por id falló:", String(e.status || e.code || e.message).slice(0, 120));
      }
    }
    if (m && !a) {
      try {
        const r = await fetchJson("https://graphql.anilist.co", {
          method: "POST",
          body: { json: { query: "query ($idMal: Int) { Media(idMal: $idMal) { id } }", variables: { idMal: m } } }
        });
        if (r.data && r.data.Media) a = r.data.Media.id;
        kino.log("resolver: id de AniList completado:", a || "no encontrado");
      } catch (e) {
        kino.log("resolver: anilist por idMal falló:", String(e.status || e.code || e.message).slice(0, 120));
      }
    }
    kino.log("resolver: ids directos de Kino (anilist:", a, "mal:", m, ")");
    // ids exactos: la entrada es la de verdad; las temporadas del evento son
    // dentro de esa entrada. Nada de saltar por la cadena de secuelas.
    resuelto = { anilist: a, mal: m };
  } else {
    if (ids && (ids.imdb || ids.tmdb)) {
      const q = new URLSearchParams({ sources: "anilist,mal" });
      if (ids.imdb) q.set("imdb_id", ids.imdb);
      if (ids.tmdb) q.set("tmdb_id", String(ids.tmdb));
      try {
        const found = await fetchJson("https://arm.haglund.dev/api/v2/search?" + q);
        if (found && found.length) {
          kino.log("resolver: ARM encontró el anime");
          resuelto = { anilist: found[0].anilist_id, mal: found[0].mal_id };
          andarTemporada = true;
        } else {
          kino.log("resolver: ARM no lo encontró");
        }
      } catch (e) {
        kino.log("resolver: ARM falló:", String(e.status || e.code || e.message).slice(0, 120));
      }
    }
    if (!resuelto && title) {
      const limpio = tituloAnime(title);
      // 1. El título tal cual llegó, verificando el calce entre los 6
      //    primeros de AniList (romaji, inglés, nativo o sinónimo).
      const lista = await buscarAniListAnime(title);
      const m1 = calzaListaAnime(lista, title);
      if (m1) resuelto = { anilist: m1.id, mal: m1.idMal || null };
      // 2. Limpio de los adornos del sitio ("Sub Español", "Temporada 2"…):
      //    con ellos AniList muchas veces no halla nada.
      if (!resuelto && limpio && limpio !== title) {
        const lista2 = await buscarAniListAnime(limpio);
        const m2 = calzaListaAnime(lista2, limpio);
        if (m2) {
          resuelto = { anilist: m2.id, mal: m2.idMal || null };
          kino.log("resolver: hallado con el título limpio");
        }
      }
      // 3. Entre los +18 (tal cual y limpio), con la vara de siempre.
      if (!resuelto) {
        const adulto = await buscarAnimeAdulto(title)
          || (limpio && limpio !== title ? await buscarAnimeAdulto(limpio) : null);
        if (adulto) {
          resuelto = { anilist: adulto.id, mal: adulto.idMal || null };
          kino.log("resolver: anime +18 encontrado por título");
        }
      }
      // 4. MAL por título: guarda nombres en español entre sus alternativos;
      //    si trae el de AniList, se completa (y si no, solo MAL — algo es
      //    algo, y la lista de MAL es de MAL).
      if (!resuelto) {
        const malId = await buscarAnimeMAL(limpio || title);
        if (malId) {
          let a = null;
          try {
            const r = await fetchJson("https://graphql.anilist.co", {
              method: "POST",
              body: { json: { query: "query ($idMal: Int) { Media(idMal: $idMal) { id } }", variables: { idMal: malId } } }
            });
            if (r.data && r.data.Media) a = r.data.Media.id;
          } catch (e) { /* queda el id de MAL */ }
          resuelto = { anilist: a, mal: malId };
          kino.log("resolver: hallado en MAL por título", a ? "(con AniList)" : "(solo MAL)");
        }
      }
      // 5. Piso de compatibilidad: el primero del ranking de AniList, que
      //    era el único camino antes de la 0.12.0. Solo si nada verificó.
      //    v0.14.5 — con vara SUAVE: el log mostraba doramas («Doctor
      //    Crush», «Doctores», «Unforgettable Love») que AniList no
      //    conoce y a los que el piso les pegaba el primer resultado del
      //    ranking, sea o no la misma serie. Ahora el candidato pasa solo
      //    si se PARECE al título (calzaSuave); si no, no se marca.
      if (!resuelto && lista && lista.length && calzaSuave(lista[0], title)) {
        resuelto = { anilist: lista[0].id, mal: lista[0].idMal || null };
        kino.log("resolver: sin calce claro; por descarte, el primero del ranking");
      } else if (!resuelto && lista && lista.length) {
        kino.log("resolver: el primero del ranking no se parece al título; no se marca a ciegas");
      }
      // 6. v0.15.22 — LA IA, la misma ronda del manga: un título en
      //    español de una fuente de anime pocas veces lo halla AniList
      //    ni MAL, pero el nombre original (romaji/inglés) sí. Con el
      //    parecido obligatorio de siempre: un candidato que no comparte
      //    NI UNA palabra con el título es una alucinación y no se
      //    prueba en ninguna base. El fallo de la resolución entera ya
      //    vive 6 h en el caché: la IA no se repite en cada episodio.
      if (!resuelto) {
        const cands = await siaCandidatos(title, null);
        if (cands.length) {
          kino.log("resolver: la IA propuso " + cands.length + " nombres para «" + String(title).slice(0, 40) + "»");
        }
        for (let ci = 0; ci < cands.length && !resuelto; ci++) {
          const c = cands[ci];
          if (!parecidoIA(title, c)) continue;
          const listaIa = await buscarAniListAnime(c);
          const mIa = calzaListaAnime(listaIa, c);
          if (mIa) {
            resuelto = { anilist: mIa.id, mal: mIa.idMal || null };
            kino.log("resolver: la IA dio el nombre original («" + c.slice(0, 50) + "»)");
          }
          if (!resuelto) {
            const malIa = await buscarAnimeMAL(c);
            if (malIa) {
              let aIa = null;
              try {
                const r = await fetchJson("https://graphql.anilist.co", {
                  method: "POST",
                  body: { json: { query: "query ($idMal: Int) { Media(idMal: $idMal) { id } }", variables: { idMal: malIa } } }
                });
                if (r.data && r.data.Media) aIa = r.data.Media.id;
              } catch (e) { /* queda el id de MAL */ }
              resuelto = { anilist: aIa, mal: malIa };
              kino.log("resolver: MAL con el nombre de la IA («" + c.slice(0, 40) + "»)");
            }
          }
        }
      }
      if (resuelto) andarTemporada = true;
    }
  }

  if (resuelto && andarTemporada) {
    resuelto = await conTemporada(resuelto, temporada || 0);
  }

  if (resuelto && (resuelto.anilist || resuelto.mal)) {
    guardarJson(clave, { a: resuelto.anilist, m: resuelto.mal, ts: Date.now() }, 604800000);
    return resuelto;
  }
  guardarJson(clave, { fallo: Date.now() }, 21600000);
  return null;
}


// ---------- AniList ----------

async function enAniList(token, { anilistId, progress, status }) {
  await null;
  // El argumento progress solo viaja cuando hay un número: en un "start"
  // no se toca nada de progreso. Así nunca se manda un valor vacío que
  // AniList pueda rechazar en su validación.
  const variables = { id: anilistId, p: progress === null ? undefined : progress, s: status };
  const r = await fetchJson("https://graphql.anilist.co", {
    method: "POST",
    headers: { Authorization: "Bearer " + token },
    body: { json: {
      query: "mutation ($id: Int, $p: Int, $s: MediaListStatus) { SaveMediaListEntry(mediaId: $id, progress: $p, status: $s) { id } }",
      variables
    } }
  });
  if (!r.data || !r.data.SaveMediaListEntry) {
    const e = new Error("respuesta sin entrada");
    e.status = "sin-entrada";
    throw e;
  }
}

// ---------- MyAnimeList ----------

// El verificador PKCE de MAL: el reto del link de autorización es ESTE
// MISMO texto (MAL solo soporta el método "plain": reto = verificador).
const MAL_VERIFIER = "Wy6~bfhephcek4z8A9NsmgdVH-Ie1wBEJsWknXoS~0Kn6Yqn5cWjEEkdu2LiBKfg";

// El token de MAL vence (31 días): con el refresh token se renueva solo.
// Primer uso: si la persona pegó la dirección con el código de autorización
// en Ajustes, se canjea aquí automáticamente por refresh token.
async function malToken() {
  await null;
  const guardado = kino.storage.get("malAccessToken");
  if (guardado) return guardado;
  const cred = credencialesMAL();
  if (!cred) {
    const e = new Error("MAL sin sesión: toca el botón de Ajustes");
    e.status = "sin-credencial";
    throw e;
  }
  let refreshToken = kino.storage.get("malRefreshTokenRotado");

  // Canje del código de autorización: una sola vez. El refresh token que
  // entrega MAL queda guardado; ya no hace falta ningún reqbin.
  if (!refreshToken && codigoMAL()) {
    let r;
    try {
      // Cuerpo como formulario nativo del kit. SIN redirect_uri: según la
      // documentación de MAL, si la autorización no lo incluyó (nuestro
      // caso: una sola URL registrada), el canje debe omitirlo también.
      // El client secret va vacío con la app pública (sin secret): MAL
      // lo acepta así, y el code_challenge del botón hace el trabajo.
      r = await fetchJson("https://myanimelist.net/v1/oauth2/token", {
        method: "POST",
        body: { form: {
          grant_type: "authorization_code",
          client_id: cred.clientId,
          client_secret: cred.clientSecret,
          code: codigoMAL(),
          code_verifier: MAL_VERIFIER
        } }
      });
    } catch (e) {
      // MAL responde 401 cuando el código venció, ya se usó, o la pareja
      // Client ID + Secret no es la de la app que autorizó.
      const e2 = new Error(e.message.indexOf("401") >= 0
        ? "el código venció o ya se usó: autoriza de nuevo y pega la dirección nueva"
        : "canje falló: " + e.message.slice(0, 120));
      e2.status = e2.message;
      throw e2;
    }
    if (r.access_token && r.refresh_token) {
      // El access token de MAL vive 1 hora: se cachea la mitad de su vida
      // real (en milisegundos), con un mínimo de un minuto.
      const ttl = Math.max(Math.floor((r.expires_in || 3600) * 1000 / 2), 60000);
      try {
        kino.storage.set("malRefreshTokenRotado", r.refresh_token, { ttlMs: 2500000000 });
        kino.storage.set("malAccessToken", r.access_token, { ttlMs: ttl });
      } catch (e2) { /* cache llena */ }
      kino.log("mal: código canjeado, tokens guardados ✓");
      return r.access_token;
    }
    const e = new Error(r.error ? "código rechazado: " + r.error : "canje sin token");
    e.status = "código rechazado: " + (r.error || "sin respuesta") + " (venció o ya se usó)";
    throw e;
  }

  if (!refreshToken) {
    const e = new Error("sin código ni refresh token de MAL");
    e.status = "sin-credencial";
    throw e;
  }
  let r;
  try {
    r = await fetchJson("https://myanimelist.net/v1/oauth2/token", {
      method: "POST",
      body: { form: {
        grant_type: "refresh_token",
        client_id: cred.clientId,
        client_secret: cred.clientSecret,
        refresh_token: refreshToken
      } }
    });
  } catch (e) {
    const e2 = new Error(e.message.indexOf("401") >= 0
      ? "renovación rechazada (inicia sesión de nuevo)"
      : "renovación falló: " + e.message);
    e2.status = e2.message;
    throw e2;
  }
  if (!r.access_token) throw new Error("MAL no devolvió token");
  // Se guarda también el refresh token nuevo que entrega MAL en cada
  // renovación, y el token de acceso se cachea la mitad de su vida real.
  const ttl = Math.max(Math.floor((r.expires_in || 3600) * 1000 / 2), 60000);
  try {
    if (r.refresh_token) kino.storage.set("malRefreshTokenRotado", r.refresh_token, { ttlMs: 2500000000 });
    kino.storage.set("malAccessToken", r.access_token, { ttlMs: ttl });
  } catch (e2) { /* cache llena */ }
  return r.access_token;
}

async function enMAL(malId, { progress, status }) {
  await null;
  const enviar = async (token) => {
    return kino.fetch("https://api.myanimelist.net/v2/anime/" + malId + "/my_list_status", {
      method: "PUT",
      headers: { Authorization: "Bearer " + token },
      body: { form: { num_watched_episodes: progress, status: status } }
    });
  };
  let r = await enviar(await malToken());
  if (r.status === 401) {
    kino.storage.remove("malAccessToken");
    r = await enviar(await malToken());
  }
  if (!r.ok) {
    // MAL explica su rechazo en el cuerpo: se guarda literal para la
    // línea de Conexión (dice la causa exacta, no solo el número).
    let detalle = "";
    try { detalle = (r.text() || "").slice(0, 80); } catch (e2) { /* sin cuerpo */ }
    const e = new Error("MAL respondió " + r.status + " " + detalle);
    e.status = "lista " + r.status + " " + detalle.slice(0, 40);
    throw e;
  }
}

// ---------- manga: la puerta "manga" del protocolo ----------

// La 0.9.81 de Kino trae el protocolo entre plugins: AniTrack abre la
// puerta "manga" (dentro de enhancements["20"], invisible para los Kino
// viejos) y otro plugin — MangaTrack — avisa aquí cada capítulo que la
// persona abre. AniTrack busca la serie en AniList (por ids si vienen,
// por título si no) y marca el capítulo leído en las listas de manga de
// AniList y MAL. Nunca baja el progreso que ya había, y lo que no se
// puede cumplir se responde con un motivo, no con un error seco.

// Busca la serie: primero por ids (MangaDex los publica en cada serie),
// si no por título. Trae también el progreso actual en AniList
// (mediaListEntry, solo con token) para no rebajar la lista al releer
// un capítulo viejo.
async function resolverManga(anilistId, malId, title, token, alts, exigirCalza) {
  await null;
  // v0.15.21 — id muerto: AniList esconde de su API a las series
  // exclusivas o retiradas (el 182741 bangueaba 404 en cada pasada).
  // Ni gastar la llamada: se sigue por el título, como siempre.
  if (anilistId && idMuerto(anilistId)) anilistId = 0;
  const headers = token ? { Authorization: "Bearer " + token } : undefined;
  const campos = "id idMal title { romaji english native } synonyms mediaListEntry { progress }";
  let media = null;
  if (anilistId || malId) {
    const porId = anilistId
      ? { query: "query ($id: Int) { Media(id: $id, type: MANGA) { " + campos + " } }", variables: { id: anilistId } }
      : { query: "query ($idMal: Int) { Media(idMal: $idMal, type: MANGA) { " + campos + " } }", variables: { idMal: malId } };
    try {
      const r = await fetchJson("https://graphql.anilist.co", { method: "POST", headers: headers, body: { json: porId } });
      media = (r && r.data && r.data.Media) || null;
    } catch (e) {
      // v0.15.13 — el log ahora nombra al culpable: sin el id, un 404
      // así queda sin explicación (pasó el 16 dic a las 02:37).
      kino.log("manga: resolver por id falló (al " + (anilistId || 0) +
        ", mal " + (malId || 0) + "):", String((e && e.message) || e).slice(0, 120));
      // v0.15.21 — LA CURA DEL 404 ETERNO: un id que responde 404 es una
      // serie que la API de AniList esconde (exclusiva o retirada); el
      // puente la aprendió y desde entonces bangueaba en cada pasada. El
      // id se registra como muerto y el par aprendido que apunta a él
      // se DESAPRENDE: la próxima pasada ni lo llama.
      if (e && e.status === 404 && anilistId) marcarIdMuerto(anilistId);
    }
  }
  // v0.14.0 — si el camino por ids no dio fruto y hay título, SE SIGUE
  // con el título. El «else if» viejo lo dejaba fuera: ids muertos
  // (MangaDex publica enlaces de vez en cuando que ya no existen, como
  // el 211878 de «Un Gato Tranquilo») dejaban la serie sin hallar
  // aunque por su nombre sí estaba.
  if (!media && title) {
    try {
      const r = await fetchJson("https://graphql.anilist.co", {
        method: "POST", headers: headers,
        body: { json: { query: "query ($s: String) { Page(perPage: 10) { media(search: $s, type: MANGA, isAdult: false) { " + campos + " } } }", variables: { s: title } } }
      });
      media = elegirMedia(r && r.data && r.data.Page && r.data.Page.media, title);
      // v0.15.15 — EXIGIR CALCE (la llamada de la IA): elegirMedia se
      // queda con el primero de la lista cuando nadie calza (el ranking
      // de la búsqueda, de confianza razonable con un título real).
      // Pero con un candidato IA un «primero de la lista» puede ser una
      // alucinación que marca una serie parecida: con exigirCalza, el
      // hallazgo tiene que calzar de verdad (la vara suave) o no hay
      // hallazgo. El camino de siempre no cambia: exigirCalza solo lo
      // pide la ronda de la IA.
      if (media && exigirCalza && !calzaMedia(media, title) && !calzaSuave(media, title)) {
        media = null;
      }
      // v0.8.0 — segunda pasada SOLO entre manga +18: con el filtro de
      // siempre (isAdult: false) un manga adulto jamás salía por su
      // nombre — los +18 de LectorXd y compañía. Solo se acepta si el
      // título calza de verdad; nada de "el primero de la lista".
      if (!media) {
        try {
          const r2 = await fetchJson("https://graphql.anilist.co", {
            method: "POST", headers: headers,
            body: { json: { query: "query ($s: String) { Page(perPage: 10) { media(search: $s, type: MANGA, isAdult: true) { " + campos + " } } }", variables: { s: title } } }
          });
          const m2 = elegirMedia(r2 && r2.data && r2.data.Page && r2.data.Page.media, title);
          if (m2 && calzaMedia(m2, title)) {
            media = m2;
            kino.log("manga: encontrada entre los +18 de AniList");
          }
        } catch (e2) {
          kino.log("manga: pasada +18 falló:", String((e2 && e2.message) || e2).slice(0, 120));
        }
      }
      // v0.14.1 — LOS OTROS NOMBRES: candidatos que MangaTrack manda en
      // la puerta (inglés, original, romaji de la ficha de MangaDex) más
      // el título sin signos. Solo buscan cuando el título principal no
      // dio, y SOLO se acepta un hallazgo que calce de verdad con el
      // candidato (la vara de elegirMedia sin su red de «el primero de
      // la lista»: nada de marcar una serie parecida).
      if (!media) {
        const q0 = normTitulo(title);
        const candis = [];
        const empuja = (v) => {
          const s = String(v || "").trim().slice(0, 120);
          // v0.14.1 — el alfabeto original (coreano, japonés, chino…) no
          // deja huella en normTitulo: se admite si trae al menos dos
          // letras de cualquier escritura. El sin-signos se decide por
          // comparación CRUDA (la norma ya quita los signos: compararlos
          // normalizados lo borraba siempre).
          if (!s || s.length < 2) return;
          if (s === title) return;
          const nq = normTitulo(s);
          if (nq && nq === q0) return;
          for (let c = 0; c < candis.length; c++) {
            if (candis[c] === s) return;
            const nc = normTitulo(candis[c]);
            if (nq && nc && nq === nc) return;
          }
          candis.push(s);
        };
        const sSin = tituloSinSignos(title);
        // El sin-signos va DIRECTO (comparación cruda): es norma-igual al
        // título por definición, y su valor es probar la búsqueda sin
        // «¡!?» aunque la norma diga que es lo mismo.
        if (sSin && sSin !== title) candis.push(sSin);
        (Array.isArray(alts) ? alts : []).forEach(empuja);
        for (let c = 0; c < candis.length && c < 3 && !media; c++) {
          try {
            const r3 = await fetchJson("https://graphql.anilist.co", {
              method: "POST", headers: headers,
              body: { json: { query: "query ($s: String) { Page(perPage: 10) { media(search: $s, type: MANGA, isAdult: false) { " + campos + " } } }", variables: { s: candis[c] } } }
            });
            const m3 = elegirMedia(r3 && r3.data && r3.data.Page && r3.data.Page.media, candis[c]);
            const nativo = m3 && m3.title && m3.title.native && String(m3.title.native).trim() === candis[c];
            if (m3 && (calzaMedia(m3, candis[c]) || nativo)) {
              media = m3;
              kino.log("manga: hallada por su otro nombre («" + candis[c].slice(0, 40) + "»)");
            }
          } catch (e3) {
            kino.log("manga: pasada de otro nombre falló:", String((e3 && e3.message) || e3).slice(0, 120));
          }
        }
      }
    } catch (e) {
      kino.log("manga: búsqueda por título falló:", String((e && e.message) || e).slice(0, 120));
    }
  }
  if (!media) return null;
  return {
    anilist: media.id || null,
    mal: media.idMal || null,
    titulo: (media.title && media.title.romaji) || title,
    leido: (media.mediaListEntry && typeof media.mediaListEntry.progress === "number")
      ? media.mediaListEntry.progress : null
  };
}


// Marca un capítulo de manga en la lista de MAL: el endpoint de manga
// es PATCH con num_chapters_read (el de anime era PUT con episodios).
async function enMangaMAL(malId, progress, status) {
  await null;
  const enviar = async (token) => {
    return kino.fetch("https://api.myanimelist.net/v2/manga/" + malId + "/my_list_status", {
      method: "PATCH",
      headers: { Authorization: "Bearer " + token },
      body: { form: { num_chapters_read: progress, status: status } }
    });
  };
  let r = await enviar(await malToken());
  if (r.status === 401) {
    kino.storage.remove("malAccessToken");
    r = await enviar(await malToken());
  }
  if (!r.ok) {
    let detalle = "";
    try { detalle = (r.text() || "").slice(0, 80); } catch (e2) { /* sin cuerpo */ }
    const e = new Error("MAL respondió " + r.status + " " + detalle);
    e.status = "lista manga " + r.status;
    throw e;
  }
}

// Quita los adornos que ponen las fuentes al final del título —
// «(Sin Censura)», «(Novela)»… — porque AniList y MAL no los conocen y
// con ellos la serie jamás calza. Solo como SEGUNDA oportunidad: el
// título tal cual llegó se intenta primero.
function tituloLimpio(t) {
  let s = String(t || "").trim();
  let antes = "";
  while (antes !== s) {
    antes = s;
    s = s.replace(/\s*\([^()]{1,40}\)\s*$/, "").trim();
  }
  return s;
}

// Título normalizado para comparar: minúsculas, sin acentos y con solo
// letras y números (los signos y el espaciado de más sobran).
function normTitulo(s) {
  // v0.15.17 — LOS TONOS DEL PINYIN: AniList guarda los manhuas chinos
  // bajo su romanización y a veces lleva tonos («Juese Daolü», «Wǔ
  // Huáng Tǐzhì»…). La lista de siempre solo cubría los acentos del
  // español: un título con tonos jamás calzaba con el candidato sin
  // tonos de la IA o de la fuente. Ahora todos los tonos del pinyin
  // (ā á ǎ à, ē é ě è, ī í ǐ ì, ō ó ǒ ò, ū ú ǔ ù, ǖ ǘ ǚ ǜ) quedan
  // planos, igual que los acentos de siempre.
  const conA = "áàäâãāăǎ" + "éèëêēĕě" + "íìïîīǐ" + "óòöôõōŏǒ" + "úùüûūŭǔ" + "ǖǘǚǜ" + "ñçńǹň";
  const sinA = "aaaaaaaa" + "eeeeeee" + "iiiiii" + "oooooooo" + "uuuuuuu" + "uuuu" + "nncnn";
  const t = String(s || "").toLowerCase();
  let out = "";
  for (let i = 0; i < t.length; i++) {
    const j = conA.indexOf(t[i]);
    out += j >= 0 ? sinA[j] : t[i];
  }
  return out.replace(/[^a-z0-9]+/g, " ").trim();
}

// v0.14.0 — el título SIN los signos que MangaDex no traga en la
// búsqueda («!?», «¡¿», comillas…): norma para BUSCAR, no para
// comparar (la comparación ya es signa-neutral vía normTitulo).
function tituloSinSignos(t) {
  return String(t || "").replace(/[!?¡¿"'\u00ab\u00bb\u201c\u201d\u2018\u2019:;,.]+/g, " ").replace(/\s+/g, " ").trim();
}

// v0.13.2 — EL MAPA DE TÍTULOS. Hay series que las fuentes traen con el
// nombre traducido y el buscador de AniList no las halla así (el log del
// usuario las venía botando una y otra vez). Este mapa fija a mano las
// que se reportaron, con ids verificados uno a uno contra las páginas
// reales de AniList y MAL. Las llaves salen de normTitulo; mal: 0 = solo
// AniList (MAL se completa con el enlace del media si existe).
const MAPA_TITULOS = {
  "por que no haces que las gemelas sean tus novias juntas": { al: 177184, mal: 169628 },
  "te gusto yo no mi hija": { al: 118760, mal: 129795 },
  "despues de dejar de actuar como un perro me converti en un magnate celestial urbano": { al: 168137, mal: 0 },
  "mi ventana de estado se declaro en huelga": { al: 189358, mal: 0 },
  "operacion corazon acelerado": { al: 204586, mal: 189761 },
  // v0.13.3 — la segunda tanda del log del usuario (ids verificados
  // contra MangaDex/MAL, que publican los enlaces oficiales).
  "incluso en una historia de fantasmas tengo que trabajar": { al: 212562, mal: 193929 },
  "providencia de primer nivel cultiva en silencio durante miles de anos": { al: 154258, mal: 0 },
  "mi camino simulado hacia la inmortalidad": { al: 204126, mal: 0 },
  "a lifelong yearning for you": { al: 0, mal: 192743 },
  "como convertirse en un empleado legendario": { al: 180580, mal: 170073 },
  "taste folder zip": { al: 210119, mal: 0 },
  // v0.14.0 — la tercera tanda del log (ids verificados en vivo contra
  // los enlaces oficiales de MangaDex): con los signos del título el
  // puente la botaba; con el mapa resuelve a la primera.
  "watashi no koto suki janakatta no ka yo": { al: 200432, mal: 191089 },
  // v0.14.2 — la cuarta tanda del log (ids verificados en vivo contra las
  // fichas oficiales de AniList y MAL): tres series con título español
  // que AniList guarda por su nombre en inglés; el mapa del código las
  // resuelve a la primera, sin vínculo a mano.
  "soy invencible cuando estoy con mi diosa": { al: 189221, mal: 0 },
  "el asesino que reencarno como un genio espadachin": { al: 168823, mal: 162380 },
  "regresion absoluta": { al: 180891, mal: 172750 },
  // v0.14.4 — la quinta tanda del log (28-29 nov): títulos en español (o
  // recortados por la fuente) que ni AniList, ni MAL, ni el puente de
  // MangaDex hallan por ese nombre. Ids verificados contra las páginas
  // oficiales (anilist.co/manga/<id>, myanimelist.net/manga/<id>) y los
  // enlaces oficiales de MangaDex. al: 0 = la serie NO está en AniList o
  // aún no la verificamos ahí: se marca solo en MAL, como siempre.
  "reencarnacion del emperador inmortal": { al: 116365, mal: 0 },
  "el regreso del emperador inmortal": { al: 116365, mal: 0 },
  "how a demon hunter survives": { al: 208364, mal: 0 },
  "los breakers": { al: 197888, mal: 187256 },
  "quiero sellar el cielo": { al: 105953, mal: 0 },
  "recogi a una autoproclamada demonio celestial": { al: 162391, mal: 0 },
  "el apostol rebelde de la diosa de la abundancia": { al: 198410, mal: 191450 },
  "como criar villanos correctamente": { al: 201009, mal: 188109 },
  "mitsuha ahorrando 80 000 monedas de oro en otro mundo para morir": { al: 101715, mal: 111466 },
  "tensei goblin da kedo shitsumon aru": { al: 120236, mal: 126524 },
  "el joven doctor milagroso y demoniaco del murim": { al: 0, mal: 180339 },
  // v0.14.5 — la sexta tanda del log (12-13 dic): los 4 mangas con título
  // en español que el log reportó como «sin hallazgo claro». Ids
  // verificados en vivo contra WEBTOON/MangaDex/MAL/anilist.co: el slug
  // «hogamdoro-skill-boksa» de MangaDex ES el romaji de AniList 217660,
  // y la sinopsis de WEBTOON de Maybe Undefeatable (MAL 176975) es
  // idéntica letra por letra a la de la fuente española. al: 0 = la serie
  // aún no se verificó en AniList: se marca solo en MAL.
  "copiando habilidades con afinidad": { al: 217660, mal: 196874 },
  "manual de reeducacion de damas nobles": { al: 206766, mal: 190681 },
  "descubri que era la hija de un actor top": { al: 0, mal: 190193 },
  "no soy una leyenda marcial": { al: 0, mal: 176975 },
  // v0.15.10 — la séptima tanda del log (15 dic): los títulos que el
  // resolutor botó una y otra vez, con ids verificados contra las fichas
  // oficiales de AniList y MAL. «Sueños en libertad» solo tiene MAL
  // verificado (Dreaming Freedom, 147636): el camino por idMal completa
  // el id de AniList solo. Los manhua que NO están en AniList ni MAL
  // («An Evil Master and His Disciples», «Después de Obtener Riqueza y
  // Libertad…») no van aquí: para esos está el puente de MangaBaka.
  "suenos en libertad": { al: 0, mal: 147636 },
  "como hacer dormir a la reina de la luna": { al: 214107, mal: 193838 },
  "el algoritmo del primer amor": { al: 215975, mal: 0 },
  "callate dragona malvada ya no quiero criar hijos contigo": { al: 182852, mal: 0 },
  "el poema de un corazon palpitante": { al: 187459, mal: 181148 },
  // v0.15.13 — la octava tanda del log (16 dic, 02:34-02:37, ya con la
  // 0.15.12 activa): ids verificados hoy contra las fichas oficiales
  // (anilist.co/manga/<id> y myanimelist.net/manga/<id>). «El
  // Apocalipsis Ya Está Aquí» = «The End Has Come» / «Jongmari
  // Chajawassda» (AniList 189981, MAL 180788). «Take The Fairies Of The
  // Cultivation World To Be Invincible» = «Daizhe Xiuzhen Jie Xianzimen
  // Tianxia Wudi» (AniList 148617; la serie no existe en MAL).
  // «An Evil Master and His Disciples» = «Fanpai Shizun De Wo Dai Zhe
  // Tudi Men Tian Xia Wu Di» (AniList 154726; tampoco está en MAL).
  // «Después de Obtener Riqueza y Libertad…» sigue sin AniList ni MAL
  // (verificado hoy): para esa, solo el puente de MangaBaka.
  "el apocalipsis ya esta aqui": { al: 189981, mal: 180788 },
  "take the fairies of the cultivation world to be invincible": { al: 148617, mal: 0 },
  "an evil master and his disciples": { al: 154726, mal: 0 },
  // v0.15.15 — la novena tanda del log (30-dic, fuente MangaOni): los
  // manhuas/manhwas con título en español que el resolutor botó y ni la
  // IA halló. Ids verificados contra los enlaces oficiales de MangaDex
  // (links.al / links.mal de la ficha). «Esfuerzo De Los Profesores» =
  // «Tutor's Efforts : A Million-Dollar Mission» / «선생님의 노력»
  // (AniList 180972; MAL se completa solo con el enlace del media).
  // Las dos variantes del villano («heroína» y el «heroe» que trae la
  // fuente) apuntan a la misma obra.
  "me converti en el villano con el que la heroina esta obsesionada": { al: 199014, mal: 187168 },
  "me converti en el villano con el que la heroe esta obsesionada": { al: 199014, mal: 187168 },
  "esfuerzo de los profesores": { al: 180972, mal: 0 },
  // v0.15.17 — la décima tanda (30-dic por la noche): «Cultivo Dual con
  // mi HAREM de Bellezas Inmortales» está en AniList bajo un pinyin que
  // nadie adivinaría: «Juese Daolü Dou Shuo Wu Huang Tizhi Wudi»
  // (绝色道侣都说吾皇体质无敌, MangaDex 553e433d…, la descripción de
  // Lin Xing es la misma que la ficha de la fuente). Ids verificados
  // contra el links.al de la ficha oficial de MangaDex; sin enlace de
  // MAL (la serie no existe allí).
  "cultivo dual con mi harem de bellezas inmortales": { al: 161417, mal: 0 },
  // v0.15.18 — la undécima tanda (31-dic, fuente ZonaTMO):
  // «APOCALYPSE NI ZANKOU NO KOI WO» es «Apokaripusu ni Zanko no Koi
  // o.» (アポカリプスに残光の恋を。, al 221826 / mal 199061); «Mi ventana
  // de estado está en huelga» (así la titula ZonaTMO) es «My Status
  // Window Went on Strike» (내 상태창이 파업했다, al 189358 — ya estaba
  // en el mapa con el nombre que le puso otra traducción); «Juese Daolü
  // Dou Shuo Wu Huang Tizhi Wudi» es el pinyin con el que ZonaTMO
  // lista la misma serie de la décima tanda (al 161417); y «Skill of
  // Lure» entra para no depender de las búsquedas que el 429 botaba
  // (al 86214 / mal 88991). Ids verificados contra los enlaces
  // oficiales de MangaDex.
  "apocalypse ni zankou no koi wo": { al: 221826, mal: 199061 },
  "mi ventana de estado esta en huelga": { al: 189358, mal: 0 },
  "juese daolu dou shuo wu huang tizhi wudi": { al: 161417, mal: 0 },
  "skill of lure": { al: 86214, mal: 88991 },
  // v0.15.19 — la decimosegunda tanda (31-dic, revisión profunda de
  // ZonaTMO): ids verificados contra los enlaces oficiales de
  // MangaDex (attributes.links). «Doomsday: Virus Monarch» trae su
  // propio título español oficial «Apocalipsis total: Soy el Monarca
  // del Virus» y el portugués «Eu Sou o Rei dos Vírus»; «Mr. Magical
  // Girl» es 마법소녀 아저씨; «After Becoming Financially Free, They
  // Offered Their Loyalty» traduce palabra por palabra el título que
  // ZonaTMO le puso; «Mr. Kang» es 35세 강무열, única con ese nombre.
  "soy el rey de los virus": { al: 177363, mal: 0 },
  "sr chica magica": { al: 184163, mal: 176099 },
  "me ofrecieron su lealtad despues de que obtuviera mucho dinero": { al: 189980, mal: 0 },
  "sr kang": { al: 118518, mal: 0 },
  // v0.15.21 — la decimotercera tanda (31-dic, log de la noche): ids
  // verificados en vivo contra AniList y MAL. «Mi Esposa Es Una Líder
  // Mahayana» es 我的妻子是大乘期大佬 (al 193442, MAL no la tiene);
  // «Mi esposa y yo dominamos los Tres Reinos» es «Ace the Three
  // Realms with My Wife» (al 205291, sin MAL); «Sobreviviendo en un
  // Juego de Terror de RPG Maker» es «Surviving a Horror RPG» de
  // Corea (al 215901 / mal 196087); «Mahou to hajimeru RPG» es como
  // el lector escribe «Maou to Hajimeru RPG» (al 200004 / mal
  // 187725); «Soy un magnate en el Otro Mundo» es «Wo Zai Yijie Dang
  // Daheng» (al 162977, sin MAL); «Mi Harem Me Hizo NTR Con El Heroe
  // Rencarnado…» solo existe en MAL (mal 177999; la llave corta cubre
  // el rencarnado/reencarnado del lector por el emparejamiento por
  // prefijo). Quedaron fuera por honestidad (no existen hoy en
  // AniList ni MAL): «La Reina Demonio transmigró como mi Jefa» (su
  // 182741 está escondido de la API), «The Girls' Nest», «Mi Streamer
  // Favorita», «Mi Ex Quiere Matarme», «Speedrun Para Ser Inmortal»,
  // «El Cuñado Más Fuerte De La Historia», «El veterano de la
  // academia rompe el juego», «Sistema de Retorno Múltiple», «Soy un
  // Magnate Divino, Es Lógico que Sea un Canalla, ¿No?» y las dos
  // pasadas +18 del arranque del log.
  "mi esposa es una lider mahayana": { al: 193442, mal: 0 },
  "mi esposa y yo dominamos los tres reinos": { al: 205291, mal: 0 },
  "sobreviviendo en un juego de terror de rpg maker": { al: 215901, mal: 196087 },
  "mahou to hajimeru rpg": { al: 200004, mal: 187725 },
  "soy un magnate en el otro mundo": { al: 162977, mal: 0 },
  "mi harem me hizo ntr con el heroe re": { al: 0, mal: 177999 },
  // v0.15.22 — la tanda decimocuarta (31-dic, segunda pasada del log de la
  // mañana): ids verificados en vivo contra AniList/MAL y la API de
  // MangaBaka (que ahora también se consulta por el nombre coreano/chino).
  // «Yancha Gal no Anjo-san (Serie)» es «Yancha Gal no Anjou-san» (al
  // 101315 / mal 111357: el lector la escribe sin la u y con el adorno
  // «(Serie)»; la llave corta calza por prefijo); «La Reina del Ring» es
  // «THE KING» de Semo (더킹, la boxeadora Kang Ha-na de Naver, al
  // 213291); «Diario Del Mánager De Ídolos» es «Diary of an Idol Manager»
  // (el grupo Sepia, al 218228); «Mi Ex Quiere Matarme» es «Sign-In for
  // 90,000 Years» (签到九万年，前任道侣要砍死我, al 202744); «Speedrun
  // Para Ser Inmortal» es «Su Tong Xiu Xian» (速通修仙, al 205281); «El
  // veterano de la academia rompe el juego» es «Academy Goinmuri Da
  // Haemeogeum» (아카데미 고인물이 다 해먹음, al 221660). Todas sin MAL.
  // Siguieron fuera por honestidad: «The Girls' Nest», «Mi Streamer
  // Favorita» y «El Cuñado Más Fuerte De La Historia» (MangaBaka las
  // conoce PERO sin enlaces a AniList ni MAL: no hay dónde marcar).
  "yancha gal no anjo san": { al: 101315, mal: 111357 },
  "la reina del ring": { al: 213291, mal: 0 },
  "diario del manager de idolos": { al: 218228, mal: 0 },
  "mi ex quiere matarme": { al: 202744, mal: 0 },
  "speedrun para ser inmortal": { al: 205281, mal: 0 },
  "el veterano de la academia rompe el juego": { al: 221660, mal: 0 },
  // v0.15.23 — la tanda decimoquinta (1-ene, tercera pasada del log):
  // ids verificados con la API de MangaBaka, AniShiro y la búsqueda web.
  // «Diario de la Juventud» es «Youth Diary» (청춘일지, el manhwa de Go
  // Dabom de Ssorim: al 155442, mal 179757); «El experto sin igual
  // solo quiere ir a casa y cultivar» es «Jue Shi Qiangzhe Zhi Xiang
  // Huijia Zhongtian» (绝世强者只想回家种田, el manhua de Chen Fan: al
  // 160142, sin MAL; la llave calza también cuando la fuente recorta el
  // título a 40 letras, por el prefijo largo); «Caifu Ziyou Hou, Tamen
  // Xianshangle Zhong…» es la MISMA serie que «Me ofrecieron su
  // lealtad…» (al 189980: una fuente la trae en pinyin, la otra en
  // español); «APOCALYPSE NI ZANKOU NO KOI WO» es «Apocalypse ni Zankou
  // no Koi wo.» (アポカリプスに惨虐な恋を, al 221826, mal 199061): la
  // tanda once la guardó bajo el romaji «apokaripusu» y el romaji
  // mayúscula del lector jamás calzaba. Siguieron fuera por honestidad:
  // «Sistema de Retorno Múltiple» (末世多倍返还系统: ni AniList ni MAL
  // la tienen), «You Have Been Defended» (너희들은 변호됐다: novela
  // coreana sin ficha) y «Moto Shachiku, Saikyou no Maryuu ni Tensei
  // Shite Yuusha no [Shishou] Yarasete Moraimasu» (demasiado nueva:
  // cuando MAL la agregue, la caché negativa la reintentará sola).
  "diario de la juventud": { al: 155442, mal: 179757 },
  "el experto sin igual solo quiere ir a casa y cultivar": { al: 160142, mal: 0 },
  "caifu ziyou hou tamen xianshangle": { al: 189980, mal: 0 },
  "apocalypse ni zankou": { al: 221826, mal: 199061 }
};
// ¿Este título está en el mapa? Devuelve { al, mal } o null. Segunda
// pasada por prefijo: si la fuente recorta el título, la llave más
// larga que arranca igual basta (con 12 letras o más, nada de aceptar
// por parecido vago).
function idsDelMapa(t) {
  const q = normTitulo(t);
  if (MAPA_TITULOS[q]) return MAPA_TITULOS[q];
  // v0.13.4 — el mapa que aprende: lo enseñado vale como el a mano.
  const ap = idsAprendidas(q, 0);
  if (ap) return ap;
  let mejor = null;
  for (const k in MAPA_TITULOS) {
    if (k.length >= 12 && q.length >= 12 && (k.indexOf(q) === 0 || q.indexOf(k) === 0)) {
      if (!mejor || k.length > mejor.length) mejor = k;
    }
  }
  if (mejor) return MAPA_TITULOS[mejor];
  return idsAprendidas(q, 1);
}

// ¿El candidato calza con el título de verdad? (exacto tras normalizar,
// o uno contiene al otro con 10 letras o más). Es la misma vara de
// elegirMedia, sin su red de "el primero de la lista": para las series
// +18 nada de aceptar por parecido vago — si no calza, no se marca.
// v0.14.5 — vara suave para el piso de compatibilidad del resolutor de
// anime: el candidato pasa solo si se PARECE al título. La regla: todas
// las palabras de 3+ letras del título buscado deben aparecer en ALGÚN
// nombre del candidato (romaji, inglés, nativo o sinónimo). Con un título
// real («Hyouka», «Kikansha no Mahou…») pasa sin apretar; con un dorama
// o un video cualquiera que AniList no conoce («Doctor Crush»), el primer
// resultado del ranking ya no se marca por descarte ciego.
// v0.15.23 — LA VARA DEL TRADUCTOR. Los nombres que trae la ficha de
// MangaBaka (el traductor) no son del lector ni de la IA: se prueban
// con una vara propia. Un nombre latino o romaji calza con la vara de
// siempre (calzaMedia). Un nombre en escritura nativa (coreano,
// japonés, chino) solo calza si la ficha hallada LO LLEVA tal cual
// entre sus nombres (native, romaji, inglés o sinónimo) o comparte con
// él al menos dos caracteres de esa escritura: el «primero de la
// lista» no basta cuando el nombre vino de otra base.
function caracteresCjk(s) {
  return String(s || "").split("").filter(function (ch) {
    const c = ch.charCodeAt(0);
    return (c >= 0x3040 && c <= 0x30ff) || (c >= 0x3400 && c <= 0x9fff)
      || (c >= 0xac00 && c <= 0xd7af) || (c >= 0xf900 && c <= 0xfaff);
  });
}
function calzaNombreBaka(m, nombre) {
  const n = String(nombre || "").trim();
  if (!n || !m) return false;
  if (normTitulo(n)) return calzaMedia(m, n);
  const suyas = [];
  if (m.title) suyas.push(m.title.native, m.title.romaji, m.title.english);
  (Array.isArray(m.synonyms) ? m.synonyms : []).forEach(function (x) { suyas.push(x); });
  for (let i = 0; i < suyas.length; i++) {
    const s = String(suyas[i] || "");
    if (!s) continue;
    if (s.indexOf(n) >= 0) return true;
  }
  const mios = caracteresCjk(n);
  if (mios.length < 2) return false;
  for (let i = 0; i < suyas.length; i++) {
    const cs = caracteresCjk(suyas[i]);
    let juntos = 0;
    for (let j = 0; j < cs.length; j++) {
      if (mios.indexOf(cs[j]) >= 0) juntos++;
    }
    if (juntos >= 2) return true;
  }
  return false;
}

function calzaSuave(m, title) {
  if (!m) return false;
  const q = normTitulo(title);
  if (!q) return false;
  const tokens = q.split(" ").filter(function (t) { return t.length >= 3; });
  if (!tokens.length) return false;
  const nombres = [m && m.title && m.title.romaji, m && m.title && m.title.english,
    m && m.title && m.title.native].concat((m && m.synonyms) || []);
  for (let i = 0; i < nombres.length; i++) {
    const nt = normTitulo(nombres[i]);
    if (!nt) continue;
    let todas = true;
    for (let t = 0; t < tokens.length; t++) {
      if (nt.indexOf(tokens[t]) < 0) { todas = false; break; }
    }
    if (todas) return true;
    // Segunda vía: contención larga (la misma vara de calzaMedia), para
    // cuando el título trae adornos que el candidato no tiene («… S2
    // Latino» vs «Kikansha no Mahou wa Tokubetsu desu»).
    if (nt.length >= 10 && q.length >= 10 && (nt.indexOf(q) >= 0 || q.indexOf(nt) >= 0)) return true;
  }
  return false;
}

function calzaMedia(m, title) {
  if (!m) return false;
  const q = normTitulo(title);
  if (!q) return true;   // sin título no hay con qué comparar: pasa
  const nombres = [m && m.title && m.title.romaji, m && m.title && m.title.english,
    m && m.title && m.title.native]
    .concat((m && m.synonyms) || []);
  for (let t = 0; t < nombres.length; t++) {
    const nt = normTitulo(nombres[t]);
    if (!nt) continue;
    if (nt === q) return true;
    if (nt.length >= 10 && q.length >= 10 && (nt.indexOf(q) >= 0 || q.indexOf(nt) >= 0)) return true;
  }
  return false;
}

// De los candidatos de AniList elige el que mejor calza con el título
// que llegó (romaji, inglés o sinónimo): si ninguno calza claro se
// queda con el primero, que es el ranking de la propia búsqueda.
function elegirMedia(lista, title) {
  const q = normTitulo(title);
  if (!q) return lista[0];
  for (let i = 0; i < lista.length; i++) {
    const m = lista[i];
    const nombres = [m && m.title && m.title.romaji, m && m.title && m.title.english,
      m && m.title && m.title.native]
      .concat((m && m.synonyms) || []);
    for (let t = 0; t < nombres.length; t++) {
      const nt = normTitulo(nombres[t]);
      if (!nt) continue;
      if (nt === q) return m;
      if (nt.length >= 10 && q.length >= 10 && (nt.indexOf(q) >= 0 || q.indexOf(nt) >= 0)) return m;
    }
  }
  return lista[0];
}

// Busca una serie de manga en MAL por título y devuelve su id SOLO si
// el match es claro (título exacto tras normalizar, o uno único que
// contiene al otro): si hay duda, no marca nada en MAL — mejor
// quedarse corto que marcar una serie equivocada.
async function buscarMangaMAL(titulo) {
  await null;
  try {
    // v0.7.3 — MAL responde 400 a las búsquedas de títulos larguísimos:
    // se busca por el comienzo del título (64 letras bastan para que sus
    // resultados sean los mismos) y el emparejamiento sigue siendo con
    // el título completo.
    const r = await kino.fetch("https://api.myanimelist.net/v2/manga?q=" + encodeURIComponent(String(titulo).slice(0, 64))
      + "&limit=8&fields=id,title,alternative_titles", {
      // v0.15.15 — tope propio: el log del 30-dic la mostró colgada
      // («the request took too long») hasta que Kino la cortó.
      timeoutMs: 10000,
      headers: { Authorization: "Bearer " + (await malToken()) }
    });
    if (!r.ok) { kino.log("manga: búsqueda en MAL HTTP " + r.status); return null; }
    const j = r.json();
    const datos = (j && j.data) || [];
    if (!Array.isArray(datos) || !datos.length) return null;
    const q = normTitulo(titulo);
    if (!q) return null;
    let mejor = null, mejorP = 0, empate = false;
    for (let i = 0; i < datos.length; i++) {
      const nodo = datos[i] && datos[i].node;
      if (!nodo || !nodo.id) continue;
      const alt = (nodo.alternative_titles && nodo.alternative_titles.synonyms) || [];
      const titulos = [nodo.title, nodo.alternative_titles && nodo.alternative_titles.en,
        nodo.alternative_titles && nodo.alternative_titles.ja].concat(alt);
      let p = 0;
      for (let t = 0; t < titulos.length; t++) {
        const nt = normTitulo(titulos[t]);
        if (!nt) continue;
        if (nt === q) { p = 3; break; }
        if (nt.length >= 10 && q.length >= 10 && (nt.indexOf(q) >= 0 || q.indexOf(nt) >= 0)) p = Math.max(p, 2);
      }
      if (p > mejorP) { mejorP = p; mejor = nodo.id; empate = false; }
      else if (p > 0 && p === mejorP && nodo.id !== mejor) empate = true;
    }
    if (mejor && mejorP >= 2 && !empate) return mejor;
    return null;
  } catch (e) {
    kino.log("manga: búsqueda en MAL falló:", String((e && e.message) || e).slice(0, 80));
    return null;
  }
}

// v0.10.0 — el puente de MangaDex: busca la serie por título en
// MangaDex, que guarda cada serie con su nombre en TODOS sus idiomas
// (original japonés/chino/coreano, inglés, español…) y publica en sus
// «links» los ids EXACTOS de AniList y MAL. Con eso un título en
// español halla su equivalente original y los ids vienen de un
// metadato verificado, no de un parecido de nombre. La misma vara de
// siempre: exacto tras normalizar o contención de 10 o más, solo si
// calza de verdad y SIN empate (nada de marcar una serie parecida).
// Caché de éxitos (7 días) y de fallos (6 h) en el almacén local.
async function idsMangaDex(titulo, alts) {
  await null;
  const t = String(titulo || "").trim();
  if (!t) return null;
  const clave = "mdIds:" + t.slice(0, 80);
  let cache = null;
  try { cache = leerJson(clave); } catch (e) { cache = null; }
  if (cache && typeof cache === "object") {
    if (cache.al || cache.mal) return cache;
    if (cache.fallo && Date.now() - cache.fallo < 6 * 3600000) return null;
  }
  try {
    // v0.14.4 — CADENA DE TÉRMINOS, no dos pasadas a ciegas: el título tal
    // cual, el sin signos, y los OTROS NOMBRES que manda el lector
    // (inglés, original, romaji: MangaDex los traga mucho mejor que una
    // oración en español, verificado en vivo). La v0.14.0 solo probaba el
    // sin signos si la primera búsqueda venía VACÍA: con resultados que
    // no calzaban se rendía igual. Ahora la cadena sigue mientras NADIE
    // calce de verdad, y sube a 8 las candidatas por término.
    const terminos = [t];
    const tSin = tituloSinSignos(t);
    if (tSin && tSin !== t) terminos.push(tSin);
    (Array.isArray(alts) ? alts : []).forEach((a) => {
      const s = String(a || "").trim().slice(0, 120);
      if (s && s.length >= 2 && terminos.indexOf(s) < 0 && terminos.length < 6) terminos.push(s);
    });
    let hallado = null;
    for (let ti = 0; ti < terminos.length && !hallado; ti++) {
      let j = null;
      try {
        j = await fetchJson("https://api.mangadex.org/manga?limit=8&title=" + encodeURIComponent(terminos[ti])
          + "&contentRating[]=safe&contentRating[]=suggestive&contentRating[]=erotica&contentRating[]=pornographic");
      } catch (e1) { continue; }
      const datos = (j && j.data) || [];
      if (!datos.length) continue;
      const q = normTitulo(terminos[ti]);
      if (!q) continue;
      if (ti > 0) kino.log("manga: puente MangaDex, pasada " + (ti + 1) + " con otra variante del título");
      const calzan = [];
      for (let i = 0; i < datos.length; i++) {
        const a = datos[i] && datos[i].attributes;
        if (!a) continue;
        const nombres = Object.keys(a.title || {}).map((k) => a.title[k])
          .concat((a.altTitles || []).map((o) => o && Object.keys(o).length ? o[Object.keys(o)[0]] : ""));
        let p = 0;
        for (let n = 0; n < nombres.length; n++) {
          const nt = normTitulo(nombres[n]);
          if (!nt) continue;
          if (nt === q) { p = 3; break; }
          if (nt.length >= 10 && q.length >= 10 && (nt.indexOf(q) >= 0 || q.indexOf(nt) >= 0)) p = Math.max(p, 2);
        }
        if (p >= 2) calzan.push({ dato: datos[i], p: p, conEnlaces: !!(a.links && (a.links.al || a.links.mal)) });
      }
      if (!calzan.length) continue;
      // v0.14.4 — el empate ya no es muerte automática: entre calces del
      // mismo nivel gana la que traiga enlaces oficiales al/mal (metadato
      // verificado). Solo el empate sin desempate posible se rechaza,
      // como siempre: nada de marcar una serie parecida.
      calzan.sort((x, y) => (y.p - x.p) || ((y.conEnlaces ? 1 : 0) - (x.conEnlaces ? 1 : 0)));
      const tope = calzan[0];
      const empate = calzan.some((c, i) => i > 0 && c.p === tope.p && c.conEnlaces === tope.conEnlaces);
      if (!empate) hallado = tope.dato;
    }
    if (hallado) {
      const Lk = (hallado.attributes && hallado.attributes.links) || {};
      const idDe = (v) => { const mm = String(v || "").match(/(\d+)\D*$/); return mm ? parseInt(mm[1], 10) : 0; };
      const ids = { al: idDe(Lk.al), mal: idDe(Lk.mal) };
      if (ids.al || ids.mal) {
        guardarJson(clave, ids, 604800000);
        kino.log("manga: puente MangaDex ✓ «" + t.slice(0, 40) + "»: al " + ids.al + ", mal " + ids.mal);
        return ids;
      }
      // v0.14.1 — hallazgo SIN enlaces: la serie sí está en MangaDex
      // (calzó por nombre) pero su ficha no trae al/mal. Sus OTROS
      // nombres (inglés, original, romaji) viajan para que AniList los
      // pruebe — el título en español que llegó ya demostró no hallar.
      // Sin ids no hay nada que cachear: la siguiente llamada repetirá
      // la búsqueda (solo pasa en caminos de fracaso).
      const aM = hallado.attributes || {};
      const q2 = normTitulo(t);
      const nombres = [];
      const empuja = (v) => {
        const s = String(v || "").trim().slice(0, 120);
        if (!s || s.length < 2 || s === t) return;
        const nq = normTitulo(s);
        if (nq && nq === q2) return;
        for (let c = 0; c < nombres.length; c++) {
          if (nombres[c] === s) return;
          const nc = normTitulo(nombres[c]);
          if (nq && nc && nq === nc) return;
        }
        nombres.push(s);
      };
      Object.keys(aM.title || {}).forEach((k) => empuja(aM.title[k]));
      (aM.altTitles || []).forEach((o) => { if (o && Object.keys(o).length) empuja(o[Object.keys(o)[0]]); });
      if (nombres.length) return { al: 0, mal: 0, nombres: nombres.slice(0, 4) };
    }
    guardarJson(clave, { fallo: Date.now() }, 21600000);
    kino.log("manga: puente MangaDex sin hallazgo claro para «" + t.slice(0, 40) + "»");
  } catch (e) {
    kino.log("manga: puente MangaDex falló:", String((e && e.message) || e).slice(0, 100));
  }
  return null;
}

// v0.15.10 — el puente de MangaBaka: la base de datos abierta que junta
// manga, manhwa y manhua (incluidos los que AniList ni MAL conocen) y
// publica en cada serie un mapa «source» con sus ids EXACTOS de AniList,
// MAL, MangaUpdates y más. API pública sin llave: GET /v1/series/search
// en api.mangabaka.org (el host api.mangabaka.dev viejo está deprecado).
// La misma vara de calce del puente de MangaDex: exacto tras normalizar
// o contención de 10+, y NADA de marcar por parecido vago. Si MangaBaka
// conoce la serie pero no tiene id de AniList ni MAL, no hay dónde
// marcar: se avisa y se cachea el fallo para no martillar la API.
// Caché de éxitos (7 días) y de fallos (6 h) en el almacén local.
async function idsMangaBaka(titulo, alts) {
  await null;
  const t = String(titulo || "").trim();
  if (!t) return null;
  const clave = "mbIds:" + t.slice(0, 80);
  let cache = null;
  try { cache = leerJson(clave); } catch (e) { cache = null; }
  if (cache && typeof cache === "object") {
    if (cache.al || cache.mal) return cache;
    if (cache.fallo && Date.now() - cache.fallo < 6 * 3600000) return null;
    // v0.15.23 — los nombres del traductor también viven en el caché:
    // la ficha sin enlaces se pidió UNA vez y sus nombres nativos
    // sirven seis horas sin volver a tocar la API.
    if (Array.isArray(cache.nombres) && cache.nombres.length) return { al: 0, mal: 0, nombres: cache.nombres };
  }
  // Cadena de términos como en MangaDex: título tal cual, sin signos y
  // los otros nombres del lector (MangaBaka guarda títulos en muchos
  // idiomas, pero el español de las fuentes no siempre está).
  const terminos = [t];
  const tSin = tituloSinSignos(t);
  if (tSin && tSin !== t) terminos.push(tSin);
  (Array.isArray(alts) ? alts : []).forEach((s) => {
    const v = String(s || "").trim().slice(0, 120);
    if (v && terminos.indexOf(v) < 0 && terminos.length < 4) terminos.push(v);
  });
  for (let ti = 0; ti < terminos.length; ti++) {
    try {
      const url = "https://api.mangabaka.org/v1/series/search?q=" +
        encodeURIComponent(terminos[ti].slice(0, 120)) + "&limit=5";
      const r = await fetchJson(url);
      // La respuesta trae las series en un arreglo; el nombre del campo
      // no está congelado en la documentación, así que se acepta el
      // primero que venga (items/results/data/series).
      const lista = r && (Array.isArray(r.items) ? r.items
        : Array.isArray(r.results) ? r.results
        : Array.isArray(r.data) ? r.data
        : Array.isArray(r.series) ? r.series : null);
      if (!lista) { kino.log("manga: puente MangaBaka respondió sin lista de series"); continue; }
      for (let i = 0; i < lista.length; i++) {
        const s = lista[i] || {};
        const nombres = [s.title, s.native_title, s.romanized_title]
          .concat(Array.isArray(s.secondary_titles)
            ? s.secondary_titles.map((x) => (x && (x.title || x)) || "") : []);
        const q = normTitulo(terminos[ti]);
        let calza = false;
        for (let n = 0; n < nombres.length && !calza; n++) {
          const nt = normTitulo(nombres[n]);
          if (!nt) continue;
          if (nt === q) calza = true;
          else if (nt.length >= 10 && q.length >= 10 && (nt.indexOf(q) >= 0 || q.indexOf(nt) >= 0)) calza = true;
        }
        if (!calza) continue;
        const src = s.source || {};
        const de = (x) => { const v = x && typeof x === "object" ? x.id : x; const n = Number(v); return isFinite(n) && n > 0 ? n : 0; };
        const al = de(src.anilist), mal = de(src.my_anime_list);
        if (!al && !mal) {
          kino.log("manga: MangaBaka la conoce («" + String(s.title || "").slice(0, 40) +
            "») pero no está en AniList ni MAL: no hay dónde marcar");
          // v0.15.23 — EL TRADUCTOR: sin enlaces no hay ids, pero la
          // ficha trae el nombre NATIVO (coreano, japonés, chino) y los
          // secundarios oficiales que el lector no mandó: viajan arriba
          // para que AniList y MAL los prueben. El salto español ↔
          // nativo era imposible hasta hoy. Se excluyen el propio
          // título y sus norma-iguales, y se guardan seis horas.
          const nombresB = [];
          const qB = normTitulo(t);
          const empujaB = function (v) {
            const sB = String(v || "").trim().slice(0, 120);
            if (!sB || sB.length < 2 || sB === t) return;
            const nB = normTitulo(sB);
            if (nB && nB === qB) return;
            for (let c = 0; c < nombresB.length; c++) {
              if (nombresB[c] === sB) return;
              const ncB = normTitulo(nombresB[c]);
              if (nB && ncB && nB === ncB) return;
            }
            nombresB.push(sB);
          };
          empujaB(s.native_title);
          empujaB(s.romanized_title);
          empujaB(s.title);
          (Array.isArray(s.secondary_titles) ? s.secondary_titles : []).forEach(function (x) { empujaB(x && (x.title || x)); });
          if (nombresB.length) {
            const nombresFin = nombresB.slice(0, 4);
            try { guardarJson(clave, { nombres: nombresFin }, 21600000); } catch (e2) { /* caché */ }
            return { al: 0, mal: 0, nombres: nombresFin };
          }
          break;
        }
        const res = { al: al, mal: mal };
        try { guardarJson(clave, res, 7 * 86400000); } catch (e2) { /* caché */ }
        kino.log("manga: puente MangaBaka ✓ «" + String(s.title || "").slice(0, 40) + "»: al " + al + ", mal " + mal);
        return res;
      }
    } catch (e) {
      kino.log("manga: puente MangaBaka falló:", String((e && e.message) || e).slice(0, 100));
    }
  }
  // v0.15.13 — sin hallazgo YA DEJA RASTRO: hasta ahora el puente
  // fallaba en silencio y el log nunca mostraba que había corrido.
  kino.log("manga: puente MangaBaka sin hallazgo para «" + t.slice(0, 40) +
    "» (" + terminos.length + " términos probados)");
  try { guardarJson(clave, { fallo: Date.now() }, 21600000); } catch (e) { /* caché */ }
  return null;
}

// El progreso de manga que hay hoy en la lista de MAL de la persona
// (para no rebajarla jamás).
async function progresoMangaMAL(malId) {
  await null;
  const r = await kino.fetch("https://api.myanimelist.net/v2/manga/" + malId + "?fields=my_list_status", {
    headers: { Authorization: "Bearer " + (await malToken()) }
  });
  if (!r.ok) return null;
  try {
    const j = r.json();
    const st = j && j.my_list_status;
    return (st && Number(st.num_chapters_read)) || 0;
  } catch (e) { return null; }
}

// La puerta: proto_manga_markChapter({ title, chapter, source?,
// anilistId?, malId? }) responde { marked, title?, where?, dup?,
// reason? }. Los motivos son "sin-sesion", "no-encontrada" y "fallo",
// para que quien llama pueda decirle a la persona qué pasó.
export async function proto_manga_markChapter(arg) {
  await null;
  const title = String((arg && arg.title) || "").trim().slice(0, 200);
  const num = Number(arg && arg.chapter);
  if (!title || !isFinite(num)) throw new Error("sin título o capítulo");
  const cap = Math.max(0, Math.floor(num));
  const limpio = tituloLimpio(title);
  // v0.14.1 — los otros nombres que el lector manda (inglés, original,
  // romaji): se limpian, se deduplican y viajan a resolverManga por si
  // el título en español no da con nadie.
  const alts = (Array.isArray(arg && arg.alts) ? arg.alts : [])
    .map((s) => String(s || "").trim().slice(0, 120))
    .filter((s, i, a) => s && a.indexOf(s) === i).slice(0, 3);
  // v0.13.2 — mapa de títulos: si quien llama no trae ids y el título
  // está en el mapa, se usan sus ids verificados y se ahorra una
  // búsqueda que ya sabemos que falla.
  if (!Number(arg && arg.anilistId) && !Number(arg && arg.malId)) {
    const mp = idsDelMapa(title) || (limpio && limpio !== title ? idsDelMapa(limpio) : null);
    if (mp) {
      arg = Object.assign({}, arg, { anilistId: mp.al, malId: mp.mal });
      kino.log("manga: mapa de títulos («" + title.slice(0, 40) + "»)");
    }
  }
  // v0.15.22 — LA CACHÉ NEGATIVA: si hace menos de 3 días que se buscó
  // este título y ninguna base lo conoció, la cascada no se repite (el
  // mapa de títulos y los ids del lector mandan: ellos siempre ganan).
  if (!Number(arg && arg.anilistId) && !Number(arg && arg.malId)
    && (sinHallazgoFresco(normTitulo(title)) || (limpio && sinHallazgoFresco(normTitulo(limpio))))) {
    kino.log("manga: sin hallazgo hace menos de 3 días («" + title.slice(0, 40) + "»): no se repite la cascada");
    return { marked: false, reason: "no-encontrada", title: title };
  }
  const anilistToken = tokenAniList();
  let malListo = false;
  try {
    malListo = !!(credencialesMAL() && (codigoMAL() || kino.storage.get("malRefreshTokenRotado")));
  } catch (e) { malListo = false; }
  if (!anilistToken && !malListo) {
    kino.log("manga: sin sesión, no se registró «" + title.slice(0, 40) + "»");
    return { marked: false, reason: "sin-sesion", title: title };
  }
  let manga = await resolverManga(
    Number((arg && arg.anilistId)) || 0,
    Number((arg && arg.malId)) || 0,
    title, anilistToken, alts);
  // v0.7.3 — adornos «(Sin Censura)»: los catálogos guardan la serie sin
  // ellos, así que el título limpio es otra oportunidad legítima (el
  // emparejamiento sigue exigente: nunca marca por parecido vago).
  if (!manga && limpio && limpio !== title) {
    manga = await resolverManga(0, 0, limpio, anilistToken, alts);
    if (manga) kino.log("manga: encontrada sin el adorno del título («" + title.slice(0, 40) + "»)");
  }
  // v0.10.0 — el puente de MangaDex, en dos ayudas:
  // (a) AniList halló la serie pero SIN su enlace de MAL (manhuas
  // chinos, series muy nuevas): los links de MangaDex traen el id
  // exacto de MAL — metadato verificado, mejor que otro parecido.
  // (b) Nadie la halló: MangaDex busca el título en todos sus idiomas
  // (español, inglés, original) y sus links resuelven la serie
  // entera — o al menos su id de MAL.
  if (manga && !manga.mal && malListo) {
    const md = await idsMangaDex(manga.titulo || title, alts);
    if (md && md.mal) {
      manga.mal = md.mal;
      kino.log("manga: enlace de MAL por el puente de MangaDex (id " + md.mal + ")");
    }
  }
  if (!manga || (!manga.anilist && !manga.mal)) {
    let md = await idsMangaDex(title, alts);
    if (!md && limpio && limpio !== title) md = await idsMangaDex(limpio, alts);
    if (md) {
      let media3 = null;
      if (md.al) media3 = await resolverManga(md.al, 0, title, anilistToken);
      // v0.14.1 — el puente halló la serie en MangaDex pero SIN
      // enlaces: sus otros nombres (inglés, original) son la
      // oportunidad de AniList que el título en español no dio.
      for (let n = 0; !media3 && Array.isArray(md.nombres) && n < md.nombres.length; n++) {
        media3 = await resolverManga(0, 0, md.nombres[n], anilistToken);
        if (media3) kino.log("manga: el puente la halló por su otro nombre («" + md.nombres[n].slice(0, 40) + "»)");
      }
      if (media3) {
        manga = media3;
        if (!manga.mal && md.mal) manga.mal = md.mal;
        kino.log("manga: hallada por el puente de MangaDex («" + title.slice(0, 40) + "»)");
      } else if (md.mal && malListo) {
        manga = { anilist: null, mal: md.mal, titulo: title, leido: null };
        kino.log("manga: solo MAL, por el puente de MangaDex (id " + md.mal + ")");
      }
    }
  }
  // v0.7.1 — afinar el emparejamiento con MAL: (a) AniList la tiene
  // pero sin enlace a MAL (típico de manhuas chinos y series muy
  // nuevas): se busca en MAL por el título; (b) AniList no la encontró:
  // MAL busca por título y con su id se resuelve el registro completo.
  if (manga && !manga.mal && malListo) {
    const porTitulo = await buscarMangaMAL(manga.titulo || title);
    if (porTitulo) {
      manga.mal = porTitulo;
      kino.log("manga: enlace de MAL hallado por título (id " + porTitulo + ")");
    }
  }
  if ((!manga || (!manga.anilist && !manga.mal)) && malListo) {
    let porTitulo = await buscarMangaMAL(title);
    if (!porTitulo && limpio && limpio !== title) porTitulo = await buscarMangaMAL(limpio);
    if (porTitulo) {
      const media2 = await resolverManga(0, porTitulo, title, anilistToken);
      manga = media2 || { anilist: null, mal: porTitulo, titulo: title, leido: null };
      kino.log("manga: MAL la encontró por título («" + title.slice(0, 40) + "», id " + porTitulo + ")");
    }
  }
  // v0.7.2 — el id de MAL que trae el lector (MangaTrack) viene de una
  // fuente exacta, los "links" de MangaDex: si AniList no conoce ese
  // mapeo o la serie no trae enlace a MAL, MAL igual queda marcado
  // con ese id — es metadato fiable, no un parecido de título.
  const malDeArg = Number((arg && arg.malId)) || 0;
  if (manga && !manga.mal && malDeArg > 0 && malListo) {
    manga.mal = malDeArg;
    kino.log("manga: enlace de MAL del lector (id " + malDeArg + ")");
  }
  if ((!manga || (!manga.anilist && !manga.mal)) && malDeArg > 0 && malListo) {
    manga = { anilist: null, mal: malDeArg, titulo: title, leido: null };
    kino.log("manga: solo MAL, por el id exacto del lector (id " + malDeArg + ")");
  }
  // v0.15.10 — el puente de MangaBaka, el último antes de la IA: cubre
  // manga, manhwa y manhua que AniList ni MAL conocen (o que sus
  // buscadores no hallan por el título en español) y entrega ids
  // verificados de ambos cuando existen.
  if (!manga || (!manga.anilist && !manga.mal)) {
    const mb = await idsMangaBaka(title, alts);
    // v0.15.21 — el al muerto (serie que AniList esconde) no se usa:
    // aquí el id iba directo a la marca y el 404 era un fallo seguro.
    if (mb && mb.al && idMuerto(mb.al)) mb.al = 0;
    if (mb && (mb.al || mb.mal)) {
      let media4 = null;
      if (mb.al) media4 = await resolverManga(mb.al, 0, title, anilistToken);
      if (!media4 && mb.mal) media4 = await resolverManga(0, mb.mal, title, anilistToken);
      if (media4) {
        manga = media4;
        if (!manga.mal && mb.mal) manga.mal = mb.mal;
        kino.log("manga: hallada por el puente de MangaBaka («" + title.slice(0, 40) + "»)");
      } else if ((mb.al && anilistToken) || (mb.mal && malListo)) {
        manga = { anilist: (mb.al && anilistToken) ? mb.al : null,
          mal: (mb.mal && malListo) ? mb.mal : null, titulo: title, leido: null };
        kino.log("manga: ids del puente de MangaBaka («" + title.slice(0, 40) + "»)");
      }
    }
    // v0.15.23 — EL TRADUCTOR: MangaBaka conoce la serie pero sin ids;
    // sus nombres nativos y oficiales (coreano, japonés, chino, inglés)
    // son títulos que el lector no mandó: AniList y MAL los prueban con
    // la vara del traductor (calza de verdad, el nombre ES el native de
    // la ficha hallada, o dos caracteres nativos compartidos). El salto
    // español ↔ nativo ya no depende solo de la IA.
    else if (mb && Array.isArray(mb.nombres) && mb.nombres.length) {
      for (let n = 0; n < mb.nombres.length && (!manga || (!manga.anilist && !manga.mal)); n++) {
        const nombreB = String(mb.nombres[n] || "").trim().slice(0, 120);
        if (!nombreB || nombreB === title) continue;
        let mB = null;
        try {
          const rB = await fetchJson("https://graphql.anilist.co", {
            method: "POST",
            headers: anilistToken ? { Authorization: "Bearer " + anilistToken } : undefined,
            body: { json: { query: "query ($s: String) { Page(perPage: 10) { media(search: $s, type: MANGA, isAdult: false) { id idMal title { romaji english native } synonyms mediaListEntry { progress } } } }", variables: { s: nombreB } } }
          });
          const listaB = (rB && rB.data && rB.data.Page && rB.data.Page.media) || [];
          const candiB = elegirMedia(listaB, nombreB);
          if (candiB && calzaNombreBaka(candiB, nombreB)) mB = candiB;
        } catch (eB) {
          kino.log("manga: la pasada del traductor falló:", String((eB && eB.message) || eB).slice(0, 100));
        }
        if (mB) {
          manga = {
            anilist: mB.id || null,
            mal: mB.idMal || null,
            titulo: (mB.title && mB.title.romaji) || title,
            leido: (mB.mediaListEntry && typeof mB.mediaListEntry.progress === "number") ? mB.mediaListEntry.progress : null
          };
          kino.log("manga: el puente de MangaBaka trajo el nombre original («" + nombreB.slice(0, 40) + "»)");
          break;
        }
        if (malListo) {
          const malB = await buscarMangaMAL(nombreB);
          if (malB) {
            manga = { anilist: null, mal: malB, titulo: title, leido: null };
            kino.log("manga: el nombre original de MangaBaka halló el id de MAL («" + nombreB.slice(0, 40) + "»)");
            break;
          }
        }
      }
    }
  }
  // v0.15.4 — LA IA AL RESCATE: todo lo demás falló (AniList, +18, otros
  // nombres, MangaDex, MAL, MangaBaka). v0.15.15: la IA ya no alimenta
  // solo AniList sino la RED ENTERA (iaRonda): sus candidatos se prueban
  // en los puentes y en MAL, y el hallazgo exige calza. Sin IA, igual.
  if (!manga || (!manga.anilist && !manga.mal)) {
    const porIa = await iaRonda(title, anilistToken, malListo, alts);
    if (porIa && (porIa.anilist || porIa.mal)) manga = porIa;
  }
  if (!manga || (!manga.anilist && !manga.mal)) {
    // v0.15.22 — el fallo se recuerda: la próxima vez no se quema la cascada.
    sinHallazgoGuardar(title);
    kino.log("manga: no encontrada en AniList («" + title.slice(0, 60) + "»)");
    return { marked: false, reason: "no-encontrada", title: title };
  }
  const donde = [];
  let yaEstaba = false;
  let fallo = "";
  if (manga.anilist && anilistToken) {
    if (manga.leido !== null && manga.leido >= cap) {
      yaEstaba = true;
    } else {
      try {
        await enAniList(anilistToken, { anilistId: manga.anilist, progress: cap, status: "CURRENT" });
        donde.push("AniList");
      } catch (e) {
        fallo = "anilist " + String((e && (e.status || e.message)) || e).slice(0, 80);
        kino.log("manga: AniList falló:", fallo);
      }
    }
  }
  if (manga.mal && malListo) {
    let actual = null;
    try { actual = await progresoMangaMAL(manga.mal); }
    catch (e) { kino.log("manga: progreso MAL falló:", String((e && e.message) || e).slice(0, 80)); }
    if (actual !== null && actual >= cap) {
      yaEstaba = true;
    } else {
      try {
        await enMangaMAL(manga.mal, cap, "reading");
        donde.push("MAL");
      } catch (e) {
        fallo = (fallo ? fallo + " · " : "") + "mal " + String((e && (e.status || e.message)) || e).slice(0, 80);
        kino.log("manga: MAL falló:", String((e && (e.status || e.message)) || e).slice(0, 80));
      }
    }
  }
  if (donde.length) {
    kino.log("manga: cap " + cap + " de «" + manga.titulo + "» en " + donde.join(" y "));
    return { marked: true, dup: false, title: manga.titulo, where: donde.join(" y ") };
  }
  if (yaEstaba) return { marked: true, dup: true, title: manga.titulo, where: "" };
  if (fallo) return { marked: false, reason: "fallo", title: title };
  return { marked: false, reason: "sin-id", title: title };
}

// v0.11.0 — la llamada "progress" de la puerta manga: LA VUELTA de la
// integración. proto_manga_progress({ title, anilistId?, malId? })
// responde { found, progress?, where?, title?, reason? } con el
// progreso que hay HOY en las listas de la persona: el de AniList
// (mediaListEntry, que resolverManga ya trae) y el de MAL
// (num_chapters_read) — manda el MAYOR de los dos y de dónde salió.
// Quien llama decide qué hace con él (MangaTrack solo SUBE sus marcas
// ✓, nunca las baja). Los motivos: "sin-sesion", "no-encontrada" y
// "sin-lista" (la serie existe pero la persona no la tiene en ninguna
// lista: progreso 0, que es una respuesta válida y distinta).
// v0.13.4 — EL MAPA QUE APRENDE (almacén). Los pares que MangaTrack
// enseña por la puerta viven en la clave «mapaAprendido»: llave =
// título normalizado, valor = { al, mal, t, ts }. Tope de 300 pares
// con poda de las más viejas; entrada permanente con la edad (6 meses)
// dentro del JSON: el TTL del almacén no pasa de 30 días.
function mapaAprendidoLeer() {
  const m = leerJson("mapaAprendido");
  return (m && typeof m === "object") ? m : {};
}

function idsAprendidas(q, conPrefijo) {
  if (!q) return null;
  const m = mapaAprendidoLeer();
  const e = m[q];
  // v0.15.15 — el par aprendido vale con AniList O con MAL: la
  // vinculación a mano acepta series que solo existen en MAL.
  if (e && (Number(e.al) > 0 || Number(e.mal) > 0)) return { al: Number(e.al) || 0, mal: Number(e.mal) || 0 };
  if (!conPrefijo) return null;
  let mejor = null;
  for (const k in m) {
    if (k.length >= 12 && q.length >= 12 && (k.indexOf(q) === 0 || q.indexOf(k) === 0)) {
      if (!mejor || k.length > mejor.length) mejor = k;
    }
  }
  if (!mejor) return null;
  const v = m[mejor];
  if (!(Number(v.al) > 0 || Number(v.mal) > 0)) return null;
  return { al: Number(v.al) || 0, mal: Number(v.mal) || 0 };
}

// v0.13.4 — LA PUERTA QUE APRENDE. La llama MangaTrack cada vez que una
// serie queda vinculada con identidad cierta: el par se guarda en el
// mapa aprendido y las próximas marcas con ese título (vengan de donde
// vengan, incluso sin ids) resuelven a la primera.
// v0.15.15 — el guardar compartido del mapa que aprende: lo usa la
// puerta que enseña MangaTrack (proto_manga_aprender) y la vinculación
// a mano de la pantalla. Acepta AniList, MAL o ambos: la serie que solo
// vive en MAL también merece aprenderse.
function aprenderPar(title, al, mal) {
  const q = normTitulo(title);
  if (!q) throw new Error("aprender: título sin letras");
  if (!al && !mal) throw new Error("aprender: falta el id de AniList o el de MAL");
  const m = mapaAprendidoLeer();
  // v0.13.5 — poda por edad (6 meses) y tope (300). La entrada es
  // PERMANENTE (sin TTL): el máximo del almacén son 30 días, así que la
  // edad vive dentro del JSON y esta poda la hace cumplir de verdad.
  const ahora = Date.now();
  for (const k in m) {
    if (!m[k] || !m[k].ts || ahora - m[k].ts > 15552000000) delete m[k];
  }
  m[q] = { al: al, mal: mal, t: title, ts: ahora };
  const llaves = Object.keys(m);
  if (llaves.length > 300) {
    llaves.sort(function (a, b) { return (m[a].ts || 0) - (m[b].ts || 0); });
    for (let i = 0; i < llaves.length - 300; i++) delete m[llaves[i]];
  }
  guardarJson("mapaAprendido", m);
  // v0.15.22 — si la caché negativa tenía este título como «no existe»,
  // ahora existe: se invalida en el mismo paso.
  sinHallazgoBorrar(title);
  kino.log("manga: aprendí «" + title.slice(0, 40) + "» → AniList " + al + ", MAL " + mal + " (mapa: " + Object.keys(m).length + ")");
  return Object.keys(m).length;
}

// v0.15.21 — EL CEMENTERIO DE IDS. Un id de AniList que responde 404 es
// una serie que su API esconde (exclusiva del sitio o retirada: existe
// en la web pero la API dice «Not Found»). Aprenderlo fue honesto (el
// enlace venía de un puente) y llamarlo es tirar una llamada que jamás
// dará fruto. El id se guarda como muerto en el almacén y el par
// aprendido que apunta a él se desaprende en el mismo paso: la serie
// vuelve al camino honesto de siempre (título, puentes, IA) sin el
// bangueo eterno del 404.
function idsMuertosLeer() {
  const m = leerJson("idsMuertosAniList");
  return (m && typeof m === "object") ? m : {};
}
function idMuerto(al) {
  if (!al) return false;
  const e = idsMuertosLeer()[String(Math.floor(Number(al) || 0))];
  return !!(e && Number(e.al) > 0);
}
function marcarIdMuerto(al) {
  const n = Math.floor(Number(al) || 0);
  if (!n) return;
  const m = idsMuertosLeer();
  if (m[String(n)]) return;
  m[String(n)] = { al: n, ts: Date.now() };
  const llaves = Object.keys(m);
  if (llaves.length > 60) {
    llaves.sort(function (a, b) { return (m[a].ts || 0) - (m[b].ts || 0); });
    for (let i = 0; i < llaves.length - 60; i++) delete m[llaves[i]];
  }
  guardarJson("idsMuertosAniList", m);
  // Y desaprender los pares que apunten a ese id: el mapa que aprende
  // no debe volver a mandarnos a un 404.
  const mapa = mapaAprendidoLeer();
  let borre = 0;
  for (const k in mapa) {
    if (mapa[k] && Number(mapa[k].al) === n) { delete mapa[k]; borre++; }
  }
  if (borre) guardarJson("mapaAprendido", mapa);
  kino.log("manga: el id " + n + " de AniList responde 404 (serie que su API esconde): queda registrado como muerto" +
    (borre ? " y desaprendí " + borre + " par(es) que apuntaba(n) a él" : ""));
}

// v0.15.22 — LA CACHÉ NEGATIVA. Un título que ninguna base halla quemaba
// la cascada entera (AniList, +18, otros nombres, MangaDex, MAL,
// MangaBaka, IA: 8-12 llamadas) en CADA capítulo leído — el log del
// 31-dic muestra seis pasadas completas para la misma serie en dos
// horas. El fallo se recuerda 3 días y la cascada no se repite; si el
// mapa aprende el título, o la serie aparece en AniList/MAL y los 3
// días vencen, todo vuelve a intentarse solo. La entrada no vence
// nunca dentro del JSON (el TTL del almacén no llega): la edad se mide
// contra el ts guardado.
function sinHallazgoLeer() {
  const m = leerJson("sinHallazgo");
  return (m && typeof m === "object") ? m : {};
}
function sinHallazgoFresco(q) {
  if (!q) return false;
  const e = sinHallazgoLeer()[q];
  return !!(e && e.ts && Date.now() - e.ts < 72 * 3600000);
}
function sinHallazgoGuardar(title) {
  const q = normTitulo(title);
  if (!q) return;
  const m = sinHallazgoLeer();
  m[q] = { ts: Date.now(), t: String(title || "").slice(0, 80) };
  const llaves = Object.keys(m);
  if (llaves.length > 200) {
    llaves.sort(function (a, b) { return (m[b].ts || 0) - (m[a].ts || 0); });
    for (let i = 200; i < llaves.length; i++) delete m[llaves[i]];
  }
  guardarJson("sinHallazgo", m);
}
function sinHallazgoBorrar(title) {
  const q = normTitulo(title);
  if (!q) return;
  const m = sinHallazgoLeer();
  if (!m[q]) return;
  delete m[q];
  guardarJson("sinHallazgo", m);
}

export async function proto_manga_aprender(arg) {
  await null;
  const title = String((arg && arg.title) || "").trim().slice(0, 120);
  const al = Math.max(0, Math.floor(Number(arg && arg.anilistId) || 0));
  const mal = Math.max(0, Math.floor(Number(arg && arg.malId) || 0));
  if (!title) throw new Error("aprender: falta el título");
  const total = aprenderPar(title, al, mal);
  return { learned: true, total: total, title: title };
}

export async function proto_manga_progress(arg) {
  await null;
  const title = String((arg && arg.title) || "").trim().slice(0, 200);
  let anilistId = Number(arg && arg.anilistId) || 0;
  let malId = Number(arg && arg.malId) || 0;
  // v0.14.1 — los otros nombres que el lector manda, la misma vara.
  const alts = (Array.isArray(arg && arg.alts) ? arg.alts : [])
    .map((s) => String(s || "").trim().slice(0, 120))
    .filter((s, i, a) => s && a.indexOf(s) === i).slice(0, 3);
  // v0.13.2 — mapa de títulos, la misma vara de markChapter.
  if (!anilistId && !malId) {
    const mp = idsDelMapa(title);
    if (mp) {
      anilistId = mp.al;
      malId = mp.mal;
      kino.log("progress: mapa de títulos («" + title.slice(0, 40) + "»)");
    }
  }
  // v0.15.22 — la misma caché negativa del marcado: sin cascada repetida.
  if (!anilistId && !malId && sinHallazgoFresco(normTitulo(title))) {
    kino.log("progress: sin hallazgo hace menos de 3 días («" + title.slice(0, 40) + "»)");
    return { found: false, reason: "no-encontrada", title: title };
  }
  const anilistToken = tokenAniList();
  let malListo = false;
  try {
    malListo = !!(credencialesMAL() && (codigoMAL() || kino.storage.get("malRefreshTokenRotado")));
  } catch (e) { malListo = false; }
  if (!anilistToken && !malListo) {
    return { found: false, reason: "sin-sesion", title: title };
  }
  // Identificación: la misma vara de markChapter — ids exactos primero,
  // título después (con su segunda pasada +18 si hace falta).
  let manga = await resolverManga(anilistId, malId, title, anilistToken, alts);
  const limpio = tituloLimpio(title);
  if (!manga && limpio && limpio !== title) {
    manga = await resolverManga(0, 0, limpio, anilistToken, alts);
  }
  if (!manga || (!manga.anilist && !manga.mal)) {
    // v0.15.22 — la caché negativa también se alimenta desde aquí.
    sinHallazgoGuardar(title);
    kino.log("progress: no encontrada («" + title.slice(0, 60) + "»)");
    return { found: false, reason: "no-encontrada", title: title };
  }
  // AniList: el progreso viene en el propio mediaListEntry (null si la
  // persona no la tiene en su lista).
  let mejor = null;
  let donde = "";
  if (anilistToken && manga.anilist && typeof manga.leido === "number") {
    mejor = manga.leido;
    donde = "AniList";
  }
  // MAL: num_chapters_read de su lista (0 si no la tiene anotada).
  if (manga.mal && malListo) {
    let pm = null;
    try { pm = await progresoMangaMAL(manga.mal); }
    catch (e) { pm = null; }
    if (pm !== null && (mejor === null || pm > mejor)) {
      mejor = pm;
      donde = "MyAnimeList";
    }
  }
  if (mejor === null) {
    kino.log("progress: sin lista de la persona («" + title.slice(0, 40) + "»)");
    return { found: false, reason: "sin-lista", title: manga.titulo };
  }
  kino.log("progress: «" + String(manga.titulo || "").slice(0, 40) + "» lleva " + mejor + " (" + donde + ")");
  return { found: true, progress: Math.max(0, Math.floor(mejor)), where: donde, title: manga.titulo };
}

// ---------- track (la capability "tracking") ----------

// Solo se actúa en "watched": el episodio o película terminado (se dispara
// una sola vez, con 3 minutos o menos y al menos 90% visto). Los "start" no
// tocan la lista: así nunca se manda un progreso vacío y un anime que ya
// tenías como Completado no se degrada a Watching solo por revisarlo.
// Los demás tipos de evento se ignoran sin error. Todo fallo sale con un
// kino.error con detalle: la línea roja y el registro siempre dicen por qué.
export async function track(event) {
  await null;
  if (event.type !== "watched") return { ok: true };
  const anilistToken = tokenAniList();
  const cred = credencialesMAL();
  const malListo = !!(cred && codigoMAL());
  if (!anilistToken && !malListo) {
    throw kino.error("auth_required", "inicia sesión en Ajustes");
  }
  if (yaEntregado(event.id)) return { ok: true };

  const ids = event.kind === "episode" ? (event.show && event.show.ids) || {} : event.ids || {};
  const titulo = event.kind === "episode" ? event.show && event.show.title : event.title;

  // v0.12.0 — la temporada del evento (o la que nombra el propio título)
  // para que las series por temporadas marquen su entrada correcta.
  const temporada = event.kind === "episode"
    ? Math.max(event.season || 1, temporadaEnTitulo(titulo) || 1) : 1;

  // v0.14.5 — FILTRO DE BASURA: el log del teléfono mostraba «watched» de
  // videos de 13-60 s (clips de redes que Kino reproduce como película)
  // que llegaban hasta el resolutor y ensuciaban el registro con «no se
  // pudo identificar». Nada de anime dura menos de 2 minutos: si la
  // duración viaja y es menor, ni se busca.
  const duracion = typeof event.durationMs === "number" ? event.durationMs : 0;
  if (duracion && duracion < 120000) {
    kino.log("track: video de " + Math.round(duracion / 1000) + " s; demasiado corto para ser anime, ignorado");
    return { skipped: true };
  }

  try {
    const anime = await resolverAnime(ids, titulo, temporada);
    if (!anime || (!anime.anilist && !anime.mal)) {
      kino.log("track: no se pudo identificar el anime; evento ignorado");
      return { skipped: true };
    }

    const pelicula = event.kind === "movie";
    const episodio = event.episode || 1;
    // En "watched" siempre hay un número: 1 para una película, el número de
    // episodio para una serie.
    const progreso = pelicula ? 1 : episodio;
    const estado = pelicula ? "COMPLETED" : "CURRENT";

    const resultado = { ok: true };
    if (anime.anilist && anilistToken) {
      try {
        await enAniList(anilistToken, { anilistId: anime.anilist, progress: progreso, status: estado });
        kino.log("anilist: actualizado, episodio", progreso);
      } catch (e) {
        resultado.anilist = false;
        const porque = String(e.message || e.status || e.code).slice(0, 180);
        kino.log("anilist falló:", String(e.status || porque).slice(0, 200));
        throw kino.error("unavailable", "anilist " + porque.slice(0, 100),
          { userMessage: "AniList rechazó la actualización. Revisa el registro." });
      }
    }
    if (anime.mal && malListo) {
      try {
        await enMAL(anime.mal, {
          progress: progreso,
          status: estado === "COMPLETED" ? "completed" : "watching"
        });
        kino.log("mal: actualizado, episodio", progreso);
        try { kino.storage.set("malEstado", "ok", { ttlMs: 2500000000 }); } catch (e2) { /* cache */ }
      } catch (e) {
        resultado.mal = false;
        const porque = String(e.status || e.code || e.message).slice(0, 90);
        kino.log("mal falló:", porque);
        try { kino.storage.set("malEstado", "error " + porque, { ttlMs: 2500000000 }); } catch (e2) { /* cache */ }
      }
    } else if (malListo) {
      kino.log("mal: sin id de MAL para este anime, omitido");
    }
    kino.log("track entregado:", event.type);
    return resultado;
  } catch (e) {
    // Errores con código (kino.error o kino.fetch) pasan tal cual.
    // Cualquier otra falla inesperada se reporta con su motivo.
    if (e && typeof e.code === "string") throw e;
    const porque = String((e && (e.status || e.message)) || "desconocido").slice(0, 100);
    kino.log("track falló:", porque);
    throw kino.error("unavailable", "track " + porque,
      { userMessage: "Falló el aviso, motivo: " + porque.slice(0, 60) + ". Se reintenta luego." });
  }
}

// ---------- validar antes de guardar (apiVersion 6) ----------
// ---------- whoami (v0.13.0) ----------

// La puertita discreta: dice quién tiene sesión aquí (sin red). Solo lee
// los nombres de usuario públicos que ya están guardados en el almacén
// tras iniciar sesión o validar la conexión; nunca manda tokens ni nada
// privado. MangaTrack la llama al configurar «Mi AniList» para no pedir
// a mano lo que ya se sabe. Sin sesión: {found: false} y punto — no es
// error, solo «aquí no hay nadie todavía».
export async function proto_manga_whoami(arg) {
  await null;
  let anilist = "";
  let mal = "";
  try { anilist = String(kino.storage.get("anilistNombre") || "").trim().slice(0, 64); } catch (e) { anilist = ""; }
  try { mal = String(kino.storage.get("malNombre") || "").trim().slice(0, 64); } catch (e) { mal = ""; }
  const found = !!(anilist || mal);
  try {
    kino.log("whoami:", found
      ? ("anilist=" + (anilist || "-") + " mal=" + (mal || "-"))
      : "sin sesión");
  } catch (e) { /* log */ }
  return {
    found: found,
    anilist: anilist || null,
    mal: mal || null
  };
}


// Al guardar la configuración se revisa lo pegado: la dirección de AniList
// debe traer el token (y se prueba contra AniList al instante); la de MAL
// debe traer el código (solo formato: el código es de un solo uso y el
// canje lo hace "Probar conexión" o el primer episodio).
export async function validateSettings(values) {
  await null;
  const direccionAniList = String(values.anilistUrl || "").trim();
  const tokenDeUrl = tokenAniListDeUrl(direccionAniList);
  if (direccionAniList && !tokenDeUrl) {
    return {
      anilistUrl: "No veo el token en esa dirección. Copia la barra de direcciones del navegador justo después de autorizar y pégala aquí."
    };
  }
  const direccionMal = String(values.malUrl || "").trim();
  const codigoDeUrl = codigoMALDeUrl(direccionMal);
  if (direccionMal && !codigoDeUrl) {
    return {
      malUrl: "No veo el código en esa dirección. Copia la barra de direcciones del navegador justo después de autorizar y pégala aquí."
    };
  }
  // Método antiguo: el token unido en tres partes, si la persona lo usa.
  const tokenAntiguo = unirToken(values);
  if (tokenDeUrl || tokenAntiguo) {
    try {
      const nombre = await probarTokenAniList(tokenDeUrl || tokenAntiguo);
      try { kino.storage.set("anilistNombre", nombre, { ttlMs: 2500000000 }); } catch (e2) { /* cache */ }
      kino.log("validación: token de AniList correcto, usuario", nombre);
      return null;
    } catch (e) {
      const porque = String(e.status || e.message || "sin detalle");
      kino.log("validación: AniList rechazó el token:", porque.slice(0, 120));
      if (tokenDeUrl) {
        return {
          anilistUrl: "AniList rechazó ese token: autoriza de nuevo con el botón y pega la dirección nueva."
        };
      }
      return {
        anilistToken1: "AniList rechazó este token: revisa que las 3 partes estén completas, en orden y sin caracteres de más."
      };
    }
  }
  return null;
}

// ---------- estado en la pestaña de ajustes ----------

// La línea "Conexión" de Ajustes: con qué cuentas está la sesión y, si MAL
// falló la última vez, el motivo exacto (para diagnosticar sin capturas).
export async function settingsStatus() {
  await null;
  let anilist = "AniList —";
  if (tokenAniList()) {
    let nombre = "";
    try { nombre = kino.storage.get("anilistNombre") || ""; } catch (e) { /* cache */ }
    anilist = nombre ? "AniList ✓ como " + nombre : "AniList ✓";
  }
  let mal = "MyAnimeList —";
  const cred = credencialesMAL();
  if (cred && codigoMAL()) {
    const estado = kino.storage.get("malEstado");
    let nombre = "";
    try { nombre = kino.storage.get("malNombre") || ""; } catch (e) { /* cache */ }
    if (estado && estado.indexOf("error") === 0) {
      mal = "MyAnimeList ⚠ " + estado.slice(6, 55);
    } else if (nombre) {
      mal = "MyAnimeList ✓ como " + nombre;
    } else {
      mal = "MyAnimeList ✓ (toca Probar conexión)";
    }
  }
  return { estado: anilist + "  ·  " + mal };
}

// v0.9.0 — el cuerpo de «Probar conexión» en un helper propio: lo usan el
// botón de Ajustes y la pantalla del plugin sin copiar el código dos
// veces. Con MAL canjea el código si hace falta (el código es de un solo
// uso: este es el momento de canjearlo sin esperar un episodio).
async function probarConexiones() {
  await null;
  const partes = [];

  const token = tokenAniList();
  if (token) {
    try {
      const nombre = await probarTokenAniList(token);
      try { kino.storage.set("anilistNombre", nombre, { ttlMs: 2500000000 }); } catch (e2) { /* cache */ }
      kino.log("anilist: prueba OK, usuario:", nombre);
      partes.push("✓ AniList como " + nombre);
    } catch (e) {
      const porque = String(e.status || e.message || "sin detalle").slice(0, 90);
      partes.push("✗ AniList: " + porque);
    }
  } else {
    partes.push("— AniList sin sesión");
  }

  const cred = credencialesMAL();
  const codigo = codigoMAL();
  if (cred && codigo) {
    try {
      const t = await malToken();
      const r = await kino.fetch("https://api.myanimelist.net/v2/users/@me", {
        headers: { Authorization: "Bearer " + t }
      });
      if (!r.ok) {
        let d = "";
        try { d = (r.text() || "").slice(0, 60); } catch (e2) { /* sin cuerpo */ }
        try { kino.storage.set("malEstado", "error @me " + r.status + " " + d, { ttlMs: 2500000000 }); } catch (e3) { /* cache */ }
        partes.push("✗ MyAnimeList respondió " + r.status);
      } else {
        const j = r.json();
        const nombre = (j && j.name) || (j && j.id) || "tu usuario";
        try {
          kino.storage.set("malEstado", "ok", { ttlMs: 2500000000 });
          kino.storage.set("malNombre", String(nombre), { ttlMs: 2500000000 });
        } catch (e3) { /* cache */ }
        kino.log("mal: prueba OK, usuario:", nombre);
        partes.push("✓ MyAnimeList como " + nombre);
      }
    } catch (e) {
      const porque = String(e.status || e.code || e.message).slice(0, 90);
      try { kino.storage.set("malEstado", "error " + porque.slice(0, 60), { ttlMs: 2500000000 }); } catch (e3) { /* cache */ }
      partes.push("✗ MyAnimeList: " + porque);
    }
  } else if (!codigo) {
    partes.push("— MyAnimeList sin sesión");
  } else {
    partes.push("— MyAnimeList sin credenciales");
  }

  return partes.join("  ·  ");
}

// El botón "Probar conexión" de Ajustes: el veredicto de las dos cuentas.
export async function action(key) {
  await null;
  if (key !== "probar") return null;
  return { message: await probarConexiones() };
}

// ---------- la pantalla de iniciar sesión (capability "screen") ----------


// v0.9.0 — la pantalla propia del plugin: el estado de las dos cuentas, un
// botón por cuenta que abre la ventanita de autorización (se cierra sola al
// caer en example.com y la sesión queda guardada) y «Probar conexión».
// Es una vista pura: aquí solo se lee el almacén local, nada de red. El
// método manual de Ajustes sigue ahí como respaldo.
// ---------- Catálogo en la búsqueda de Kino, Asistente IA y Gestionar (0.15.0) ----------

function hayCatalogo() { return typeof kino.catalog === "object" && kino.catalog !== null; }
function hayIA() { return typeof kino.ai === "object" && kino.ai !== null; }
function hayGestion() {
  return typeof kino.manage === "object" && kino.manage !== null && typeof kino.manage.updates === "function";
}

// Corta un texto al tope sin partir un carácter en dos.
function clipTxt(text, max) {
  let t = String(text == null ? "" : text).slice(0, max);
  if (/[\uD800-\uDBFF]$/.test(t)) t = t.slice(0, -1);
  return t;
}

// search(): Kino pregunta por cada tecla; el catálogo local responde, sin red.
// El trabajo «sincatalogo» es quien llena el catálogo con tus listas de AniList.
export async function search(query) {
  await null;
  if (!hayCatalogo()) return [];
  const q = String((query && query.q) || "").slice(0, 256);
  try {
    const page = await kino.catalog.search({ q, limit: 20 });
    // 0.15.14 — SANEAMIENTO: el Monitor contó 16 INVALID_OUTPUT de
    // search (6 usuarios). Kino exige id ^[A-Za-z0-9._~-]{1,128}$,
    // título no vacío y póster http(s); un solo ítem que no cumpla
    // tumba la respuesta entera. Aquí cada ítem pasa la aduana: el que
    // no cumpla se omite (la búsqueda sigue con los sanos).
    const vistos = {};
    const fuera = [];
    for (const it of (page.items || [])) {
      // 0.15.14b — el id NO se recorta: un id recortado ya no existe en
      // el catálogo y la ficha abriría vacía. El id largo se descarta.
      const id = String((it && it.id) || "");
      if (!id || id.length > 128 || !/^[A-Za-z0-9._~-]+$/.test(id)) continue;
      const ref = clipTxt((it.data && it.data.al) || it.id, 128);
      const titulo = clipTxt(it.title, 200);
      if (!ref || !titulo) continue;
      if (vistos[id]) continue;
      vistos[id] = 1;
      const cover = it.data && it.data.cover;
      const poster = (typeof cover === "string" && /^https?:\/\//.test(cover)) ? cover : undefined;
      fuera.push({ id: id, ref: ref, title: titulo, kind: "series", poster: poster });
    }
    return fuera;
  } catch (e) { return []; }
}

// resolve(): AniTrack marca tu progreso, no reproduce video. La ficha abre
// (título, póster) y el play responde con este aviso amable; la cabecera
// de la ficha abre la pantalla de AniTrack.
export async function resolve(ref) {
  await null;
  throw kino.error("not_found",
    "AniTrack marca tu progreso en AniList y MyAnimeList: no reproduce video. Toca el título de la ficha para abrir AniTrack.",
    { ref: clipTxt(ref, 100) });
}

// El trabajo: lleva tus listas de anime de AniList al catálogo local para que
// la búsqueda de Kino las encuentre. 2 peticiones (Viewer + MediaListCollection).
export async function job(ctx) {
  await null;
  const id = ctx && ctx.id;
  if (id !== "sincatalogo") return;
  if (!hayCatalogo()) { kino.log("sincatalogo: este Kino no trae catálogo"); return; }
  const t = tokenAniList();
  if (!t) { kino.log("sincatalogo: sin sesión de AniList, nada que llevar"); return; }
  try {
    // Las dos consultas llevan sesión: sin el Bearer, AniList responde 401.
    const cabesas = { method: "POST", headers: { "content-type": "application/json", Authorization: "Bearer " + t } };
    const v = await fetchJson("https://graphql.anilist.co", {
      ...cabesas, body: JSON.stringify({ query: "query { Viewer { id } }" })
    });
    const userId = v && v.data && v.data.Viewer && v.data.Viewer.id;
    if (!userId) { kino.log("sincatalogo: AniList no dio el usuario"); return; }
    const consulta = "query ($u: Int) { MediaListCollection(userId: $u, type: ANIME) { lists { status entries { status progress updatedAt media { id title { userPreferred } coverImage { medium } } } } } }";
    const r = await fetchJson("https://graphql.anilist.co", {
      ...cabesas, body: JSON.stringify({ query: consulta, variables: { u: userId } })
    });
    const listas = (r && r.data && r.data.MediaListCollection && r.data.MediaListCollection.lists) || [];
    const porId = new Map();
    for (const lista of listas) {
      for (const entrada of ((lista && lista.entries) || [])) {
        const medio = entrada && entrada.media;
        if (!medio || !medio.id) continue;
        const titulo = clipTxt((medio.title && (medio.title.userPreferred || medio.title.romaji)) || "", 300) || ("Anime " + medio.id);
        const previo = porId.get(String(medio.id));
        const actualizado = Number.isSafeInteger(entrada.updatedAt) ? entrada.updatedAt : 0;
        if (!previo || actualizado > previo.sort) {
          porId.set(String(medio.id), {
            id: "al" + String(medio.id),
            title: titulo,
            sort: actualizado,
            data: { al: Number(medio.id), cover: clipTxt((medio.coverImage && medio.coverImage.medium) || "", 300), estado: clipTxt(entrada.status || "", 20), prog: Number(entrada.progress) || 0 }
          });
        }
        if (porId.size >= 3000) break;
      }
      if (porId.size >= 3000) break;
    }
    const items = [...porId.values()];
    try { await kino.catalog.clear(); } catch (e) { /* catálogo nuevo: nada que limpiar */ }
    for (let i = 0; i < items.length; i += 500) {
      await kino.catalog.upsert(items.slice(i, i + 500));
    }
    kino.log("sincatalogo: " + items.length + " títulos de AniList en la búsqueda de Kino");
  } catch (e) {
    // Un fallo del trabajo no debe asustar con el aviso rojo de Kino: queda
    // en el Registro y el trabajo reintenta en su próxima corrida.
    const status = e && e.status;
    const porque = String((e && e.message) || e).slice(0, 200);
    if (status === 401 || status === 403) {
      kino.log("sincatalogo: AniList rechazó la sesión (http " + status + "); vuelve a iniciar sesión en AniTrack");
    } else {
      kino.log("sincatalogo falló: " + porque);
    }
  }
}

// Las herramientas del asistente: el modelo las pide, AniTrack las ejecuta.
const AS_HERRAMIENTAS = [
  { name: "mi_lista", description: "Busca en las listas de AniList de la persona (lo que ve, planea, dejó o completó).",
    parameters: { type: "object", properties: { q: { type: "string", description: "texto a buscar dentro de los títulos" } }, required: ["q"] } },
  { name: "buscar_anime", description: "Busca anime en AniList por título y devuelve fichas cortas (id, formato, año, episodios).",
    parameters: { type: "object", properties: { q: { type: "string" } }, required: ["q"] } },
  { name: "tendencias", description: "Devuelve los animes en tendencia hoy en AniList.",
    parameters: { type: "object", properties: {}, required: [] } }
];

async function herramientaLlamar(nombre, args) {
  const q = String((args && args.q) || "").slice(0, 256);
  if (nombre === "mi_lista") {
    if (!hayCatalogo()) return [];
    const page = await kino.catalog.search({ q, limit: 15 });
    return (page.items || []).map((it) => ({
      titulo: it.title,
      estado: (it.data && it.data.estado) || "",
      progreso: (it.data && it.data.prog) || 0
    }));
  }
  const campos = "id title { userPreferred } format seasonYear episodes averageScore";
  let gql = "";
  if (nombre === "buscar_anime") {
    gql = "query ($b: String) { Page(perPage: 8) { media(search: $b, type: ANIME, isAdult: false) { " + campos + " } } }";
  } else if (nombre === "tendencias") {
    gql = "query { Page(perPage: 8) { media(trending: ANIME, type: ANIME, isAdult: false) { " + campos + " } } }";
  } else {
    return null;
  }
  const r = await fetchJson("https://graphql.anilist.co", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ query: gql, variables: { b: q } })
  });
  return ((((r || {}).data || {}).Page || {}).media || []).map((m) => ({
    id: m.id, titulo: m.title && m.title.userPreferred, formato: m.format,
    ano: m.seasonYear, episodios: m.episodes, nota: m.averageScore
  }));
}

// Una ronda de herramientas como mucho (2 preguntas de IA por toque, dentro
// de los 60 s de la sesión y de los topes de kino.ai). Nunca lanza: el chat
// muestra un mensaje honesto cuando la IA no está disponible.
// Respaldo con SusejingIA (0.15.3): si Kilo no responde (saturada, sin aprobar o
// sin red), el asistente pregunta a SusejingIA (si esta instalada y con llaves).
// v0.15.4 — LA IA AL RESCATE: pide a SusejingIA (puerta «ai») hasta 3
// candidatos del título original (romaji o inglés) de un título que
// llegó traducido al español. La IA NUNCA decide: los candidatos pasan
// por el mismo emparejamiento exigente de resolverManga. Sin
// SusejingIA instalada, o ante cualquier falla, devuelve [] y el flujo
// queda exactamente como antes.
async function siaCandidatos(title, alts) {
  try {
    if (typeof kino.plugins !== "object" || !kino.plugins || typeof kino.plugins.callAll !== "function") {
      // v0.15.22 — antes este silencio era invisible: la ronda de la IA
      // no corría y el log no decía por qué. Ahora sí.
      kino.log("manga: sin plugin de IA (sia): la ronda de nombres originales no corre");
      return [];
    }
    // v0.15.15 — el prompt sabe de qué puede venir el título (manhua,
    // manhwa o manga con nombre de scanlation) y pide hasta 5 nombres:
    // el inglés oficial, la romanización y el nativo. Cada candidato se
    // prueba después en TODAS las bases (iaRonda), no solo en AniList.
    // v0.15.22 — LOS OTROS NOMBRES viajan con el título: la fuente suele
    // traer el romaji o el inglés oficial entre sus metadatos, y con
    // ellos la IA reconoce la obra mucho más seguido (y propone el
    // nativo, el que AniList, MangaDex y MangaBaka tragan mejor).
    const otros = (Array.isArray(alts) ? alts : [])
      .map((s) => String(s || "").trim()).filter(Boolean).slice(0, 3);
    const rs = await kino.plugins.callAll("sia", "ask", {
      prompt: "El título «" + title + "» es el nombre en español que un sitio de scanlation le puso a un manga, manhwa (coreano) o manhua (chino, a menudo de cultivo/xianxia)." +
        (otros.length ? " La fuente también trae estos otros nombres: " + otros.join("; ") + "." : "") +
        " Adivina la obra y devuelve SOLO un JSON {\"candidatos\": [\"...\"]} con hasta 5 candidatos del título ORIGINAL de la obra, del más probable al menos probable: el inglés oficial, la romanización (romaji/pinyin) y el nombre nativo si lo conoces. Si NO la reconoces con seguridad, devuelve {\"candidatos\": []}: una obra parecida marcada por error es peor que no marcar nada. Sin explicaciones.",
      system: "Eres un ayudante de búsqueda de manga y anime. Respondes solo JSON válido, sin markdown."
    }, { only: ["susejing/susejingia"] });
    const buena = (rs || []).find((e) => e && e.ok && e.value && typeof e.value.text === "string" && e.value.text.trim());
    if (!buena) return [];
    const sj = String(buena.value.text).trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
    const o = JSON.parse(sj);
    const arr = Array.isArray(o && o.candidatos) ? o.candidatos : [];
    const q0 = normTitulo(title);
    const out = [];
    for (let i = 0; i < arr.length && out.length < 5; i++) {
      const s2 = String(arr[i] || "").trim().slice(0, 120);
      if (!s2 || s2.length < 2 || s2 === title) continue;
      const nq = normTitulo(s2);
      if (nq && nq === q0) continue;
      let repetido = false;
      for (let j = 0; j < out.length; j++) { const nj = normTitulo(out[j]); if (nq && nj && nq === nj) { repetido = true; break; } }
      if (repetido) continue;
      out.push(s2);
    }
    return out;
  } catch (e) { return []; }
}

// v0.15.15 — LA RONDA COMPLETA DE LA IA: los candidatos del nombre
// original ya no van SOLO a AniList: cada uno se prueba también en el
// puente de MangaDex, en el de MangaBaka y en la búsqueda de MAL — el
// inglés y el romaji son justo lo que esas bases tragan mejor (un título
// en español de scanlation, ni AniList ni MAL ni los puentes lo hallan,
// como mostró el log del 30-dic con los manhuas de MangaOni). El
// hallazgo por nombre en AniList exige calce (resolverManga con
// exigirCalza): nada de marcar una serie parecida por una alucinación de
// la IA. Los ids de los puentes son metadato verificado, como siempre.
// v0.15.18 — EL PARECIDO OBLIGATORIO DE LA IA: el log del 31-dic
// mostró a la IA alucinando series reales pero AJENAS («Mi ventana de
// estado está en huelga» → «My Roommate Is a Cat»; «Soy un Magnate
// Divino…» → «I'm the Evil Lord of an Intergalactic Empire!») y como
// la alucinación EXISTÍA en las bases, se marcaba igual: tres series
// ajenas con cap 0 en la cuenta de la persona. Un candidato de la IA
// solo se prueba si se PARECE al título que llegó: la traducción real
// comparte vocabulario con el original (una palabra de contenido
// igual, o una subcadeña común de 5 letras); la alucinación no
// comparte nada. Es una vara de rechazo, no de rescate: si un día la IA
// propone la obra CIERTA con un nombre sin parentesco visible, esa
// serie queda para el vínculo a mano — antes el plugin marcaba a
// ciegas en las ajenas.
function subLarga(x, y) {
  let mejor = 0;
  let prev = [];
  for (let i = 0; i <= y.length; i++) prev.push(0);
  for (let i = 0; i < x.length; i++) {
    const cur = [0];
    for (let j = 0; j < y.length; j++) {
      const v = x[i] === y[j] ? (prev[j] + 1) : 0;
      cur.push(v);
      if (v > mejor) mejor = v;
    }
    prev = cur;
  }
  return mejor;
}
function parecidoIA(a, b) {
  const na = normTitulo(a) || "";
  const nb = normTitulo(b) || "";
  if (!na || !nb) return false;
  if (na === nb) return true;
  if (na.length >= 8 && nb.length >= 8 && (na.indexOf(nb) >= 0 || nb.indexOf(na) >= 0)) return true;
  const stop = { the: 1, of: 1, and: 1, with: 1, for: 1, that: 1, this: 1, esta: 1,
    de: 1, la: 1, el: 1, los: 1, las: 1, un: 1, una: 1, en: 1, con: 1,
    del: 1, al: 1, por: 1, para: 1, que: 1, mi: 1, es: 1, son: 1, muy: 1 };
  const troza = function (s) {
    return String(s || "").split(" ").filter(function (t) { return t.length >= 4 && !stop[t]; });
  };
  const ta = troza(na), tb = troza(nb);
  for (let i = 0; i < ta.length; i++) {
    if (tb.indexOf(ta[i]) >= 0) return true;
  }
  for (let i = 0; i < ta.length; i++) {
    for (let j = 0; j < tb.length; j++) {
      if (subLarga(ta[i], tb[j]) >= 5) return true;
    }
  }
  return false;
}
async function iaRonda(title, anilistToken, malListo, alts) {
  await null;
  // v0.15.22 — los otros nombres de la fuente acompañan al título en el
  // pedido a la IA (siaCandidatos los mete en el prompt).
  const cands = await siaCandidatos(title, alts);
  if (cands.length) {
    kino.log("manga: la IA propuso " + cands.length + " nombres para «" + title.slice(0, 40) + "»");
  } else {
    // v0.15.22 — el silencio de antes no decía nada: ahora el log cuenta
    // que la IA corrió y no reconoció la obra (distingue «no existe en
    // ninguna base» de «la IA no la reconoció todavía»).
    kino.log("manga: la IA no reconoció «" + title.slice(0, 40) + "» (sin candidatos)");
  }
  for (let ci = 0; ci < cands.length; ci++) {
    const c = cands[ci];
    // v0.15.18 — EL PARECIDO OBLIGATORIO: un candidato que no comparte
    // NI UNA palabra de contenido con el título que llegó (ni una
    // subcadeña de 5 letras) es una alucinación: no se prueba en NINGUNA
    // base — el log del 31-dic marcó tres series ajenas por ese hueco.
    if (!parecidoIA(title, c)) {
      kino.log("manga: la IA propuso «" + c.slice(0, 40) + "» pero no se parece al título: se ignora");
      continue;
    }
    let mIa = null;
    try { mIa = await resolverManga(0, 0, c, anilistToken, null, true); } catch (eIa) { mIa = null; }
    if (mIa && (mIa.anilist || mIa.mal)) {
      kino.log("manga: la IA dio el nombre original («" + c.slice(0, 50) + "»)");
      return mIa;
    }
    const md = await idsMangaDex(c, null);
    if (md && (md.al || md.mal)) {
      let media = null;
      if (md.al) media = await resolverManga(md.al, 0, title, anilistToken);
      if (!media && md.mal) media = await resolverManga(0, md.mal, title, anilistToken);
      if (media || (md.mal && malListo)) {
        kino.log("manga: el puente de MangaDex con el nombre de la IA («" + c.slice(0, 40) + "»)");
        return media || { anilist: null, mal: md.mal, titulo: title, leido: null };
      }
    }
    const mb = await idsMangaBaka(c, null);
    // v0.15.21 — el al muerto tampoco se usa en la ronda de la IA.
    if (mb && mb.al && idMuerto(mb.al)) mb.al = 0;
    if (mb && (mb.al || mb.mal)) {
      let media = null;
      if (mb.al) media = await resolverManga(mb.al, 0, title, anilistToken);
      if (!media && mb.mal) media = await resolverManga(0, mb.mal, title, anilistToken);
      if (media || (mb.al && anilistToken) || (mb.mal && malListo)) {
        kino.log("manga: el puente de MangaBaka con el nombre de la IA («" + c.slice(0, 40) + "»)");
        return media || {
          anilist: (mb.al && anilistToken) ? mb.al : null,
          mal: (mb.mal && malListo) ? mb.mal : null,
          titulo: title, leido: null
        };
      }
    }
    if (malListo) {
      const malPorIa = await buscarMangaMAL(c);
      if (malPorIa) {
        const media = await resolverManga(0, malPorIa, title, anilistToken);
        kino.log("manga: MAL con el nombre de la IA («" + c.slice(0, 40) + "»)");
        return media || { anilist: null, mal: malPorIa, titulo: title, leido: null };
      }
    }
  }
  return null;
}
async function siaResponder(msjs) {
  await null;
  try {
    if (typeof kino.plugins !== "object" || !kino.plugins || typeof kino.plugins.callAll !== "function") return null;
    const ultima = msjs[msjs.length - 1];
    const prompt = ultima && ultima.role === "user" ? ultima.text : msjs.map((m) => m.text).join("\n");
    if (!String(prompt || "").trim()) return null;
    const hist = msjs.slice(0, -1).map((m) => ({ role: m.role === "user" ? "user" : "assistant", text: m.text }));
    const rs = await kino.plugins.callAll("sia", "ask", {
      prompt: String(prompt),
      system: "Eres el asistente de anime y manga de AniTrack. Responde claro, breve y en el idioma del usuario.",
      history: hist
    }, { only: ["susejing/susejingia"] });
    const buena = (rs || []).find((e) => e && e.ok && e.value && typeof e.value.text === "string" && e.value.text.trim());
    return buena ? String(buena.value.text).trim() : null;
  } catch (e) { return null; }
}

async function asistenteResponder(msjs) {
  const mensajes = msjs.map((m) => ({ role: m.role, content: m.text }));
  let a = null;
  try {
    a = await kino.ai.ask({ messages: mensajes, tools: AS_HERRAMIENTAS, toolChoice: "auto" });
  } catch (e) {
    const respuesto = await siaResponder(msjs);
    if (respuesto) return respuesto;
    return "La IA no respondió (" + String((e && (e.code || e.message)) || e).slice(0, 80) + ").";
  }
  if (!a || !a.ok) {
    const respuesto = await siaResponder(msjs);
    if (respuesto) return respuesto;
    const codigo = (a && a.error) || "refused";
    const extra = (a && a.retryAfterMs) ? (" Reintenta en " + Math.ceil(a.retryAfterMs / 1000) + " s.") : "";
    if (codigo === "refused" && !(a && a.retryAfterMs)) {
      return "La IA no está disponible (refused): probablemente falta aprobar el interruptor de IA de AniTrack en Ajustes ▸ AniTrack.";
    }
    return "La IA no está disponible ahora (" + codigo + ")." + extra;
  }
  if (a.toolCalls && a.toolCalls.length) {
    mensajes.push({ role: "assistant", content: a.text || "", toolCalls: a.toolCalls });
    for (const llamada of a.toolCalls.slice(0, 4)) {
      let args = {};
      try { args = JSON.parse(llamada.arguments || "{}"); } catch (e) { args = {}; }
      let salida = null;
      try { salida = await herramientaLlamar(llamada.name, args); }
      catch (e2) { salida = { error: String((e2 && (e2.status || e2.code || e2.message)) || e2).slice(0, 120) }; }
      mensajes.push({ role: "tool", toolCallId: llamada.id, content: JSON.stringify(salida).slice(0, 2000) });
    }
    try {
      const b = await kino.ai.ask({ messages: mensajes, tools: AS_HERRAMIENTAS });
      if (b && b.ok) return b.text || "…";
      if (a.text) return a.text;
      const r2 = await siaResponder(msjs);
      if (r2) return r2;
      return "La IA se quedó a mitad de camino (" + ((b && b.error) || "refused") + ").";
    } catch (e3) {
      if (a.text) return a.text;
      const r3 = await siaResponder(msjs);
      if (r3) return r3;
      return "La IA no terminó (" + String((e3 && (e3.code || e3.message)) || e3).slice(0, 80) + ").";
    }
  }
  return a.text || "…";
}

// La pantalla del asistente: chat con historial en el estado de la pantalla
// (vive solo mientras está abierta, como el borrador del formulario).
function asistenteTree(st) {
  const msjs = (st && st.asMsjs) || [];
  const ocupado = !!(st && st.asBusy);
  const burbuja = (m, i) => ({ type: "Card", key: "msj" + i, padding: 12, gap: 4, children: [
    { type: "Text", text: m.role === "user" ? "Tú" : "Asistente",
      textEn: m.role === "user" ? "You" : "Assistant",
      style: "caption", color: m.role === "user" ? "muted" : "primary" },
    { type: "Text", text: m.text, textEn: m.textEn || m.text, style: "p" }
  ] });
  return {
    type: "Scaffold", layout: "fill",
    appBar: { type: "AppBar", mergeWithKinoBar: true, dense: true, title: "Asistente", titleEn: "Assistant",
      leading: { type: "IconButton", icon: "close", labelText: "Volver", labelTextEn: "Back", onPressed: { pop: true } } },
    body: { type: "Column", gap: 8, children: [
      { type: "ListView", key: "chat", flex: 1, stickToBottom: true, padding: 12, gap: 8,
        items: [
          ...(msjs.length ? msjs.map(burbuja) : [{ type: "Text", key: "saludo",
            text: "Pregúntame por tu lista, por un anime o qué ver hoy: puedo mirar tu AniList y las tendencias. Lo que escribas va al servicio de IA de Kino, y una respuesta de IA puede equivocarse: revísala.",
            textEn: "Ask about your list, an anime, or what to watch today: I can look at your AniList and what is trending. What you write goes to Kino's AI service, and an AI answer can be wrong: double-check it.",
            style: "p", color: "muted" }]),
          ...(ocupado ? [{ type: "Text", key: "pensando", text: "Pensando…", textEn: "Thinking…", style: "caption", color: "muted" }] : [])
        ] },
      { type: "Form", key: "asForm", onSubmitted: "asEnviar", gap: 8, padding: 12, children: [
        { type: "TextField", key: "q", labelText: "Pregúntale algo", labelTextEn: "Ask something",
          multiline: true, maxLength: 500, required: true },
        { type: "ElevatedButton", icon: "send", labelText: "Enviar", labelTextEn: "Send", submit: true }
      ] }
    ] }
  };
}

/* ---------- v0.15.20 «EL VECINO DEL PROGRESO»: la pieza del Inicio ----------
 * homeSection (Kino 1.2.0): «Tu AniList». Aquí no hay bóveda ni
 * identity (rechazan en estas llamadas): el token es el de siempre
 * (ventanita o Ajustes), y sin él la pieza no está. */

// La tarjeta de la lista: el estilo de la vitrina de la casa (mat
// primaryContainer + banda del título en surfaceVariant), la
// insignia con el progreso y el toque a la ficha de AniList.
function atHsTarjeta(e, tipo) {
  const m = (e && e.media) || {};
  const titulo = String((m.title && (m.title.romaji || m.title.english)) || "").trim();
  const id = Number(m.id) || 0;
  const url = String(m.siteUrl || "");
  if (!titulo) return null;
  const href = url || (id ? "https://anilist.co/" + (tipo === "ANIME" ? "anime/" : "manga/") + id : "");
  if (!href) return null;
  const cover = String((m.coverImage && (m.coverImage.extraLarge || m.coverImage.large)) || "");
  const prog = Number(e && e.progress) || 0;
  const card = { type: "Card", flush: true, borderRadius: "large",
    background: "primaryContainer",
    onTap: { go: { url: { href: href, title: titulo } } },
    children: [] };
  card.children.push({ type: "Column", width: 120, padding: { x: 4, top: 4 }, children: [
    cover
      ? { type: "Image", url: cover, aspect: "2:3", fit: "cover", focus: "top", radius: "medium",
          alt: titulo, altEn: titulo,
          fallback: { type: "Icon", name: "bookmark", color: "muted" } }
      : { type: "Icon", name: "bookmark", color: "muted" } ] });
  card.children.push({ type: "Column", width: 120, background: "surfaceVariant",
    padding: { x: 8, top: 4, bottom: 8 },
    children: [{ type: "Text", text: titulo.slice(0, 60), textEn: titulo.slice(0, 60),
      style: "h5", bold: true, maxLines: 2 }] });
  if (prog > 0) card.badge = {
    text: (tipo === "ANIME" ? "Ep. " : "Cap. ") + prog,
    textEn: (tipo === "ANIME" ? "Ep. " : "Ch. ") + prog };
  return card;
}

// El riel de la pieza: 10 como tope, dedup por id de AniList.
function atHsRiel(entries, tipo) {
  const cards = [];
  const vistos = {};
  for (let i = 0; i < entries.length && cards.length < 10; i++) {
    const e = entries[i];
    const k = String((e && e.media && e.media.id) || "");
    if (!k || vistos[k]) continue;
    const c = atHsTarjeta(e, tipo);
    if (!c) continue;
    vistos[k] = 1;
    cards.push(c);
  }
  if (!cards.length) return null;
  return { type: "SingleChildScrollView", direction: "horizontal",
    children: [{ type: "Row", padding: { x: 16 }, gap: 12,
      crossAxisAlignment: "start", children: cards }] };
}

// La lista fresca: UNA llamada corta de 4,5 s (el techo de homeSection
// son 8 s — sin el semáforo de reintentos del tracking, que aquí no
// cabe; si falla, el caché viejo o null honesto).
async function atHsPedir(token, tipo) {
  const r = await kino.fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: { Authorization: "Bearer " + token, Accept: "application/json" },
    body: { json: { query: "query($t: MediaType) { MediaListCollection(userId: Viewer, type: $t, status_in: [CURRENT, REPEATING], sort: UPDATED_TIME_DESC) { lists { entries { progress media { id title { romaji english } coverImage { extraLarge large } siteUrl } } } } }", variables: { t: tipo } } },
    timeoutMs: 4500
  });
  if (!r.ok) return [];
  const j = r.json();
  const lists = (j && j.data && j.data.MediaListCollection &&
    Array.isArray(j.data.MediaListCollection.lists)) ? j.data.MediaListCollection.lists : [];
  const entries = [];
  const vistos = {};
  for (let i = 0; i < lists.length; i++) {
    const l = lists[i];
    if (l && Array.isArray(l.entries)) {
      for (let k2 = 0; k2 < l.entries.length; k2++) {
        const e = l.entries[k2];
        const mid = e && e.media && e.media.id;
        if (mid) { if (vistos[mid]) continue; vistos[mid] = 1; }
        entries.push(e);
      }
    }
  }
  return entries.slice(0, 12);
}

export async function homeSection(ctx) {
  await null;
  try {
    const c = (ctx && typeof ctx === "object") ? ctx : {};
    const id = String(c.id || "");
    if (id !== "anilist") return null;
    // Sin sesión iniciada la pieza no está (null honesto: el Inicio
    // re-pregunta en 1 h, y arrancar sesión la trae).
    let token = "";
    try { token = tokenAniList(); } catch (eT) { token = ""; }
    if (!token) return null;
    const tipo = String(c.tab) === "anime" ? "ANIME" : "MANGA";
    const clave = "atHs:" + tipo;
    let entries = null;
    try {
      const o = leerJson(clave);
      if (o && Array.isArray(o.entries) && o.entries.length && o.t &&
          Date.now() - o.t < 12 * 60 * 60 * 1000) entries = o.entries;
    } catch (eC) { entries = null; }
    if (!entries) {
      try { entries = await atHsPedir(token, tipo); }
      catch (eP) { kino.log("homeSection anilist: " + String((eP && eP.message) || eP).slice(0, 120)); entries = null; }
      if (entries && entries.length) {
        try { guardarJson(clave, { t: Date.now(), entries: entries.slice(0, 12) }, 12 * 60 * 60 * 1000); } catch (eG) { /* el caché es un lujo */ }
      }
    }
    if (!entries || !entries.length) return null;
    const root = atHsRiel(entries, tipo);
    return root ? { ttlMinutes: 720, root: root } : null;
  } catch (e) {
    try { kino.log("homeSection: " + String((e && e.message) || e).slice(0, 120)); } catch (e2) { /* sin registro */ }
  }
  return null;
}

export async function screen(arg) {
  const state = (arg && arg.state) || arg || {};

  // La ruta del asistente vive dentro del mismo lienzo de la pantalla.
  if (arg && arg.route && arg.route.name === "asistente") {
    return asistenteTree(state);
  }

  let alNombre = "";

  let malNombre = "";
  try { alNombre = String(kino.storage.get("anilistNombre") || ""); } catch (e) { alNombre = ""; }
  try { malNombre = String(kino.storage.get("malNombre") || ""); } catch (e) { malNombre = ""; }
  const alSesion = !!alNombre || !!tokenAniList();
  let malSesion = !!malNombre;
  if (!malSesion) {

    try { malSesion = !!(credencialesMAL() && (codigoMAL() || kino.storage.get("malRefreshTokenRotado"))); }
    catch (e) { malSesion = false; }
  }

  // Una tarjeta por cuenta: estado arriba y, debajo, O el botón de iniciar
  // sesión (si no la hay) O el de cerrarla (si ya la hay). Como el plugin
  // de YT Music: si ya existe la sesión, no se vuelve a ofrecer el botón
  // de loguear — para cambiar de cuenta se cierra la sesión primero.
  const tarjeta = (titulo, tituloEn, sesion, nombreCuenta, loginEvent, logoutEvent) => ({
    type: "Card", padding: 16, gap: 8, children: [
      { type: "Text", text: titulo, textEn: tituloEn, style: "h4" },
      { type: "Text",
        text: sesion ? "✓ sesión como " + (nombreCuenta || "tu cuenta") : "— sin sesión todavía",
        textEn: sesion ? "✓ signed in as " + (nombreCuenta || "your account") : "— not signed in yet",
        style: "p", color: sesion ? "primary" : "muted" },
      ...(sesion ? [] : [{ type: "ElevatedButton", icon: "person", fill: true,
        labelText: "Iniciar sesión", labelTextEn: "Sign in",
        onPressed: loginEvent }]),
      ...(sesion ? [{ type: "TextButton", icon: "delete",
        labelText: "Cerrar sesión", labelTextEn: "Sign out",
        confirm: "¿Cerrar la sesión en este aparato?",
        confirmEn: "Sign out on this device?",
        onPressed: logoutEvent }] : [])
    ]
  });

  return {
    type: "Scaffold",
    appBar: {
      type: "AppBar", mergeWithKinoBar: true,
      title: "AniTrack", titleEn: "AniTrack",
      leading: { type: "IconButton", icon: "close", labelText: "Cerrar", labelTextEn: "Close", onPressed: { close: true } }
    },
    body: { type: "SingleChildScrollView", children: [{ type: "Column", padding: 16, gap: 16, crossAxisAlignment: "start", children: [
      { type: "Text", text: "Iniciar sesión", textEn: "Sign in", style: "h3" },
      { type: "Text",
        text: "Toca un botón, autoriza en la ventanita y listo: se cierra sola y la sesión queda guardada en este aparato. Nada de copiar ni pegar.",
        textEn: "Tap a button, authorize in the window and done: it closes itself and the session is saved on this device. No copying, no pasting.",
        style: "p", color: "muted" },
      tarjeta("AniList", "AniList", alSesion, alNombre, "alLogin", "alLogout"),
      tarjeta("MyAnimeList", "MyAnimeList", malSesion, malNombre, "malLogin", "malLogout"),
      { type: "ElevatedButton", icon: "sync", fill: true,
        labelText: "Probar conexión", labelTextEn: "Test connection",
        onPressed: "probar2" },
      ...(hayIA() ? [{ type: "ElevatedButton", icon: "auto_awesome", fill: true,
        labelText: "Asistente IA", labelTextEn: "AI assistant",
        onPressed: "abrirAsistente" }] : []),
      // v0.15.16 — LA VINCULACIÓN A MANO SE VA DE LA PANTALLA: ya existía
      // en MangaTrack (su sección de AniList ▸ tocar la serie ▸ vincular),
      // que además enseña aquí el par por la puerta «aprender» — tenerlo
      // dos veces era ruido. El mapa que aprende y la puerta quedan intactos.
      ...(hayGestion() ? [
        { type: "Text", text: "Gestionar", textEn: "Manage", style: "h3" },
        { type: "Text",
          text: "Mantiene al día los demás plugins de Susejing instalados en este Kino, de una sola vez.",
          textEn: "Keeps your other Susejing plugins installed on this Kino up to date, all at once.",
          style: "p", color: "muted" },
        ...(state.gest && state.gest.resumen ? [{ type: "Text", text: String(state.gest.resumen), style: "p" }] : []),
        { type: "TextButton", icon: "search", labelText: "Revisar actualizaciones", labelTextEn: "Check for updates",
          onPressed: "gestRevisar" },
        { type: "ElevatedButton", icon: "sync", fill: true,
          labelText: "Actualizar plugins de Susejing", labelTextEn: "Update Susejing plugins",
          onPressed: "gestActualizar" }
      ] : []),
      { type: "Text",
        text: "¿No abre la ventanita? El método manual de siempre sigue en Ajustes ▸ AniTrack.",
        textEn: "No window? The manual method is still in Settings ▸ AniTrack.",
        style: "caption", color: "muted" },
      { type: "Text",
        text: "La sesión se guarda solo en este aparato: no viaja a tus otros equipos.",
        textEn: "The session is saved on this device only: it does not travel to your other devices.",
        style: "caption", color: "muted" }
    ] }] }
  };
}

// Los toques de la pantalla. «alLogin» y «malLogin» abren la ventanita de
// autorización (permitido justo después del toque de la persona); al caer
// en example.com la ventana se cierra sola, llega la dirección final y el
// token o el código queda guardado y probado en el mismo toque. Los toasts
// son honestos: si algo no salió, dicen qué pasó y que Ajustes sigue ahí.
export async function screenEvent(ev) {
  await null;
  const nombre = ev && ev.name;
  if (nombre === "open") {
    // Rellenar un nombre que falte: si ya hay sesión pero el «✓ sesión
    // como …» dice «tu cuenta» (p. ej. sesión pegada a mano en Ajustes),
    // se pregunta una sola vez aquí y la tarjeta se completa sola. Si la
    // red no ayuda, se queda en «tu cuenta»: no es error y no se avisa.
    try {
      const t = tokenAniList();
      if (t && !kino.storage.get("anilistNombre")) {
        const n = await probarTokenAniList(t);
        try { kino.storage.set("anilistNombre", n, { ttlMs: 2500000000 }); } catch (e2) { /* cache */ }
        return { state: { alNombre: n } };
      }
    } catch (e) { /* la red no ayudó: queda «tu cuenta», no es error */ }
    try {
      const malHay = !!(credencialesMAL() && (codigoMAL() || kino.storage.get("malRefreshTokenRotado")));
      if (malHay && !kino.storage.get("malNombre")) {
        const t = await malToken();
        const resp = await kino.fetch("https://api.myanimelist.net/v2/users/@me", {
          headers: { Authorization: "Bearer " + t }
        });
        if (resp && resp.ok) {
          const j = resp.json();
          const n = String((j && (j.name || j.id)) || "tu usuario");
          try {
            kino.storage.set("malNombre", n, { ttlMs: 2500000000 });
            kino.storage.set("malEstado", "ok", { ttlMs: 2500000000 });
          } catch (e2) { /* cache */ }
          return { state: { malNombre: n } };
        }
      }
    } catch (e) { /* idem: queda «tu cuenta», no es error */ }
    return null;
  }

  if (nombre === "probar2") {
    let mensaje = "";
    try { mensaje = await probarConexiones(); }
    catch (e) { mensaje = "✗ la prueba falló: " + String((e && (e.code || e.message)) || e).slice(0, 80); }
    return { toast: String(mensaje).slice(0, 180) };
  }

  if (nombre === "alLogin") {
    if (!kino.visualBrowser || !kino.visualBrowser.available) {
      return { toast: "Este aparato no puede abrir la ventanita: usa el método manual en Ajustes ▸ AniTrack",
        toastEn: "This device cannot open the window: use the manual method in Settings ▸ AniTrack" };
    }
    let r = null;
    try {
      r = await kino.visualBrowser.open({
        url: ANILIST_AUTH_URL,
        title: "AniList",
        doneWhen: { urlMatches: "https://example.com/*" },
        collect: { finalUrl: true },
        timeoutMs: 600000
      });
    } catch (e) {
      return { toast: "La ventanita no se pudo abrir (" + String((e && e.code) || "fallo") + "): el método manual sigue en Ajustes",
        toastEn: "The window could not open (" + String((e && e.code) || "failed") + "): the manual method still works in Settings" };
    }
    if (!r || r.status === "closed") {
      return { toast: "Quedó sin sesión: la ventanita se cerró antes de autorizar",
        toastEn: "No session saved: the window closed before authorizing" };
    }
    if (r.status === "timeout") {
      return { toast: "Quedó sin sesión: la ventanita esperó 10 minutos y se cerró; toca de nuevo cuando quieras",
        toastEn: "No session saved: the window waited 10 minutes and closed; tap again whenever you want" };
    }
    const token = tokenAniListDeUrl(r.finalUrl || "");
    if (!token) {
      return { toast: "Quedó sin sesión: la ventanita terminó sin el token (¿cancelaste la autorización?)",
        toastEn: "No session saved: the window finished without the token (did you cancel?)" };
    }
    try { kino.storage.set("alTokenAuto", token, { ttlMs: 2500000000 }); } catch (e2) { /* almacén lleno */ }
    try {
      const nombreAL = await probarTokenAniList(token);
      try { kino.storage.set("anilistNombre", nombreAL, { ttlMs: 2500000000 }); } catch (e3) { /* cache */ }
      return { state: { alNombre: nombreAL }, toast: "✓ AniList como " + nombreAL, toastEn: "✓ AniList as " + nombreAL };
    } catch (e) {
      try { kino.storage.remove("alTokenAuto"); } catch (e3) { /* cache */ }
      const porque = String((e && (e.status || e.message)) || "sin detalle").slice(0, 90);
      return { toast: "AniList rechazó el token (" + porque + "): quedó sin sesión",
        toastEn: "AniList rejected the token (" + porque + "): no session saved" };
    }
  }

  if (nombre === "malLogin") {
    if (!kino.visualBrowser || !kino.visualBrowser.available) {
      return { toast: "Este aparato no puede abrir la ventanita: usa el método manual en Ajustes ▸ AniTrack",
        toastEn: "This device cannot open the window: use the manual method in Settings ▸ AniTrack" };
    }
    let r = null;
    try {
      r = await kino.visualBrowser.open({
        url: MAL_AUTH_URL,
        title: "MyAnimeList",
        doneWhen: { urlMatches: "https://example.com/*" },
        collect: { finalUrl: true },
        timeoutMs: 600000
      });
    } catch (e) {
      return { toast: "La ventanita no se pudo abrir (" + String((e && e.code) || "fallo") + "): el método manual sigue en Ajustes",
        toastEn: "The window could not open (" + String((e && e.code) || "failed") + "): the manual method still works in Settings" };
    }
    if (!r || r.status === "closed") {
      return { toast: "Quedó sin sesión: la ventanita se cerró antes de autorizar",
        toastEn: "No session saved: the window closed before authorizing" };
    }
    if (r.status === "timeout") {
      return { toast: "Quedó sin sesión: la ventanita esperó 10 minutos y se cerró; toca de nuevo cuando quieras",
        toastEn: "No session saved: the window waited 10 minutes and closed; tap again whenever you want" };
    }
    const codigo = codigoMALDeUrl(r.finalUrl || "");
    if (!codigo) {
      return { toast: "Quedó sin sesión: la ventanita terminó sin el código (¿cancelaste la autorización?)",
        toastEn: "No session saved: the window finished without the code (did you cancel?)" };
    }
    try { kino.storage.set("malCodigoAuto", codigo, { ttlMs: 2500000000 }); } catch (e2) { /* almacén lleno */ }
    try {
      // El código es de un solo uso: se canjea aquí mismo y, si sirve, se
      // pregunta por el nombre para el «✓ sesión como …» de la tarjeta.
      const t = await malToken();
      const resp = await kino.fetch("https://api.myanimelist.net/v2/users/@me", {
        headers: { Authorization: "Bearer " + t }
      });
      if (!resp.ok) {
        try { kino.storage.set("malEstado", "error @me " + resp.status, { ttlMs: 2500000000 }); } catch (e3) { /* cache */ }
        return { toast: "MAL respondió " + resp.status + ": toca «Probar conexión» para confirmar",
          toastEn: "MAL answered " + resp.status + ": tap Test connection to confirm" };
      }
      const j = resp.json();
      const nombreMAL = String((j && (j.name || j.id)) || "tu usuario");
      try {
        kino.storage.set("malEstado", "ok", { ttlMs: 2500000000 });
        kino.storage.set("malNombre", nombreMAL, { ttlMs: 2500000000 });
      } catch (e3) { /* cache */ }
      return { state: { malNombre: nombreMAL }, toast: "✓ MyAnimeList como " + nombreMAL,
        toastEn: "✓ MyAnimeList as " + nombreMAL };
    } catch (e) {
      const porque = String((e && (e.status || e.code || e.message)) || "sin detalle").slice(0, 90);
      try { kino.storage.set("malEstado", "error " + porque.slice(0, 60), { ttlMs: 2500000000 }); } catch (e3) { /* cache */ }
      return { toast: "MAL rechazó el canje (" + porque + "): quedó sin sesión",
        toastEn: "MAL rejected the exchange (" + porque + "): no session saved" };
    }
  }

  if (nombre === "alLogout") {
    try { kino.storage.remove("alTokenAuto"); } catch (e) { /* cache */ }
    try { kino.storage.remove("anilistNombre"); } catch (e) { /* cache */ }
    return { state: { alNombre: "" },
      toast: "Sesión de AniList cerrada en este aparato; si pegaste una dirección a mano en Ajustes, esa sigue activa",
      toastEn: "AniList session closed on this device; if you pasted an address by hand in Settings, that one stays active" };
  }

  if (nombre === "malLogout") {
    const claves = ["malCodigoAuto", "malAccessToken", "malRefreshTokenRotado", "malNombre", "malEstado"];
    for (let i = 0; i < claves.length; i++) {
      try { kino.storage.remove(claves[i]); } catch (e) { /* cache */ }
    }
    return { state: { malNombre: "" },
      toast: "Sesión de MyAnimeList cerrada en este aparato; si pegaste una dirección a mano en Ajustes, esa sigue activa",
      toastEn: "MyAnimeList session closed on this device; if you pasted an address by hand in Settings, that one stays active" };
  }

  // v0.15.16 — los eventos «vincular» y «vincBorrar» se retiraron junto
  // con el formulario de la pantalla: la vinculación a mano vive en
  // MangaTrack, que enseña los pares por la puerta «aprender».

  if (nombre === "abrirAsistente") {
    if (!hayIA()) {
      return { toast: "Esta versión de Kino no trae el asistente de IA",
        toastEn: "This version of Kino does not include the AI assistant" };
    }
    return { route: { push: "asistente" } };
  }

  if (nombre === "asEnviar") {
    if (ev.route && ev.route.name && ev.route.name !== "asistente") return null;
    if (!hayIA()) {
      return { toast: "Esta versión de Kino no trae el asistente de IA",
        toastEn: "This version of Kino does not include the AI assistant" };
    }
    const q = String((ev.value && ev.value.q) || "").trim();
    if (!q) return null;
    const msjs = (((ev.state || {}).asMsjs) || []).slice(-20);
    msjs.push({ role: "user", text: q.slice(0, 500) });
    const respuesta = await asistenteResponder(msjs);
    msjs.push({ role: "assistant", text: String(respuesta || "…").slice(0, 4000) });
    return { state: { asMsjs: msjs, asBusy: false } };
  }

  if (nombre === "gestRevisar") {
    if (!hayGestion()) {
      return { toast: "Este Kino no trae Gestionar",
        toastEn: "This Kino does not include Manage" };
    }
    try {
      const lista = await kino.manage.updates();
      const lineas = (Array.isArray(lista) ? lista : []).map((p) =>
        "• " + String((p && (p.name || p.repo || p.id)) || "plugin") + ": " +
        ((p && p.update) ? ("actualización disponible " + String((p.update && (p.update.version || p.update)) || "")) : "al día"));
      return { state: { gest: { resumen: lineas.length ? lineas.join("\n").slice(0, 500) : "No hay otros plugins de Susejing instalados." } } };
    } catch (e) {
      const code = String((e && e.code) || "");
      if (code === "permission_denied") {
        return { toast: "Kino pide que tus plugins estén firmados con tu llave de autor para Gestionar; por ahora solo revisa actualizaciones a mano",
          toastEn: "Kino requires your plugins to be signed with your author key for Manage; for now check updates manually" };
      }
      return { toast: "No se pudo revisar (" + String((e && (e.code || e.message)) || e).slice(0, 60) + ")",
        toastEn: "Could not check (" + String((e && (e.code || e.message)) || e).slice(0, 60) + ")" };
    }
  }

  if (nombre === "gestActualizar") {
    if (!hayGestion()) {
      return { toast: "Este Kino no trae Gestionar",
        toastEn: "This Kino does not include Manage" };
    }
    try {
      const r = await kino.manage.updateAll({});
      if (r && r.started) return { toast: "Actualización en marcha; Kino te avisa al terminar", toastEn: "Update started; Kino tells you when it is done" };
      if (r && r.running) return { toast: "Ya hay una actualización corriendo", toastEn: "An update is already running" };
      return { toast: "No se inició la pasada", toastEn: "The update did not start" };
    } catch (e) {
      const code = String((e && e.code) || "");
      if (code === "auto_update_off") return { toast: "Las actualizaciones automáticas están apagadas en Ajustes", toastEn: "Automatic updates are off in Settings" };
      if (code === "permission_denied") return { toast: "Gestionar necesita plugins firmados con la llave de autor de Susejing; aún no lo están, así que actualiza a mano por ahora", toastEn: "Manage requires Susejing plugins signed with the author key; they are not yet, so update manually for now" };
      return { toast: "No se pudo iniciar (" + (code || String(e).slice(0, 60)) + ")",
        toastEn: "Could not start (" + (code || String(e).slice(0, 60)) + ")" };
    }
  }

  return null;
}
