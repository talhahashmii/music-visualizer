// Define the FloatingRectangles constructor function
function FloatingRectangles(xRange, yRange, widthRange, heightRange, xSpeedRange, ySpeedRange, fillColorRange) {
  this.x = random(xRange[0], xRange[1]); // Random x position within a range
  this.y = random(yRange[0], yRange[1]); // Random y position within a range
  this.width = random(widthRange[0], widthRange[1]); // Random width within a range
  this.height = random(heightRange[0], heightRange[1]); // Random height within a range
  this.xSpeed = random(xSpeedRange[0], xSpeedRange[1]); // Random horizontal speed within a range
  this.ySpeed = random(ySpeedRange[0], ySpeedRange[1]); // Random vertical speed within a range
  this.fillColor = color(
    random(fillColorRange[0], fillColorRange[1]),
    random(fillColorRange[0], fillColorRange[1]),
    random(fillColorRange[0], fillColorRange[1])
  ); // Random fill color

  this.update = function() {
    // Update the position of the floating rectangle
    this.x += this.xSpeed;
    this.y += this.ySpeed;

    // Check for collisions with the screen edges
    if (this.x + this.width > width || this.x < 0) {
      this.xSpeed *= -1; // Reverse horizontal direction
    }

    if (this.y + this.height > height || this.y < 0) {
      this.ySpeed *= -1; // Reverse vertical direction
    }
  };

  this.draw = function() {
    // Draw the floating rectangle on the canvas
    fill(this.fillColor);
    rect(this.x, this.y, this.width, this.height);
  };
}
