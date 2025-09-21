// postcss.config.js
module.exports = {
  plugins: [
    // Make sure your other plugins are here too, like autoprefixer
    // 'tailwindcss', // <-- This line is probably what you have
    require('@tailwindcss/postcss'),
    require('autoprefixer'),
    // ... any other plugins
  ],
};