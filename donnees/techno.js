SAGIO.categorie({
  id: 'techno', emoji: '💡', couleur: '#f59e0b',
  nom: { fr: 'Technologie et inventions', en: 'Technology and inventions', vi: 'Công nghệ và phát minh', es: 'Tecnología e inventos' },
  questions: [
    {
      id: 'micro-ondes',
      q: { fr: 'Pourquoi le micro-ondes chauffe-t-il les aliments ?', en: 'Why does a microwave oven heat food?', vi: 'Vì sao lò vi sóng làm nóng thức ăn?', es: '¿Por qué el microondas calienta la comida?' },
      r: {
        fr: 'Le four émet des ondes électromagnétiques, les micro-ondes. Les molécules d’eau des aliments ont un côté positif et un côté négatif : elles essaient de s’aligner sur le champ des ondes, qui s’inverse des milliards de fois par seconde. En tournant sans cesse et en se bousculant, elles produisent de la chaleur.',
        en: 'The oven gives off electromagnetic waves called microwaves. Water molecules in food have a positive and a negative side: they try to line up with the waves’ field, which flips billions of times a second. Constantly turning and jostling, they produce heat.',
        vi: 'Lò phát ra sóng điện từ gọi là vi sóng. Phân tử nước trong thức ăn có một đầu dương và một đầu âm: chúng cố xoay theo trường của sóng, vốn đổi chiều hàng tỉ lần mỗi giây. Do xoay liên tục và va chạm nhau, chúng sinh ra nhiệt.',
        es: 'El horno emite ondas electromagnéticas, las microondas. Las moléculas de agua de los alimentos tienen un lado positivo y otro negativo: intentan alinearse con el campo de las ondas, que se invierte miles de millones de veces por segundo. Al girar sin parar y chocar entre sí, producen calor.',
      },
      fait: {
        fr: 'Le micro-ondes a été inventé par hasard en 1945 : une barre de chocolat a fondu dans la poche d’un ingénieur qui travaillait près d’un radar.',
        en: 'The microwave oven was invented by chance in 1945: a chocolate bar melted in the pocket of an engineer working near a radar.',
        vi: 'Lò vi sóng được phát minh tình cờ năm 1945: một thanh sô-cô-la bị chảy trong túi của một kỹ sư làm việc gần máy ra-đa.',
        es: 'El microondas se inventó por casualidad en 1945: una chocolatina se derritió en el bolsillo de un ingeniero que trabajaba junto a un radar.',
      },
      source: { titre: 'Wikipedia — Microwave oven', url: 'https://en.wikipedia.org/wiki/Microwave_oven' },
    },
    {
      id: 'ecran-tactile',
      q: { fr: 'Pourquoi l’écran tactile ne réagit-il pas avec des gants ?', en: 'Why doesn’t a touchscreen work with gloves?', vi: 'Vì sao đeo găng tay thì không bấm được màn hình cảm ứng?', es: '¿Por qué la pantalla táctil no funciona con guantes?' },
      r: {
        fr: 'La plupart des écrans de téléphone sont capacitifs : une grille invisible sous la vitre crée un petit champ électrique. Ton doigt, qui conduit l’électricité, perturbe ce champ à l’endroit touché, et le téléphone le détecte. Un gant ordinaire isole ton doigt : le champ ne change pas. Les gants « tactiles » ont des fils conducteurs au bout des doigts.',
        en: 'Most phone screens are capacitive: an invisible grid under the glass creates a small electric field. Your finger, which conducts electricity, disturbs the field where you touch, and the phone detects it. An ordinary glove insulates your finger, so the field does not change. “Touchscreen” gloves have conductive threads in the fingertips.',
        vi: 'Phần lớn màn hình điện thoại là loại điện dung: một lưới vô hình dưới mặt kính tạo ra điện trường nhỏ. Ngón tay dẫn điện làm điện trường thay đổi ở chỗ chạm và điện thoại nhận ra. Găng tay thường cách điện nên điện trường không đổi. Găng tay “cảm ứng” có sợi dẫn điện ở đầu ngón.',
        es: 'La mayoría de las pantallas de móvil son capacitivas: una rejilla invisible bajo el cristal crea un pequeño campo eléctrico. Tu dedo, que conduce la electricidad, altera el campo donde tocas, y el teléfono lo detecta. Un guante normal aísla el dedo y el campo no cambia. Los guantes «táctiles» llevan hilos conductores en las yemas.',
      },
      fait: {
        fr: 'Une saucisse peut faire fonctionner un écran tactile, car elle est humide et conduit l’électricité.',
        en: 'A sausage can operate a touchscreen, because it is moist and conducts electricity.',
        vi: 'Một chiếc xúc xích cũng bấm được màn hình cảm ứng vì nó ẩm và dẫn điện.',
        es: 'Una salchicha puede manejar una pantalla táctil, porque es húmeda y conduce la electricidad.',
      },
      source: { titre: 'Wikipedia — Capacitive sensing', url: 'https://en.wikipedia.org/wiki/Capacitive_sensing' },
    },
    {
      id: 'frigo-froid',
      q: { fr: 'Pourquoi le réfrigérateur fait-il du froid ?', en: 'Why does a refrigerator keep things cold?', vi: 'Vì sao tủ lạnh làm lạnh được?', es: '¿Por qué el refrigerador enfría?' },
      r: {
        fr: 'Un liquide qui s’évapore absorbe de la chaleur, comme la sueur qui nous rafraîchit. Dans le frigo, un fluide circule dans des tuyaux : il s’évapore à l’intérieur en prenant la chaleur des aliments, puis un compresseur le recomprime et il relâche cette chaleur à l’arrière de l’appareil. Le frigo ne crée pas de froid : il déplace la chaleur.',
        en: 'An evaporating liquid absorbs heat, like sweat cooling us down. In a fridge, a fluid flows through pipes: it evaporates inside, taking heat from the food, then a compressor squeezes it again and it releases that heat at the back of the appliance. A fridge does not make cold: it moves heat.',
        vi: 'Chất lỏng khi bay hơi sẽ hấp thụ nhiệt, giống như mồ hôi làm ta mát. Trong tủ lạnh, một chất làm lạnh chảy trong ống: nó bay hơi bên trong và lấy nhiệt từ thức ăn, rồi máy nén ép nó lại và nó tỏa nhiệt ra phía sau tủ. Tủ lạnh không tạo ra cái lạnh: nó chuyển nhiệt đi chỗ khác.',
        es: 'Un líquido que se evapora absorbe calor, como el sudor que nos refresca. En la nevera circula un fluido por unos tubos: se evapora dentro tomando el calor de los alimentos, luego un compresor lo vuelve a comprimir y suelta ese calor en la parte trasera del aparato. La nevera no crea frío: traslada el calor.',
      },
      fait: {
        fr: 'C’est pour cela que l’arrière ou les côtés d’un réfrigérateur sont tièdes.',
        en: 'That is why the back or sides of a fridge feel warm.',
        vi: 'Đó là lý do mặt sau hoặc hai bên hông tủ lạnh thường ấm.',
        es: 'Por eso la parte trasera o los lados de la nevera están tibios.',
      },
      source: { titre: 'Wikipedia — Vapor-compression refrigeration', url: 'https://en.wikipedia.org/wiki/Vapor-compression_refrigeration' },
    },
    {
      id: 'gps',
      q: { fr: 'Pourquoi le GPS sait-il où je suis ?', en: 'Why does GPS know where I am?', vi: 'Vì sao GPS biết tôi đang ở đâu?', es: '¿Por qué el GPS sabe dónde estoy?' },
      r: {
        fr: 'Une trentaine de satellites tournent autour de la Terre et envoient sans cesse un signal qui dit l’heure exacte, donnée par des horloges atomiques, et leur position. Ton téléphone mesure combien de temps chaque signal a mis pour arriver, donc sa distance à chaque satellite. Avec au moins quatre satellites, il calcule où tu te trouves.',
        en: 'About thirty satellites orbit Earth, constantly sending a signal with the exact time, from atomic clocks, and their position. Your phone measures how long each signal took to arrive, and so its distance to each satellite. With at least four satellites, it works out where you are.',
        vi: 'Khoảng ba mươi vệ tinh quay quanh Trái Đất, liên tục gửi tín hiệu cho biết giờ chính xác (theo đồng hồ nguyên tử) và vị trí của chúng. Điện thoại đo thời gian mỗi tín hiệu đi đến, từ đó biết khoảng cách tới từng vệ tinh. Với ít nhất bốn vệ tinh, nó tính ra vị trí của bạn.',
        es: 'Una treintena de satélites giran alrededor de la Tierra y envían sin parar una señal con la hora exacta, de relojes atómicos, y su posición. Tu teléfono mide cuánto tardó cada señal en llegar y, por tanto, su distancia a cada satélite. Con al menos cuatro satélites, calcula dónde estás.',
      },
      fait: {
        fr: 'Sans les corrections de la relativité d’Einstein, le GPS se tromperait de plusieurs kilomètres par jour.',
        en: 'Without corrections from Einstein’s relativity, GPS would drift by several kilometres a day.',
        vi: 'Nếu không hiệu chỉnh theo thuyết tương đối của Einstein, GPS sẽ sai lệch vài ki-lô-mét mỗi ngày.',
        es: 'Sin las correcciones de la relatividad de Einstein, el GPS se equivocaría varios kilómetros al día.',
      },
      source: { titre: 'GPS.gov', url: 'https://www.gps.gov/' },
    },
    {
      id: 'ampoule',
      q: { fr: 'Pourquoi une ampoule DEL consomme-t-elle moins qu’une ampoule ordinaire ?', en: 'Why does an LED bulb use less power than an old bulb?', vi: 'Vì sao bóng đèn LED tốn ít điện hơn bóng đèn sợi đốt?', es: '¿Por qué una bombilla LED gasta menos que una bombilla clásica?' },
      r: {
        fr: 'L’ampoule à incandescence fait passer le courant dans un filament si fin qu’il chauffe à plus de 2 000 °C et brille ; environ 90 % de l’énergie part en chaleur. Une DEL produit la lumière autrement : dans un petit cristal semi-conducteur, les électrons libèrent directement leur énergie sous forme de lumière, avec très peu de chaleur.',
        en: 'An incandescent bulb sends current through a filament so thin it heats to over 2,000 °C and glows; about 90% of the energy is lost as heat. An LED makes light differently: in a small semiconductor crystal, electrons release their energy directly as light, with very little heat.',
        vi: 'Bóng đèn sợi đốt cho dòng điện chạy qua một sợi tóc rất mảnh, nóng tới hơn 2.000 °C và phát sáng; khoảng 90% năng lượng bị mất thành nhiệt. Đèn LED tạo ánh sáng theo cách khác: trong một tinh thể bán dẫn nhỏ, các electron giải phóng năng lượng trực tiếp thành ánh sáng, rất ít tỏa nhiệt.',
        es: 'La bombilla incandescente hace pasar la corriente por un filamento tan fino que se calienta a más de 2000 °C y brilla; cerca del 90 % de la energía se pierde en calor. Un LED produce luz de otra forma: en un pequeño cristal semiconductor, los electrones liberan su energía directamente como luz, con muy poco calor.',
      },
      fait: {
        fr: 'Une ampoule DEL peut durer plus de 15 000 heures, une ampoule à incandescence environ 1 000.',
        en: 'An LED bulb can last over 15,000 hours; an incandescent bulb about 1,000.',
        vi: 'Bóng LED có thể dùng hơn 15.000 giờ, còn bóng sợi đốt chỉ khoảng 1.000 giờ.',
        es: 'Una bombilla LED puede durar más de 15 000 horas; una incandescente, unas 1000.',
      },
      source: { titre: 'Wikipedia — Light-emitting diode', url: 'https://en.wikipedia.org/wiki/Light-emitting_diode' },
    },
    {
      id: 'internet',
      q: { fr: 'Pourquoi peut-on voir une vidéo de l’autre bout du monde en une seconde ?', en: 'Why can we watch a video from across the world in a second?', vi: 'Vì sao ta xem được video từ bên kia Trái Đất chỉ trong một giây?', es: '¿Por qué podemos ver un vídeo del otro lado del mundo en un segundo?' },
      r: {
        fr: 'Internet relie des milliards d’appareils grâce à d’immenses câbles, dont beaucoup sont posés au fond des océans. Les données y voyagent sous forme d’impulsions de lumière dans des fibres optiques, à environ 200 000 km par seconde. La vidéo est découpée en petits paquets qui empruntent chacun le meilleur chemin, puis se réassemblent chez toi.',
        en: 'The Internet links billions of devices through huge cables, many laid on the ocean floor. Data travels through them as pulses of light in optical fibres, at about 200,000 km per second. A video is split into small packets that each take the best route, then reassemble on your device.',
        vi: 'Internet kết nối hàng tỉ thiết bị qua những tuyến cáp khổng lồ, nhiều tuyến nằm dưới đáy đại dương. Dữ liệu đi trong sợi quang dưới dạng xung ánh sáng, với tốc độ khoảng 200.000 km mỗi giây. Video được chia thành nhiều gói nhỏ, mỗi gói đi theo đường tốt nhất, rồi ghép lại trên máy của bạn.',
        es: 'Internet conecta miles de millones de aparatos con enormes cables, muchos tendidos en el fondo de los océanos. Los datos viajan por ellos como pulsos de luz en fibras ópticas, a unos 200 000 km por segundo. El vídeo se divide en pequeños paquetes que toman cada uno el mejor camino y se vuelven a juntar en tu aparato.',
      },
      fait: {
        fr: 'Plus de 95 % des données internationales passent par des câbles sous-marins, pas par des satellites.',
        en: 'Over 95% of international data travels through undersea cables, not satellites.',
        vi: 'Hơn 95% dữ liệu quốc tế đi qua cáp ngầm dưới biển chứ không phải vệ tinh.',
        es: 'Más del 95 % de los datos internacionales pasan por cables submarinos, no por satélites.',
      },
      source: { titre: 'Wikipedia — Submarine communications cable', url: 'https://en.wikipedia.org/wiki/Submarine_communications_cable' },
    },
  ],
});
