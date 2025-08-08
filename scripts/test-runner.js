#!/usr/bin/env node

import { exec } from 'child_process';
import { promisify } from 'util';
import { existsSync } from 'fs';
import { readdir } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const execAsync = promisify(exec);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

async function findProblemFolder(problemName) {
  const typescriptDir = path.join(rootDir, 'typescript');
  
  if (!existsSync(typescriptDir)) {
    throw new Error('La carpeta typescript no existe');
  }

  try {
    const folders = await readdir(typescriptDir, { withFileTypes: true });
    const problemFolders = folders
      .filter(dirent => dirent.isDirectory())
      .map(dirent => dirent.name)
      .filter(name => name.startsWith('problem_'));

    // Buscar coincidencia exacta primero
    let targetFolder = problemFolders.find(folder => folder === problemName);
    
    // Si no encuentra coincidencia exacta, buscar por número
    if (!targetFolder) {
      const problemNumber = problemName.replace('problem_', '').padStart(4, '0');
      targetFolder = problemFolders.find(folder => 
        folder === `problem_${problemNumber}`
      );
    }

    // Si aún no encuentra, buscar conteniendo el texto
    if (!targetFolder) {
      targetFolder = problemFolders.find(folder => 
        folder.toLowerCase().includes(problemName.toLowerCase())
      );
    }

    if (!targetFolder) {
      console.log('Carpetas disponibles:');
      problemFolders.forEach(folder => console.log(`  - ${folder}`));
      throw new Error(`No se encontró la carpeta del problema: ${problemName}`);
    }

    return path.join(typescriptDir, targetFolder);
  } catch (error) {
    throw new Error(`Error al buscar carpetas: ${error.message}`);
  }
}

async function runTest(problemPath) {
  try {
    // Verificar que existe al menos un archivo .test.ts
    const files = await readdir(problemPath);
    const testFiles = files.filter(file => file.endsWith('.test.ts'));
    
    if (testFiles.length === 0) {
      throw new Error(`No se encontraron archivos de test en ${problemPath}`);
    }

    console.log(`🧪 Ejecutando tests en: ${path.basename(problemPath)}`);
    console.log(`📁 Ruta: ${problemPath}`);
    console.log(`📝 Archivos de test encontrados: ${testFiles.join(', ')}`);
    console.log('');

    // Cambiar al directorio typescript y ejecutar vitest con los archivos específicos
    const typescriptDir = path.join(rootDir, 'typescript');
    
    // Crear la lista de archivos de test con rutas relativas
    const testFilePaths = testFiles.map(file => {
      const fullPath = path.join(problemPath, file);
      return path.relative(typescriptDir, fullPath).replace(/\\/g, '/');
    });

    // En Windows PowerShell, necesitamos manejar las rutas de manera diferente
    const isWindows = process.platform === 'win32';
    const shell = isWindows ? 'powershell.exe' : 'bash';
    
    let command;
    if (isWindows) {
      // Para PowerShell, usar Set-Location y llamar npx
      const testPattern = testFilePaths.join(' ');
      command = `Set-Location "${typescriptDir}"; npx vitest run ${testPattern} --reporter=verbose`;
    } else {
      const testPattern = testFilePaths.join(' ');
      command = `cd "${typescriptDir}" && npx vitest run ${testPattern} --reporter=verbose`;
    }
    
    console.log(`⚡ Ejecutando: ${command}`);
    console.log('');

    const { stdout, stderr } = await execAsync(command, {
      cwd: typescriptDir,
      shell: shell,
      env: { ...process.env, FORCE_COLOR: '1' }
    });

    if (stdout) {
      console.log(stdout);
    }
    if (stderr && !stderr.includes('deprecated')) {
      console.error(stderr);
    }

  } catch (error) {
    console.error(`❌ Error ejecutando tests: ${error.message}`);
    if (error.stdout) {
      console.log(error.stdout);
    }
    if (error.stderr) {
      console.error(error.stderr);
    }
    process.exit(1);
  }
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('📚 LeetCode Test Runner');
    console.log('');
    console.log('Uso:');
    console.log('  npm test <nombre_del_problema>');
    console.log('');
    console.log('Ejemplos:');
    console.log('  npm test problem_0001');
    console.log('  npm test 0001');
    console.log('  npm test 1');
    console.log('');
    process.exit(1);
  }

  const problemName = args[0];
  
  try {
    console.log(`🔍 Buscando problema: ${problemName}`);
    const problemPath = await findProblemFolder(problemName);
    await runTest(problemPath);
    console.log('');
    console.log('✅ Tests completados exitosamente!');
  } catch (error) {
    console.error(`❌ ${error.message}`);
    process.exit(1);
  }
}

main().catch(console.error);
