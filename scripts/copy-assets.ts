import fs from 'fs';
import path from 'path';

const srcDir = path.join(process.cwd(), 'src', 'assets', 'images');
const destDir = path.join(process.cwd(), 'public', 'images');

console.log('Copying assets from:', srcDir);
console.log('Copying assets to:', destDir);

// Create destination directories if they don't exist
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const fileMappings: Record<string, string> = {
  treadmill_main: 'treadmill_main.jpg',
  walking_pad_main: 'walking_pad_main.jpg',
  gym_setup_high: 'gym_setup_high.jpg',
  strength_training: 'strength_training.jpg',
  dumbbells_adjustable: 'dumbbells_adjustable.jpg',
  spin_bike_pro: 'spin_bike_pro.jpg',
  weight_bench_adj: 'weight_bench_adj.jpg',
  avatar_emeka: 'avatar_emeka.jpg',
  avatar_toyin: 'avatar_toyin.jpg',
  avatar_tunde: 'avatar_tunde.jpg',
};

try {
  const files = fs.readdirSync(srcDir);
  console.log('Source files found:', files);

  Object.entries(fileMappings).forEach(([prefix, targetName]) => {
    // Find all files that start with prefix and end with .jpg
    const matchedFiles = files.filter(f => f.startsWith(prefix) && f.endsWith('.jpg'));
    if (matchedFiles.length > 0) {
      // Sort matched files to get the newest (largest numbers usually, or just take first)
      matchedFiles.sort();
      const sourceFile = matchedFiles[matchedFiles.length - 1]; // latest or largest
      const srcPath = path.join(srcDir, sourceFile);
      const destPath = path.join(destDir, targetName);
      
      console.log(`Copying ${sourceFile} -> ${targetName}`);
      fs.copyFileSync(srcPath, destPath);
    } else {
      console.warn(`WARNING: No matched files for prefix "${prefix}"`);
    }
  });

  console.log('SUCCESS: Static assets copied to public folder!');
} catch (error) {
  console.error('ERROR during asset copying:', error);
  process.exit(1);
}
