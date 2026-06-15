function Collision(c1, c2) {
  this.circle1 = c1;
  this.circle2 = c2;

  this.checkCollision = function() {
    // Calculate the distance between the centers of the circles
    var dx = this.circle2.x - this.circle1.x;
    var dy = this.circle2.y - this.circle1.y;
    var distance = Math.sqrt(dx * dx + dy * dy);

    // Check if the circles collide
    if (distance < this.circle1.radius + this.circle2.radius) {
      // Collision detected
      // Implement collision behavior here
      
      // Example: Update the size of a new circle
      var newSize = this.circle1.radius + this.circle2.radius;
      var newPos = createVector((this.circle1.x + this.circle2.x) / 2, (this.circle1.y + this.circle2.y) / 2);
      var newCircle = new Circle(newPos.x, newPos.y, newSize, color(255, 0, 0));
      // Update the size of the new circle based on the amplitude of the sound
      var spectrum = fourier.analyze();
      var amplitude = spectrum.reduce((a, b) => a + b, 0) / spectrum.length;
      var maxSize = width / 2;
      newCircle.radius = map(amplitude, 0, 255, 0, maxSize);
      // Continue updating and drawing the new circle in the sketch

      // Example: Reset the positions of the smaller circles
      this.circle1.x = random(width);
      this.circle1.y = random(height);
      this.circle2.x = random(width);
      this.circle2.y = random(height);
    }
  };
}
