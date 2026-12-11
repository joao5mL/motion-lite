# Motion Lite

Editor de animação por keyframes para celular (PWA). Crie projetos em
paisagem, vertical ou quadrado, anime camadas com keyframes e exporte o vídeo.

**Usar agora:** https://joao5ml.github.io/motion-lite/
No Chrome do Android, menu → "Instalar app" para virar aplicativo.

## Estrutura do projeto

Cada parte do editor tem seu arquivo, para achar e corrigir problemas
sem mexer no resto:

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura da tela (palco, timeline, painéis) |
| `css/style.css` | Visual: cores, layout, timeline, painéis |
| `js/01-estado.js` | Estado global do editor |
| `js/02-icones.js` | Ícones SVG e utilidades |
| `js/03-camadas.js` | Camadas e keyframes (easing, valores no tempo) |
| `js/04-palco.js` | Desenho no canvas e arrastar objetos |
| `js/05-historico.js` | Desfazer e refazer |
| `js/06-timeline.js` | Timeline: régua, trilhas, zoom, transporte |
| `js/07-reproducao.js` | Play, busca no tempo, botão de keyframe |
| `js/08-paineis.js` | Painéis: adicionar, cor, opacidade, ajustes |
| `js/09-exportar.js` | Exportação do vídeo (MediaRecorder) |
| `js/10-projetos.js` | Projetos salvos e tela inicial |
| `js/11-operacoes.js` | Cortar, dividir, duplicar e presets |
| `js/12-inicio.js` | Inicialização e service worker |
| `manifest.json` / `sw.js` / `icon.svg` | PWA: instalação e uso offline |
| `android/` | Casca Android (WebView) que gera o APK |

Os arquivos `js/` são carregados na ordem numérica pelo `index.html`.
Ao adicionar um arquivo novo, inclua-o também na lista do `sw.js`.

## APK

O APK é compilado pelo GitHub Actions (`.github/workflows/build.yml`):
a página e as pastas `css/` e `js/` são copiadas para dentro da casca
Android em `android/` e o Gradle gera o `motion-lite.apk`.
