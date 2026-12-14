SAGIO.categorie({
  id: 'meteo', emoji: '⛅', couleur: '#3ba5e0',
  nom: { fr: 'Météo et climat', en: 'Weather and climate', vi: 'Thời tiết và khí hậu', es: 'Tiempo y clima' },
  questions: [
    {
      id: 'arc-en-ciel',
      q: { fr: 'Pourquoi voit-on des arcs-en-ciel ?', en: 'Why do we see rainbows?', vi: 'Vì sao có cầu vồng?', es: '¿Por qué vemos arcoíris?' },
      r: {
        fr: 'Quand le Soleil brille derrière toi et qu’il pleut devant toi, chaque goutte agit comme un petit prisme : la lumière y entre, se réfléchit au fond et ressort en se décomposant, car chaque couleur est déviée d’un angle un peu différent. Le rouge sort à environ 42° et le violet à 40°, d’où l’arc coloré.',
        en: 'When the Sun is behind you and rain is in front of you, each drop acts like a tiny prism: light enters, reflects off the back and comes out split up, because each colour bends by a slightly different angle. Red exits at about 42° and violet at 40°, which makes the coloured arc.',
        vi: 'Khi Mặt Trời ở sau lưng và có mưa trước mặt, mỗi giọt nước như một lăng kính nhỏ: ánh sáng đi vào, phản xạ ở mặt sau rồi đi ra và bị tách thành các màu, vì mỗi màu bị bẻ cong một góc hơi khác nhau. Màu đỏ ló ra ở góc khoảng 42°, màu tím ở 40°, tạo nên vòng cung nhiều màu.',
        es: 'Cuando el Sol está detrás de ti y llueve delante, cada gota actúa como un pequeño prisma: la luz entra, se refleja en el fondo y sale descompuesta, porque cada color se desvía un ángulo un poco distinto. El rojo sale a unos 42° y el violeta a 40°, de ahí el arco de colores.',
      },
      fait: {
        fr: 'Vu d’un avion, un arc-en-ciel peut former un cercle complet.',
        en: 'Seen from an airplane, a rainbow can be a full circle.',
        vi: 'Nhìn từ máy bay, cầu vồng có thể là một vòng tròn trọn vẹn.',
        es: 'Visto desde un avión, un arcoíris puede formar un círculo completo.',
      },
      source: { titre: 'Wikipedia — Rainbow', url: 'https://en.wikipedia.org/wiki/Rainbow' },
    },
    {
      id: 'tonnerre',
      q: { fr: 'Pourquoi voit-on l’éclair avant d’entendre le tonnerre ?', en: 'Why do we see lightning before we hear thunder?', vi: 'Vì sao ta thấy chớp trước khi nghe sấm?', es: '¿Por qué vemos el relámpago antes de oír el trueno?' },
      r: {
        fr: 'L’éclair chauffe l’air à environ 30 000 °C en une fraction de seconde. L’air se dilate brutalement et produit une onde sonore : le tonnerre. Les deux naissent en même temps, mais la lumière voyage presque instantanément tandis que le son parcourt seulement environ 340 mètres par seconde.',
        en: 'Lightning heats the air to about 30,000 °C in a split second. The air expands violently and makes a sound wave: thunder. Both are born at the same moment, but light arrives almost instantly while sound travels only about 340 metres per second.',
        vi: 'Tia sét làm không khí nóng lên khoảng 30.000 °C chỉ trong tích tắc. Không khí giãn nở đột ngột và tạo ra sóng âm: đó là tiếng sấm. Cả hai sinh ra cùng lúc, nhưng ánh sáng đến gần như tức thì, còn âm thanh chỉ đi khoảng 340 mét mỗi giây.',
        es: 'El rayo calienta el aire a unos 30 000 °C en una fracción de segundo. El aire se expande de golpe y produce una onda sonora: el trueno. Ambos nacen a la vez, pero la luz llega casi al instante mientras el sonido recorre solo unos 340 metros por segundo.',
      },
      fait: {
        fr: 'Compte les secondes entre l’éclair et le tonnerre, divise par 3 : tu obtiens la distance de l’orage en kilomètres.',
        en: 'Count the seconds between flash and thunder and divide by 3 to get the storm’s distance in kilometres.',
        vi: 'Đếm số giây giữa chớp và sấm rồi chia cho 3: bạn sẽ có khoảng cách đến cơn giông tính bằng ki-lô-mét.',
        es: 'Cuenta los segundos entre el relámpago y el trueno y divide entre 3: obtienes la distancia de la tormenta en kilómetros.',
      },
      source: { titre: 'NOAA National Weather Service — Thunder', url: 'https://www.weather.gov/safety/lightning-science-thunder' },
    },
    {
      id: 'nuages-flottent',
      q: { fr: 'Pourquoi les nuages flottent-ils ?', en: 'Why do clouds float?', vi: 'Vì sao mây lơ lửng trên trời?', es: '¿Por qué flotan las nubes?' },
      r: {
        fr: 'Un nuage est fait de milliards de gouttelettes si minuscules qu’elles tombent extrêmement lentement, et les courants d’air qui montent suffisent à les maintenir en hauteur. De plus, l’air humide et un peu plus chaud du nuage est plus léger que l’air sec autour. Quand les gouttes grossissent, elles tombent : c’est la pluie.',
        en: 'A cloud is made of billions of droplets so tiny that they fall extremely slowly, and rising air currents are enough to hold them up. Also, the cloud’s moist, slightly warmer air is lighter than the dry air around it. When the drops grow big enough, they fall as rain.',
        vi: 'Đám mây gồm hàng tỉ giọt nước li ti, nhỏ đến mức rơi cực kỳ chậm, và các luồng không khí bốc lên đủ sức giữ chúng trên cao. Hơn nữa, không khí ẩm và hơi ấm trong mây nhẹ hơn không khí khô xung quanh. Khi các giọt to dần lên, chúng rơi xuống thành mưa.',
        es: 'Una nube está hecha de miles de millones de gotitas tan diminutas que caen muy despacio, y las corrientes de aire ascendentes bastan para sostenerlas. Además, el aire húmedo y algo más cálido de la nube pesa menos que el aire seco de alrededor. Cuando las gotas crecen, caen: es la lluvia.',
      },
      fait: {
        fr: 'Un petit nuage cumulus en forme de mouton peut contenir plusieurs centaines de tonnes d’eau.',
        en: 'A small fluffy cumulus cloud can hold several hundred tonnes of water.',
        vi: 'Một đám mây tích nhỏ trông như cục bông có thể chứa vài trăm tấn nước.',
        es: 'Una pequeña nube cúmulo puede contener varios cientos de toneladas de agua.',
      },
      source: { titre: 'Wikipedia — Cloud', url: 'https://en.wikipedia.org/wiki/Cloud' },
    },
    {
      id: 'neige-blanche',
      q: { fr: 'Pourquoi la neige est-elle blanche ?', en: 'Why is snow white?', vi: 'Vì sao tuyết có màu trắng?', es: '¿Por qué la nieve es blanca?' },
      r: {
        fr: 'Un glaçon est transparent. Mais la neige est faite d’innombrables cristaux avec plein de facettes et d’air entre eux. La lumière rebondit sur toutes ces surfaces et repart dans tous les sens, sans qu’aucune couleur soit absorbée plus qu’une autre. Toutes les couleurs mélangées nous reviennent : on voit du blanc.',
        en: 'An ice cube is clear. But snow is made of countless crystals with many facets and air between them. Light bounces off all those surfaces and scatters in every direction, with no colour absorbed more than another. All the colours come back mixed together, so we see white.',
        vi: 'Một cục nước đá thì trong suốt. Nhưng tuyết gồm vô số tinh thể có nhiều mặt cạnh và không khí xen giữa. Ánh sáng dội lại trên tất cả các bề mặt ấy và tỏa ra mọi hướng, không màu nào bị hấp thụ nhiều hơn màu nào. Mọi màu trộn lẫn trở lại mắt ta nên ta thấy màu trắng.',
        es: 'Un cubito de hielo es transparente. Pero la nieve está formada por innumerables cristales con muchas caras y aire entre ellos. La luz rebota en todas esas superficies y sale en todas direcciones, sin que ningún color se absorba más que otro. Todos los colores mezclados vuelven a nuestros ojos: vemos blanco.',
      },
      fait: {
        fr: 'Tous les flocons ont six branches, car les molécules d’eau s’assemblent en hexagones en gelant.',
        en: 'Snowflakes have six arms because water molecules lock together in hexagons when they freeze.',
        vi: 'Bông tuyết nào cũng có sáu cánh vì các phân tử nước liên kết thành hình lục giác khi đóng băng.',
        es: 'Todos los copos tienen seis brazos, porque las moléculas de agua se unen en hexágonos al congelarse.',
      },
      source: { titre: 'NSIDC — Snow science', url: 'https://nsidc.org/learn/parts-cryosphere/snow/science-snow' },
    },
    {
      id: 'vent',
      q: { fr: 'Pourquoi le vent souffle-t-il ?', en: 'Why does the wind blow?', vi: 'Vì sao có gió?', es: '¿Por qué sopla el viento?' },
      r: {
        fr: 'Le Soleil ne chauffe pas la Terre partout de la même façon. L’air chaud, plus léger, monte et laisse une zone de basse pression ; l’air plus froid et plus lourd d’une zone de haute pression accourt pour prendre sa place. Ce déplacement de l’air des hautes vers les basses pressions, c’est le vent.',
        en: 'The Sun does not heat Earth evenly. Warm, lighter air rises and leaves an area of low pressure; cooler, heavier air from a high-pressure area rushes in to take its place. That movement of air from high to low pressure is wind.',
        vi: 'Mặt Trời không sưởi ấm Trái Đất đều khắp mọi nơi. Không khí nóng nhẹ hơn bốc lên, để lại vùng áp thấp; không khí lạnh và nặng hơn từ vùng áp cao tràn tới thế chỗ. Sự chuyển động của không khí từ nơi áp cao đến nơi áp thấp chính là gió.',
        es: 'El Sol no calienta la Tierra por igual en todas partes. El aire caliente, más ligero, sube y deja una zona de baja presión; el aire más frío y pesado de una zona de alta presión acude a ocupar su lugar. Ese desplazamiento del aire de las altas a las bajas presiones es el viento.',
      },
      fait: {
        fr: 'La brise de mer souffle de la mer vers la terre le jour, et s’inverse souvent la nuit.',
        en: 'A sea breeze blows from sea to land during the day and often reverses at night.',
        vi: 'Gió biển thổi từ biển vào đất liền ban ngày và thường đổi chiều vào ban đêm.',
        es: 'La brisa marina sopla del mar a la tierra de día y a menudo se invierte de noche.',
      },
      source: { titre: 'Wikipedia — Wind', url: 'https://en.wikipedia.org/wiki/Wind' },
    },
    {
      id: 'effet-serre',
      q: { fr: 'Pourquoi la Terre se réchauffe-t-elle ?', en: 'Why is the Earth getting warmer?', vi: 'Vì sao Trái Đất đang nóng lên?', es: '¿Por qué se está calentando la Tierra?' },
      r: {
        fr: 'Certains gaz de l’atmosphère, comme le gaz carbonique et le méthane, retiennent une partie de la chaleur que la Terre renvoie vers l’espace : c’est l’effet de serre, naturel et utile. En brûlant charbon, pétrole et gaz et en coupant des forêts, les humains ont beaucoup augmenté ces gaz, donc la chaleur retenue.',
        en: 'Some gases in the atmosphere, such as carbon dioxide and methane, trap part of the heat Earth sends back to space: this is the greenhouse effect, natural and useful. By burning coal, oil and gas and cutting forests, humans have greatly increased these gases, and so the heat trapped.',
        vi: 'Một số khí trong khí quyển như CO₂ và mê-tan giữ lại một phần nhiệt mà Trái Đất tỏa ra vũ trụ: đó là hiệu ứng nhà kính, vốn tự nhiên và có ích. Do đốt than, dầu, khí đốt và chặt phá rừng, con người đã làm lượng khí này tăng mạnh, nên nhiệt bị giữ lại nhiều hơn.',
        es: 'Algunos gases de la atmósfera, como el dióxido de carbono y el metano, retienen parte del calor que la Tierra devuelve al espacio: es el efecto invernadero, natural y útil. Al quemar carbón, petróleo y gas y talar bosques, los humanos han aumentado mucho esos gases y, por tanto, el calor retenido.',
      },
      fait: {
        fr: 'Sans effet de serre naturel, la température moyenne de la Terre serait d’environ −18 °C au lieu de +15 °C.',
        en: 'Without the natural greenhouse effect, Earth’s average temperature would be about −18 °C instead of +15 °C.',
        vi: 'Nếu không có hiệu ứng nhà kính tự nhiên, nhiệt độ trung bình của Trái Đất sẽ khoảng −18 °C thay vì +15 °C.',
        es: 'Sin el efecto invernadero natural, la temperatura media de la Tierra sería de unos −18 °C en lugar de +15 °C.',
      },
      source: { titre: 'NASA Science — Climate Change', url: 'https://science.nasa.gov/climate-change/' },
    },
  ],
});
