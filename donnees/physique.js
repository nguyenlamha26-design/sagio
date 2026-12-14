SAGIO.categorie({
  id: 'physique', emoji: '🧲', couleur: '#5b7cfa',
  nom: { fr: 'Physique du quotidien', en: 'Everyday physics', vi: 'Vật lý quanh ta', es: 'Física cotidiana' },
  questions: [
    {
      id: 'bateau-flotte',
      q: { fr: 'Pourquoi un énorme bateau en acier flotte-t-il ?', en: 'Why does a huge steel ship float?', vi: 'Vì sao con tàu thép khổng lồ nổi được?', es: '¿Por qué flota un enorme barco de acero?' },
      r: {
        fr: 'Un objet dans l’eau est poussé vers le haut par une force égale au poids de l’eau qu’il déplace : c’est le principe d’Archimède. La coque d’un navire est creuse et remplie d’air ; elle déplace un volume d’eau énorme dont le poids dépasse celui du bateau. Une bille d’acier pleine, elle, coule.',
        en: 'An object in water is pushed upward by a force equal to the weight of the water it displaces: Archimedes’ principle. A ship’s hull is hollow and full of air, so it displaces a huge volume of water that weighs more than the ship. A solid steel ball, on the other hand, sinks.',
        vi: 'Một vật trong nước bị đẩy lên bởi một lực bằng trọng lượng phần nước mà nó chiếm chỗ: đó là nguyên lý Ác-si-mét. Thân tàu rỗng và chứa đầy không khí nên chiếm chỗ một lượng nước khổng lồ, nặng hơn cả con tàu. Còn một viên bi thép đặc thì chìm.',
        es: 'Un objeto en el agua es empujado hacia arriba por una fuerza igual al peso del agua que desplaza: el principio de Arquímedes. El casco de un barco es hueco y está lleno de aire, así que desplaza un volumen enorme de agua que pesa más que el barco. Una bola de acero maciza, en cambio, se hunde.',
      },
      fait: {
        fr: 'On flotte plus facilement dans la mer Morte, car son eau très salée est beaucoup plus dense.',
        en: 'It is easier to float in the Dead Sea because its very salty water is much denser.',
        vi: 'Ở Biển Chết, người ta nổi dễ dàng hơn vì nước rất mặn nên đặc hơn nhiều.',
        es: 'En el mar Muerto se flota con más facilidad porque su agua, muy salada, es mucho más densa.',
      },
      source: { titre: 'Wikipedia — Archimedes’ principle', url: 'https://en.wikipedia.org/wiki/Archimedes%27_principle' },
    },
    {
      id: 'aimant',
      q: { fr: 'Pourquoi les aimants attirent-ils le fer ?', en: 'Why do magnets attract iron?', vi: 'Vì sao nam châm hút sắt?', es: '¿Por qué los imanes atraen el hierro?' },
      r: {
        fr: 'Chaque atome de fer se comporte comme un minuscule aimant. Dans un aimant, ces petits aimants sont tous alignés dans le même sens et créent un champ magnétique. Approché d’un morceau de fer, ce champ aligne à son tour les atomes du fer, qui devient un aimant temporaire : les deux s’attirent.',
        en: 'Each iron atom behaves like a tiny magnet. In a magnet, these tiny magnets all point the same way and create a magnetic field. Brought near a piece of iron, that field lines up the iron’s atoms too, turning it into a temporary magnet, so the two attract.',
        vi: 'Mỗi nguyên tử sắt giống như một nam châm tí hon. Trong nam châm, các nam châm tí hon này đều xếp cùng một hướng và tạo ra từ trường. Khi đưa lại gần miếng sắt, từ trường ấy làm các nguyên tử sắt cũng xếp thẳng hàng, biến miếng sắt thành nam châm tạm thời, nên chúng hút nhau.',
        es: 'Cada átomo de hierro se comporta como un imán diminuto. En un imán, esos pequeños imanes apuntan todos en el mismo sentido y crean un campo magnético. Al acercarlo a un trozo de hierro, el campo alinea también sus átomos y lo convierte en un imán temporal: ambos se atraen.',
      },
      fait: {
        fr: 'La Terre elle-même est un gigantesque aimant : c’est pour cela que l’aiguille d’une boussole indique le nord.',
        en: 'Earth itself is a giant magnet: that is why a compass needle points north.',
        vi: 'Bản thân Trái Đất là một nam châm khổng lồ: vì vậy kim la bàn luôn chỉ hướng bắc.',
        es: 'La Tierra misma es un imán gigante: por eso la aguja de la brújula señala el norte.',
      },
      source: { titre: 'Wikipedia — Ferromagnetism', url: 'https://en.wikipedia.org/wiki/Ferromagnetism' },
    },
    {
      id: 'avion-vole',
      q: { fr: 'Pourquoi un avion peut-il voler ?', en: 'Why can an airplane fly?', vi: 'Vì sao máy bay bay được?', es: '¿Por qué puede volar un avión?' },
      r: {
        fr: 'Les moteurs poussent l’avion vers l’avant. Ses ailes, légèrement inclinées et bombées, dévient l’air qui les traverse vers le bas. En retour, l’air pousse l’aile vers le haut : c’est la portance. La pression devient plus faible au-dessus de l’aile qu’en dessous. Quand la portance dépasse le poids de l’avion, il décolle.',
        en: 'The engines push the plane forward. Its slightly tilted, curved wings deflect the passing air downward. In return the air pushes the wing upward: that is lift. Pressure ends up lower above the wing than below it. When lift exceeds the plane’s weight, it takes off.',
        vi: 'Động cơ đẩy máy bay tiến về phía trước. Đôi cánh hơi nghiêng và cong làm luồng không khí đi qua bị hướng xuống dưới. Ngược lại, không khí đẩy cánh lên trên: đó là lực nâng. Áp suất phía trên cánh trở nên thấp hơn phía dưới. Khi lực nâng lớn hơn trọng lượng, máy bay cất cánh.',
        es: 'Los motores empujan el avión hacia delante. Sus alas, algo inclinadas y curvas, desvían hacia abajo el aire que las atraviesa. A cambio, el aire empuja el ala hacia arriba: es la sustentación. La presión queda más baja encima del ala que debajo. Cuando la sustentación supera el peso del avión, despega.',
      },
      fait: {
        fr: 'Un gros avion de ligne décolle autour de 250 à 300 km/h.',
        en: 'A large airliner takes off at around 250 to 300 km/h.',
        vi: 'Một chiếc máy bay chở khách lớn cất cánh ở tốc độ khoảng 250 đến 300 km/h.',
        es: 'Un gran avión de pasajeros despega a unos 250 a 300 km/h.',
      },
      source: { titre: 'NASA Glenn — What is Lift?', url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/what-is-lift/' },
    },
    {
      id: 'echo',
      q: { fr: 'Pourquoi entend-on de l’écho ?', en: 'Why do we hear echoes?', vi: 'Vì sao có tiếng vang?', es: '¿Por qué oímos el eco?' },
      r: {
        fr: 'Le son est une vibration de l’air qui se propage en ondes. Quand ces ondes frappent une grande surface dure, comme une falaise ou un mur, elles rebondissent comme une balle. Si l’obstacle est assez loin (au moins 17 mètres environ), le son réfléchi nous revient assez tard pour qu’on l’entende séparément : c’est l’écho.',
        en: 'Sound is a vibration of the air that travels in waves. When these waves hit a large hard surface such as a cliff or wall, they bounce back like a ball. If the obstacle is far enough away (at least about 17 metres), the reflected sound returns late enough to be heard separately: an echo.',
        vi: 'Âm thanh là dao động của không khí lan truyền thành sóng. Khi sóng gặp một bề mặt cứng và rộng như vách đá hay bức tường, nó dội lại như quả bóng. Nếu vật cản đủ xa (ít nhất khoảng 17 mét), âm phản xạ trở lại đủ trễ để ta nghe thành tiếng riêng: đó là tiếng vang.',
        es: 'El sonido es una vibración del aire que se propaga en ondas. Cuando esas ondas chocan con una superficie grande y dura, como un acantilado o una pared, rebotan como una pelota. Si el obstáculo está lo bastante lejos (al menos unos 17 metros), el sonido reflejado vuelve con suficiente retraso para oírlo por separado: el eco.',
      },
      fait: {
        fr: 'Les chauves-souris et les dauphins « voient » grâce à l’écho de leurs propres cris : c’est l’écholocation.',
        en: 'Bats and dolphins “see” using the echo of their own calls: echolocation.',
        vi: 'Dơi và cá heo “nhìn” bằng tiếng vang của chính tiếng kêu của chúng: đó là định vị bằng tiếng vang.',
        es: 'Los murciélagos y los delfines «ven» gracias al eco de sus propios chillidos: la ecolocalización.',
      },
      source: { titre: 'Wikipedia — Echo', url: 'https://en.wikipedia.org/wiki/Echo_(phenomenon)' },
    },
    {
      id: 'paille-cassee',
      q: { fr: 'Pourquoi une paille paraît-elle cassée dans un verre d’eau ?', en: 'Why does a straw look broken in a glass of water?', vi: 'Vì sao ống hút trông như bị gãy trong cốc nước?', es: '¿Por qué una pajita parece rota en un vaso de agua?' },
      r: {
        fr: 'La lumière ne va pas à la même vitesse dans l’air et dans l’eau : elle est plus lente dans l’eau. En passant de l’un à l’autre en biais, elle change de direction : c’est la réfraction. Notre cerveau suppose que la lumière arrive en ligne droite et place la partie immergée de la paille au mauvais endroit.',
        en: 'Light travels at different speeds in air and water: it is slower in water. Crossing from one to the other at an angle, it changes direction: refraction. Our brain assumes light travels in a straight line and places the submerged part of the straw in the wrong spot.',
        vi: 'Ánh sáng đi trong không khí và trong nước với tốc độ khác nhau: trong nước chậm hơn. Khi đi xiên từ môi trường này sang môi trường kia, nó đổi hướng: đó là hiện tượng khúc xạ. Não ta tưởng ánh sáng đi thẳng nên đặt phần ống hút ngập nước sai vị trí.',
        es: 'La luz no viaja a la misma velocidad en el aire que en el agua: en el agua va más lenta. Al pasar de uno a otro en diagonal, cambia de dirección: es la refracción. Nuestro cerebro supone que la luz llega en línea recta y coloca la parte sumergida de la pajita en el lugar equivocado.',
      },
      fait: {
        fr: 'C’est aussi pour cela qu’une piscine paraît moins profonde qu’elle ne l’est vraiment.',
        en: 'That is also why a swimming pool looks shallower than it really is.',
        vi: 'Đó cũng là lý do hồ bơi trông nông hơn thực tế.',
        es: 'Por eso también una piscina parece menos profunda de lo que es en realidad.',
      },
      source: { titre: 'Wikipedia — Refraction', url: 'https://en.wikipedia.org/wiki/Refraction' },
    },
    {
      id: 'velo-equilibre',
      q: { fr: 'Pourquoi un vélo ne tombe-t-il pas quand il roule ?', en: 'Why doesn’t a moving bike fall over?', vi: 'Vì sao xe đạp đang chạy không bị đổ?', es: '¿Por qué no se cae una bicicleta en movimiento?' },
      r: {
        fr: 'Quand le vélo penche, le cycliste tourne le guidon du même côté, souvent sans s’en rendre compte : les roues repassent sous le centre de gravité et le vélo se redresse. La forme de la fourche et la répartition du poids aident aussi le vélo à se diriger tout seul dans le sens de la chute, surtout s’il va assez vite.',
        en: 'When the bike leans, the rider steers into the lean, often without noticing: the wheels move back under the centre of gravity and the bike straightens up. The fork’s geometry and weight distribution also help the bike steer itself into a fall, especially at speed.',
        vi: 'Khi xe nghiêng, người lái bẻ tay lái về phía bị nghiêng, thường mà không để ý: bánh xe quay về nằm dưới trọng tâm và xe đứng thẳng lại. Hình dạng càng xe và cách phân bố trọng lượng cũng giúp xe tự lái theo hướng sắp đổ, nhất là khi chạy đủ nhanh.',
        es: 'Cuando la bici se inclina, el ciclista gira el manillar hacia ese lado, a menudo sin darse cuenta: las ruedas vuelven a pasar bajo el centro de gravedad y la bici se endereza. La forma de la horquilla y el reparto del peso también ayudan a que la bici se dirija sola hacia la caída, sobre todo si va rápido.',
      },
      fait: {
        fr: 'Des chercheurs ont construit un vélo sans effet gyroscopique qui tient quand même debout tout seul en roulant.',
        en: 'Researchers built a bike with no gyroscopic effect that still balances itself while rolling.',
        vi: 'Các nhà nghiên cứu đã chế tạo một chiếc xe đạp không có hiệu ứng con quay nhưng vẫn tự giữ thăng bằng khi chạy.',
        es: 'Unos investigadores construyeron una bici sin efecto giroscópico que aun así se mantiene sola en equilibrio al rodar.',
      },
      source: { titre: 'Wikipedia — Bicycle and motorcycle dynamics', url: 'https://en.wikipedia.org/wiki/Bicycle_and_motorcycle_dynamics' },
    },
  ],
});
