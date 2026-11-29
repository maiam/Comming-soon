import Phaser from "phaser";

// Cena do duelo na lua, com Phaser. Carregada só depois dos 5 s (ver main.js).
// Fundo = a imagem da cena (já no HTML). Aqui ficam os personagens recortados.
// Sequência (tempos a partir do início do Phaser):
//   o menino anda pelo caminho, para no meio, senta e olha para a lua;
//   o dragão voa até a lua, São Jorge aparece e luta;
//   o dragão é vencido e os dois somem, e fica só a lua;
//   o menino se levanta e anda para a direita, saindo da tela. A cena congela.
// Posições em fração do quadro (.frame). Valores medidos sobre public/scene.webp
// (1672 x 941) e public/scene-vertical.webp (1024 x 1536).

// Medidas sobre public/scene.webp (1672 x 941) e public/scene-vertical.webp (1024 x 1536).
const LAYOUT = {
  horizontal: {
    moon: { cx: 0.7947, cy: 0.2519, r: 0.1196 }, // r é fração da largura
    path: 0.89, // y do chão (topo da grama), fração da altura
    sjH: 0.26, // altura de São Jorge, fração da altura do quadro
    dragH: 0.24,
    boyH: 0.16,
  },
  vertical: {
    moon: { cx: 0.7178, cy: 0.1823, r: 0.2051 },
    path: 0.845,
    sjH: 0.2,
    dragH: 0.18,
    boyH: 0.12,
  },
};

const END_MS = 15000; // a cena congela aqui, só com a lua

const ASSETS = {
  menino2_andando_1: "/sprites/menino2_andando_1.png",
  menino2_andando_2: "/sprites/menino2_andando_2.png",
  menino2_andando_3: "/sprites/menino2_andando_3.png",
  menino2_andando_4: "/sprites/menino2_andando_4.png",
  menino2_andando_5: "/sprites/menino2_andando_5.png",
  menino2_andando_6: "/sprites/menino2_andando_6.png",
  menino2_andando_7: "/sprites/menino2_andando_7.png",
  menino2_sentando_1: "/sprites/menino2_sentando_1.png",
  menino2_sentando_2: "/sprites/menino2_sentando_2.png",
  menino2_sentando_3: "/sprites/menino2_sentando_3.png",
  menino2_sentando_4: "/sprites/menino2_sentando_4.png",
  menino2_sentando_5: "/sprites/menino2_sentando_5.png",
  menino2_sentando_6: "/sprites/menino2_sentando_6.png",
  menino2_levantando_1: "/sprites/menino2_levantando_1.png",
  menino2_levantando_2: "/sprites/menino2_levantando_2.png",
  sj_em_pe: "/sprites/sj_em_pe.png",
  sj_investida: "/sprites/sj_investida.png",
  sj_escudo: "/sprites/sj_escudo.png",
  dragao_voar_1: "/sprites/dragao_voar_1.png",
  dragao_voar_2: "/sprites/dragao_voar_2.png",
  dragao_voar_3: "/sprites/dragao_voar_3.png",
  dragao_voar_4: "/sprites/dragao_voar_4.png",
  dragao_voar_5: "/sprites/dragao_voar_5.png",
  dragao_voar_6: "/sprites/dragao_voar_6.png",
  dragao_voar_7: "/sprites/dragao_voar_7.png",
  dragao_voar_8: "/sprites/dragao_voar_8.png",
  dragao_mordida: "/sprites/dragao_mordida.png",
  dragao_fogo: "/sprites/dragao_fogo.png",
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

    if (!this.anims.exists("andar2")) {
      this.anims.create({
        key: "andar2",
        frames: [1, 2, 3, 4, 5, 6, 7].map((i) => ({ key: `menino2_andando_${i}` })),
        frameRate: 7,
        repeat: -1,
      });
      this.anims.create({
        key: "sentar2",
        frames: [1, 2, 3, 4, 5, 6].map((i) => ({ key: `menino2_sentando_${i}` })),
        frameRate: 5,
        repeat: 0,
      });
      this.anims.create({
        key: "voar",
        frames: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ key: `dragao_voar_${i}` })),
        frameRate: 12,
        repeat: -1,
      });
      this.anims.create({
        key: "levantar2",
        frames: [1, 2].map((i) => ({ key: `menino2_levantando_${i}` })),
        frameRate: 4,
        repeat: 0,
      });
    }

    // Se a cena já congelou (rotação depois do fim), fica só a lua, sem repetir a cena.
    if (this.game.registry.get("congelada")) {
      this.game.registry.set("congelada", true);
      document.dispatchEvent(new CustomEvent("cena:congelar"));
      return;
    }

    this.time.delayedCall(400, () => this.boyWalks());
    this.timeline();
  }

  // Altura em pixels de uma textura, dado uma fração da altura do quadro.
  scaleFor(obj, hFrac) {
    return (hFrac * this.H) / obj.height;
  }

  // Menino: entra pela esquerda, anda até o meio e senta olhando para a lua.
  boyWalks() {
    const y = this.L.path * this.H;
    const b = this.add.sprite(-0.05 * this.W, y, "menino2_andando_1").setOrigin(0.5, 1);
    this.boy = b;
    const target = this.scaleFor(b, this.L.boyH);
    b.setScale(0);
    b.play("andar2");
    this.tweens.add({ targets: b, scale: target, duration: 500, ease: "Back.easeOut" });
    this.tweens.add({
      targets: b,
      x: 0.5 * this.W,
      delay: 400,
      duration: 4200,
      ease: "Linear",
      onComplete: () => b.play("sentar2"), // fica na última pose (sentado)
    });
  }

  // Menino: levanta e anda para a direita até sair da tela.
  boyLeaves() {
    const b = this.boy;
    if (!b) return;
    b.play("levantar2");
    b.once("animationcomplete", () => {
      b.play("andar2");
      this.tweens.add({
        targets: b,
        x: 1.1 * this.W,
        duration: 4200,
        ease: "Linear",
        onComplete: () => {
          b.destroy();
          // Menino saiu: a tela de compra aparece (main.js).
          document.dispatchEvent(new CustomEvent("cena:menino-saiu"));
        },
      });
    });
  }

  // Troca a textura de um personagem mantendo a altura de tela dele.
  swap(obj, key, hFrac) {
    obj.anims?.stop(); // para a animação de voo antes de trocar a pose
    obj.setTexture(key);
    obj.setScale(this.scaleFor(obj, hFrac));
  }

  // Aparece com escala, para personagens que entram na cena.
  popIn(obj, hFrac) {
    const target = this.scaleFor(obj, hFrac);
    obj.setScale(0);
    this.tweens.add({ targets: obj, scale: target, duration: 700, ease: "Back.easeOut" });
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
        duration: 1100,
        ease: "Quad.easeOut",
      });
    }
  }

  timeline() {
    const { moon, L } = this;

    // 1,2 s: o dragão voa do céu até a lua.
    this.time.delayedCall(1200, () => {
      this.dragon = this.add.sprite(-0.15 * this.W, 0.42 * this.H, "dragao_voar_1");
      this.dragon.setScale(this.scaleFor(this.dragon, L.dragH));
      this.dragon.play("voar");
      this.tweens.add({
        targets: this.dragon,
        x: moon.x + moon.r * 0.55,
        y: moon.y - moon.r * 0.2,
        duration: 2600,
        ease: "Sine.easeInOut",
      });
    });

    // 3,8 s: São Jorge aparece no lado de baixo da lua.
    this.time.delayedCall(3800, () => {
      this.sj = this.add
        .image(moon.x - moon.r * 0.45, moon.y + moon.r * 0.75, "sj_em_pe")
        .setOrigin(0.5, 1);
      this.popIn(this.sj, L.sjH);
    });

    // 4,6 s: São Jorge avança com a lança.
    this.time.delayedCall(4600, () => {
      this.swap(this.sj, "sj_investida", L.sjH);
      this.tweens.add({ targets: this.sj, x: this.sj.x + moon.r * 0.35, duration: 800, ease: "Quad.easeOut" });
    });

    // 5,6 s: o dragão é atingido.
    this.time.delayedCall(5600, () => {
      this.swap(this.dragon, "dragao_mordida", L.dragH);
      this.dragon.setTint(0xff6b6b);
      this.tweens.add({ targets: this.dragon, x: this.dragon.x + 10, yoyo: true, repeat: 3, duration: 90 });
    });

    // 6,4 s: o dragão solta fogo e São Jorge se protege com o escudo.
    this.time.delayedCall(6400, () => {
      this.dragon.clearTint();
      this.swap(this.dragon, "dragao_fogo", L.dragH);
      this.dragon.setFlipX(true); // o fogo sai para a esquerda, em direção a São Jorge
      this.swap(this.sj, "sj_escudo", L.sjH);
    });

    // 7,6 s: o dragão é vencido. Faísca dourada, e os dois somem.
    this.time.delayedCall(7600, () => {
      this.burst(moon.x, moon.y);
      this.tweens.add({
        targets: [this.dragon, this.sj],
        alpha: 0,
        duration: 900,
        ease: "Quad.easeIn",
        onComplete: () => {
          this.dragon?.destroy();
          this.sj?.destroy();
        },
      });
    });

    // 9 s: o menino se levanta e anda para a direita.
    this.time.delayedCall(9000, () => this.boyLeaves());

    // Fim: congela, só com a lua.
    this.time.delayedCall(END_MS, () => this.freeze());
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
