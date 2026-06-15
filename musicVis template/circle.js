// Circle constructor function
function Circle(x, y, radius, fillColor) {
  this.x = x;
  this.y = y;
  this.radius = radius;
  this.fillColor = fillColor;

  this.update = function() {
    // Update the size of the circle based on the amplitude of the sound
    var spectrum = fourier.analyze();
    var amplitude = spectrum.reduce((a, b) => a + b, 0) / spectrum.length;
    var maxSize = width / 2;
    this.radius = map(amplitude, 0, 255, 0, maxSize);
  };

  this.draw = function() {
    // Draw the circle on the canvas
    fill(this.fillColor);
    ellipse(this.x, this.y, this.radius * 2);
  };
}
