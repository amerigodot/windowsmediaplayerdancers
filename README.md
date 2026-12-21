# Windows Media Player Dancers for MacOs

A desktop companion application for macOS featuring looping, transparent dancing characters from Windows Media Player that live on your screen.

## Features

- **Transparent Frameless Window**: Dancers appear to float directly on your desktop.
- **Looping Animations**: Seamlessly looping dance moves for various characters.
- **Interactive Controls**: Hover over the bottom of the dancer to reveal character selection controls.
- **Draggable**: Click and drag the dancer to position them anywhere on your screen.
- **Custom Transparency**: Advanced alpha masking to ensure perfect cutouts for characters with black clothing.

## Characters

- **Shermin** (Cheerleader)
- **Wade** (Breakdancer)
- **Amanda** (Urbandancer)
- **Cobey** (Modern Salsa)
- **Daniel** (Latin Jumper)
- **Jarvis** (Hiphop)
- **Jerome** (Acrobatic)
- **Seth** (Exercise)

## Dancers Preview

| Shermin | Wade | Amanda | Cobey |
| :---: | :---: | :---: | :---: |
| <img src="public/dancers/preview_shermin.png" width="150" /> | <img src="public/dancers/preview_wade.png" width="150" /> | <img src="public/dancers/preview_amanda.png" width="150" /> | <img src="public/dancers/preview_cobey.png" width="150" /> |
| **Daniel** | **Jarvis** | **Jerome** | **Seth** |
| <img src="public/dancers/preview_daniel.png" width="150" /> | <img src="public/dancers/preview_jarvis.png" width="150" /> | <img src="public/dancers/preview_jerome.png" width="150" /> | <img src="public/dancers/preview_seth.png" width="150" /> |

## Technology Stack

- **Electron**: For the transparent desktop window environment.
- **React**: For the UI and character rendering.
- **Vite**: For fast build tooling.
- **FFmpeg**: Used for processing legacy video assets into modern transparent WebM format.

## Development

### Prerequisites

- Node.js (v16+)
- npm

### Installation

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running Locally

```bash
npm run electron:dev
```

### video Processing

If you have raw AVI/DA2/DN2 files in an `All dancers` directory, you can re-process them using the included script (requires ffmpeg):

```bash
bash process_dancers.sh
```

## License

- **Application Code & FFmpeg Conversion Scripts:** Licensed under the [MIT License](./LICENSE).
- **Legacy Third-Party Media Assets Carve-Out:** Raw `.Da2`/`.dn2` files and converted `.webm`/`.png` character previews under `All dancers/` and `public/dancers/` are **excluded** from the MIT License and remain the copyrighted/trademarked property of their respective owners (Microsoft Corporation, Warner Bros. Entertainment Inc., and licensors). See [NOTICE](./NOTICE) for details.
