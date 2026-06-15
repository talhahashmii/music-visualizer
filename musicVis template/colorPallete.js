// ColorPalette constructor function
function ColorPalette(colors) {
  this.colors = colors;
  this.currentIndex = 0;

  // Function to update the current color based on amplitude
  this.updateColor = function (amplitude) {
    // Customize the logic to choose a color based on amplitude
    // For example, you can use amplitude to select a color from the palette
    // Here, we'll cycle through colors based on amplitude changes
    if (amplitude > 0.1) {
      this.currentIndex = (this.currentIndex + 1) % this.colors.length;
    }

    return this.colors[this.currentIndex];
  };
}



