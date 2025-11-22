// scriptdev.js - versão robusta para toggle + imagens
document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.getElementById('toggle-mode');
  const body = document.body;
  const perfil = document.querySelector('.perfil');
  const knob = document.querySelector('.toggle-knob');
  const sunIcon = document.querySelector('.icon.sun');
  const moonIcon = document.querySelector('.icon.moon');

  if (!toggleButton || !perfil || !knob) {
    console.error('Elemento(s) importante(s) não encontrado(s). Verifique HTML: toggle-mode, .perfil, .toggle-knob');
    return;
  }

  // caminhos esperados - ajuste se suas imagens tiverem outro nome/pasta
  const PATHS = {
    lightBg: 'assets/bg-desktop-light.jpg',
    darkBg:  'assets/bg-desktop.jpg',
    lightImg: 'assets/perfil-claro.png.png',
    darkImg:  'assets/perfil-escuro.png.png'
  };

  // pré-carregar e testar imagens (retorna promise)
  function testImage(url) {
    return new Promise(resolve => {
      const i = new Image();
      i.onload = () => resolve({ url, ok: true });
      i.onerror = () => resolve({ url, ok: false });
      // cache-buster leve para evitar problemas de cache corrompido
      i.src = url + '?v=' + Date.now();
    });
  }

  async function verifyAssets() {
    const checks = await Promise.all([
      testImage(PATHS.lightImg),
      testImage(PATHS.darkImg),
      testImage(PATHS.lightBg),
      testImage(PATHS.darkBg)
    ]);
    checks.forEach(c => {
      if (!c.ok) console.warn('Falha ao carregar:', c.url);
    });
    return checks.every(c => c.ok);
  }

  // estado
  let isDarkMode = false;

  // função que troca a imagem com cache-buster
  function setProfileImage(path) {
    perfil.src = path + '?v=' + Date.now();
  }

  function applyLightMode() {
    body.classList.remove('dark-mode');
    body.style.backgroundImage = `url('${PATHS.lightBg}')`;
    body.style.backgroundRepeat = 'no-repeat';
    body.style.backgroundPosition = 'center';
    body.style.backgroundSize = 'cover';
    body.style.backgroundColor = '#ffffff';
    body.style.color = '#1a1a1a';

    setProfileImage(PATHS.lightImg);

    knob.style.left = '3px';
    knob.style.backgroundColor = 'transparent';
    knob.style.borderColor = 'rgba(0,0,0,0.4)';

    sunIcon.style.opacity = 1;
    moonIcon.style.opacity = 0;

    toggleButton.style.backgroundColor = 'transparent';
    toggleButton.style.borderColor = 'rgba(0,0,0,0.3)';
  }

  function applyDarkMode() {
    body.classList.add('dark-mode');
    body.style.backgroundImage = `url('${PATHS.darkBg}')`;
    body.style.backgroundRepeat = 'no-repeat';
    body.style.backgroundPosition = 'center';
    body.style.backgroundSize = 'cover';
    body.style.backgroundColor = '#0a0a0a';
    body.style.color = '#f5f5f5';

    setProfileImage(PATHS.darkImg);

    knob.style.left = '39px';
    knob.style.backgroundColor = 'transparent';
    knob.style.borderColor = 'rgba(255,255,255,0.4)';

    sunIcon.style.opacity = 0;
    moonIcon.style.opacity = 1;

    toggleButton.style.backgroundColor = 'transparent';
    toggleButton.style.borderColor = 'rgba(255,255,255,0.4)';
  }

  // toggle com verificação prévia
  toggleButton.addEventListener('click', async () => {
    // opcional: verifica assets antes de aplicar (evita trocar p/ imagem que não existe)
    const ok = await verifyAssets();
    if (!ok) {
      console.warn('Algum ativo (imagem/fundo) não foi encontrado. Confira caminhos na pasta assets/.');
      // mesmo assim alterna, mas avisa no console
    }

    if (!isDarkMode) {
      applyDarkMode();
    } else {
      applyLightMode();
    }
    isDarkMode = !isDarkMode;
  });

  // inicializa no modo claro
  applyLightMode();
});
