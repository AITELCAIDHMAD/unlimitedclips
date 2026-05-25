#!/usr/bin/env node

console.log('=== UnlimitedClips Diagnostic Tool ===\n');

const fs = require('fs');
const path = require('path');

// Check if node_modules exists
const hasNodeModules = fs.existsSync('./node_modules');
console.log(`✓ node_modules exists: ${hasNodeModules}`);

if (hasNodeModules) {
  // Check critical dependencies
  const deps = [
    'electron',
    'electron-vite',
    'fluent-ffmpeg',
    '@ffmpeg-installer/ffmpeg',
    'axios',
    'antd',
    'react',
    'react-dom'
  ];
  
  console.log('\nDependencies:');
  deps.forEach(dep => {
    const exists = fs.existsSync(`./node_modules/${dep}`);
    console.log(`  ${exists ? '✓' : '✗'} ${dep}`);
  });
  
  // Check if electron can be required
  console.log('\nElectron Test:');
  try {
    const electronPath = require('electron');
    console.log(`  ✓ Electron path: ${electronPath}`);
  } catch (e) {
    console.log(`  ✗ Error requiring electron: ${e.message}`);
  }
}

// Check source files
console.log('\nSource Files:');
const srcFiles = [
  'src/main/index.ts',
  'src/main/videoProcessor.ts',
  'src/preload/index.ts',
  'src/renderer/src/App.tsx',
  'src/renderer/src/components/VideoClipper.tsx'
];

srcFiles.forEach(file => {
  const exists = fs.existsSync(file);
  console.log(`  ${exists ? '✓' : '✗'} ${file}`);
});

// Check build output
console.log('\nBuild Output:');
const outFiles = [
  'out/main/index.js',
  'out/preload/index.js'
];

outFiles.forEach(file => {
  const exists = fs.existsSync(file);
  console.log(`  ${exists ? '✓' : '✗'} ${file}`);
});

console.log('\n=== End Diagnostic ===');
