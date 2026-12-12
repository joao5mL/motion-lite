# Motion Lite

Editor de animação por keyframes para celular (PWA). Componha imagens,
vídeos, formas e textos num canvas, anime com keyframes e exporte o vídeo.

**Usar agora:** https://joao5ml.github.io/motion-lite/
No Chrome do Android, menu → "Instalar app" para virar aplicativo.

## Estrutura do projeto

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura da interface e controles |
| `css/styles.css` | Visual do editor |
| `js/app.js` | Estado, canvas, timeline, keyframes, reprodução e exportação |
| `js/modules/media.js` | Importação e sincronização de imagens e vídeos |
| `js/modules/storage.js` | Salvamento dos projetos no navegador |
| `manifest.json` / `sw.js` / `icon.svg` | PWA: instalação e uso offline |
| `android/` | Casca Android que gera o APK |

## APK

O APK é compilado pelo GitHub Actions (`.github/workflows/build.yml`):
a página e as pastas `css/` e `js/` são copiadas para dentro da casca
Android em `android/` e o Gradle gera o `motion-lite.apk`. Dentro do APK,
os arquivos são servidos por um endereço interno seguro
(`appassets.androidplatform.net`) para os módulos JavaScript funcionarem.
