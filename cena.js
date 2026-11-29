import Phaser from "phaser";

// Cena do duelo na lua, com Phaser. Carregada só depois dos 5 s (ver main.js).
// Fundo = a imagem da cena (já no HTML). Aqui ficam os personagens recortados.
// Sequência: o menino anda pelo caminho e senta, o dragão voa até a lua, São Jorge aparece,
// luta, o dragão é vencido e a cena congela no fim.
// Posições em fração do quadro (.frame). Valores medidos sobre public/scene.webp
// (1672 x 941) e public/scene-vertical.webp (1024 x 1536).

const LAYOUT = {
  horizontal: {
    moon: { cx: 0.7786, cy: 0.255, r: 0.1076 }, // r é fração da largura
    path: 0.893, // y do caminho, fração da altura
    sjH: 0.26, // altura de São Jorge, fração da altura do quadro
    dragH: 0.24,
    stickerH: 0.16,
  },
  vertical: {
    moon: { cx: 0.684, cy: 0.208, r: 0.215 },
    path: 0.866,
    sjH: 0.2,
    dragH: 0.18,
    stickerH: 0.12,
  },
};

const END_MS = 6500; // a cena congela aqui

const ASSETS = {
  menino_andando_1: "/sprites/menino_andando_1.png",
  menino_andando_2: "/sprites/menino_andando_2.png",
  menino_andando_3: "/sprites/menino_andando_3.png",
  menino_andando_4: "/sprites/menino_andando_4.png",
  menino_andando_5: "/sprites/menino_andando_5.png",
  menino_andando_6: "/sprites/menino_andando_6.png",
  menino_andando_7: "/sprites/menino_andando_7.png",
  menino_andando_8: "/sprites/menino_andando_8.png",
  menino_sentando_1: "/sprites/menino_sentando_1.png",
  menino_sentando_2: "/sprites/menino_sentando_2.png",
  menino_sentando_3: "/sprites/menino_sentando_3.png",
  menino_sentando_4: "/sprites/menino_sentando_4.png",
  menino_sentando_5: "/sprites/menino_sentando_5.png",
  menino_sentando_6: "/sprites/menino_sentando_6.png",
  menino_sentando_7: "/sprites/menino_sentando_7.png",
  menino_sentando_8: "/sprites/menino_sentando_8.png",
  menino_olhando_1: "/sprites/menino_olhando_1.png",
  menino_olhando_2: "/sprites/menino_olhando_2.png",
  menino_olhando_3: "/sprites/menino_olhando_3.png",
  menino_olhando_4: "/sprites/menino_olhando_4.png",
  menino_olhando_5: "/sprites/menino_olhando_5.png",
  menino_olhando_6: "/sprites/menino_olhando_6.png",
  sj_em_pe: "/sprites/sj_em_pe.png",
  sj_investida: "/sprites/sj_investida.png",
  sj_escudo: "/sprites/sj_escudo.png",
  sj_sentado: "/sprites/sj_sentado.png",
  dragao_voando: "/sprites/dragao_voando.png",
  dragao_mordida: "/sprites/dragao_mordida.png",
  dragao_fogo: "/sprites/dragao_fogo.png",
  dragao_enrolado: "/sprites/dragao_enrolado.png",
};

class CenaScene extends Phaser.Scene {
  constructor() {
    super("cena");
  }

  preload() {
    for (const [key, url] of Object.entries(ASSETS)) {
      this.load.image(key, url);
    }
  }

  create() {
    this.W = this.scale.width;
    this.H = this.scale.height;
    this.L = this.game.registry.get("portrait") ? LAYOUT.vertical : LAYOUT.horizontal;
    const { moon: m } = this.L;
    this.moon = { x: m.cx * this.W, y: m.cy * this.H, r: m.r * this.W };

    if (!this.anims.exists("andar")) {
      this.anims.create({
        key: "andar",
        frames: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ key: `menino_andando_${i}` })),
        frameRate: 10,
        repeat: -1,
      });
      this.anims.create({
        key: "sentar",
        frames: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ key: `menino_sentando_${i}` })),
        frameRate: 7,
        repeat: 0,
      });
      this.anims.create({
        key: "olhar",
        frames: [1, 2, 3, 4, 5, 6].map((i) => ({ key: `menino_olhando_${i}` })),
        frameRate: 6,
        repeat: 0,
      });
    }

    // Se a cena já congelou (rotação depois do fim), mostra a pose final, sem repetir o duelo.
    if (this.game.registry.get("congelada")) {
      this.finalState();
      return;
    }

    // O menino entra pela esquerda, anda até o meio, senta e olha para o alto.
    this.time.delayedCall(300, () => this.boy());
    this.timeline();
  }

  // Altura em pixels de uma textura, dado uma fração da altura do quadro.
  scaleFor(obj, hFrac) {
    return (hFrac * this.H) / obj.height;
  }

  // Menino: entra com escala, anda pelo caminho até o meio, senta e olha para o alto.
  // Fica nessa pose até o fim da cena.
  boy() {
    const y = this.L.path * this.H;
    const b = this.add.sprite(-0.05 * this.W, y, "menino_andando_1").setOrigin(0.5, 1);
    const target = this.scaleFor(b, this.L.stickerH);
    b.setScale(0);
    b.play("andar");
    this.tweens.add({ targets: b, scale: target, duration: 350, ease: "Back.easeOut" });
    this.tweens.add({
      targets: b,
      x: 0.5 * this.W,
      delay: 350,
      duration: 2600,
      ease: "Linear",
      onComplete: () => {
        b.play("sentar");
        b.once("animationcomplete", () => b.play("olhar"));
      },
    });
  }

  // Troca a textura de um personagem mantendo a altura de tela dele.
  swap(obj, key, hFrac) {
    obj.setTexture(key);
    obj.setScale(this.scaleFor(obj, hFrac));
  }

  // Aparece com escala, para personagens que entram na cena.
  popIn(obj, hFrac) {
    const target = this.scaleFor(obj, hFrac);
    obj.setScale(0);
    this.tweens.add({ targets: obj, scale: target, duration: 450, ease: "Back.easeOut" });
  }

  burst(x, y) {
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const dot = this.add.circle(x, y, 3, 0xffc857);
      this.tweens.add({
        targets: dot,
        x: x + Math.cos(a) * this.moon.r * 0.9,
        y: y + Math.sin(a) * this.moon.r * 0.9,
        alpha: 0,
        duration: 900,
        ease: "Quad.easeOut",
      });
    }
  }

  timeline() {
    const { moon, L } = this;

    // 0,6 s: o dragão voa do céu até a lua.
    this.time.delayedCall(600, () => {
      this.dragon = this.add.image(-0.15 * this.W, 0.42 * this.H, "dragao_voando");
      this.dragon.setScale(this.scaleFor(this.dragon, L.dragH));
      this.tweens.add({
        targets: this.dragon,
        x: moon.x + moon.r * 0.55,
        y: moon.y - moon.r * 0.2,
        duration: 1600,
        ease: "Sine.easeInOut",
      });
    });

    // 2,4 s: São Jorge aparece no lado de baixo da lua.
    this.time.delayedCall(2400, () => {
      this.sj = this.add
        .image(moon.x - moon.r * 0.45, moon.y + moon.r * 0.75, "sj_em_pe")
        .setOrigin(0.5, 1);
      this.popIn(this.sj, L.sjH);
    });

    // 3,2 s: São Jorge avança com a lança.
    this.time.delayedCall(3200, () => {
      this.swap(this.sj, "sj_investida", L.sjH);
      this.tweens.add({ targets: this.sj, x: this.sj.x + moon.r * 0.35, duration: 500, ease: "Quad.easeOut" });
    });

    // 3,8 s: o dragão é atingido.
    this.time.delayedCall(3800, () => {
      this.swap(this.dragon, "dragao_mordida", L.dragH);
      this.dragon.setTint(0xff6b6b);
      this.tweens.add({ targets: this.dragon, x: this.dragon.x + 10, yoyo: true, repeat: 3, duration: 60 });
    });

    // 4,3 s: o dragão solta fogo e São Jorge se protege com o escudo.
    this.time.delayedCall(4300, () => {
      this.dragon.clearTint();
      this.swap(this.dragon, "dragao_fogo", L.dragH);
      this.dragon.setFlipX(true); // o fogo sai para a esquerda, em direção a São Jorge
      this.swap(this.sj, "sj_escudo", L.sjH);
    });

    // 5,0 s: o dragão é vencido, enrola-se sobre São Jorge, e a cena fica na pose final.
    this.time.delayedCall(5000, () => {
      this.placeFinal(this.sj, this.dragon);
      this.burst(moon.x, moon.y);
    });

    // Fim da sequência: congela tudo.
    this.time.delayedCall(END_MS, () => this.freeze());
  }

  // Pose final, como na composição principal: São Jorge sentado na lua e o dragão
  // enrolado sobre ele. Sem animação.
  placeFinal(sj, dragon) {
    const { moon: m, L, H } = this;
    sj.setTexture("sj_sentado").setOrigin(0.5, 1);
    sj.setPosition(m.x - m.r * 0.3, m.y + m.r * 0.7);
    sj.setScale((L.sjH * H) / sj.height);
    dragon.setTexture("dragao_enrolado").setOrigin(0.5, 1);
    dragon.setPosition(m.x + m.r * 0.35, m.y + m.r * 0.75);
    dragon.setScale((L.dragH * H) / dragon.height);
    dragon.clearTint();
    dragon.setFlipX(false);
  }

  // Pose final em uma cena nova (inclui quando a cena é redesenhada depois de congelar).
  finalState() {
    this.sj = this.add.image(0, 0, "sj_sentado");
    this.dragon = this.add.image(0, 0, "dragao_enrolado");
    this.placeFinal(this.sj, this.dragon);
    // O menino fica sentado e olhando para cima, na mesma escala da caminhada.
    const ref = this.textures.get("menino_andando_1").getSourceImage().height;
    const boy = this.add.image(0.5 * this.W, this.L.path * this.H, "menino_olhando_6").setOrigin(0.5, 1);
    boy.setScale((this.L.stickerH * this.H) / ref);
    this.game.registry.set("congelada", true);
    document.dispatchEvent(new CustomEvent("cena:congelar"));
  }

  freeze() {
    this.tweens.killAll();
    this.time.removeAllEvents();
    this.children.each((child) => {
      if (child.anims) child.anims.stop();
    });
    this.game.registry.set("congelada", true);
    // main.js para também as estrelas e a deriva da cena.
    document.dispatchEvent(new CustomEvent("cena:congelar"));
  }
}

// Inicia o Phaser num contêiner de tamanho fixo (o quadro). Retorna o jogo.
export function startCena(container) {
  const orientation = () => window.matchMedia("(orientation: portrait)").matches;
  const game = new Phaser.Game({
    type: Phaser.CANVAS,
    width: container.clientWidth,
    height: container.clientHeight,
    transparent: true,
    parent: container,
    scene: [CenaScene],
    audio: { noAudio: true },
    banner: false,
  });
  game.registry.set("portrait", orientation());

  // Ao girar o aparelho ou mudar o tamanho do quadro, redesenha a cena.
  let lastW = container.clientWidth;
  let lastH = container.clientHeight;
  new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (w === lastW && h === lastH) return;
    lastW = w;
    lastH = h;
    game.registry.set("portrait", orientation());
    game.scale.resize(w, h);
    // Pode ser null se o redimensionamento chegar antes de o Phaser iniciar a cena.
    game.scene.getScene("cena")?.scene.restart();
  }).observe(container);

  return game;
}
