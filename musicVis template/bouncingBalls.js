class BouncingBalls {
  constructor(xRange, yRange, radiusRange, xSpeedRange, ySpeedRange, fillColorRange) {
    this.x = random(xRange[0], xRange[1]);
    this.y = random(yRange[0], yRange[1]);
    this.radius = random(radiusRange[0], radiusRange[1]);
    this.xSpeed = random(xSpeedRange[0], xSpeedRange[1]);
    this.ySpeed = random(ySpeedRange[0], ySpeedRange[1]);
    this.fillColor = color(random(fillColorRange[0], fillColorRange[1]), random(fillColorRange[0], fillColorRange[1]), random(fillColorRange[0], fillColorRange[1]));
  }

  update() {
    // Update the position of the bouncing ball
    this.x += this.xSpeed;
    this.y += this.ySpeed;

    // Check for collisions with the screen edges
    if (this.x + this.radius > width || this.x - this.radius < 0) {
      this.xSpeed *= -1; // Reverse horizontal direction
    }

    if (this.y + this.radius > height || this.y - this.radius < 0) {
      this.ySpeed *= -1; // Reverse vertical direction
    }
  }

  draw() {
    // Draw the bouncing ball on the canvas
    fill(this.fillColor);
    ellipse(this.x, this.y, this.radius * 2);
  }
}
