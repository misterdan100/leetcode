# LeetCode Practice Workspace

This workspace was created with [leetkick](https://github.com/charliesbot/leetkick) - a CLI tool for organizing LeetCode practice.

## Usage

### Fetch a new problem
```bash
leetkick fetch two-sum --language typescript
```

### Run tests (New automated test runner)
```bash
# Ejecutar tests desde la raíz del proyecto
npm test problem_0001    # Por nombre completo de carpeta
npm test 0001           # Por número del problema
npm test 1              # Por número simple
```

El comando automáticamente:
- Busca la carpeta del problema en `typescript/`
- Identifica los archivos de test (*.test.ts)
- Ejecuta los tests usando Vitest
- Muestra resultados detallados

### Legacy leetkick commands
```bash
leetkick test 1 --language typescript
leetkick test two-sum --language typescript
```

### Add a new language
```bash
leetkick add python
```

## Setup

Para usar el nuevo sistema de tests, instala las dependencias:

```bash
npm install
```

## Commands

### New Test Runner
- `npm test <problem>` - Ejecutar tests de un problema específico

### Leetkick Commands
- `leetkick init` - Initialize empty workspace
- `leetkick add <language>` - Add language workspace
- `leetkick fetch <problem> --language <lang>` - Fetch problem
- `leetkick test <problem> --language <lang>` - Run tests

Happy coding! 🚀
