import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist',    
    rollupOptions: {
      input: {
        main: 'index.html',  
        home: 'home.html'
      },
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]'
      }
    }
  }
});
