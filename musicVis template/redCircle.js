//// Constructor function for RedCircle
//function RedCircle(x, y, radius, xSpeed, ySpeed, fillColor) {
//  this.x = x;
//  this.y = y;
//  this.radius = radius;
//  this.xSpeed = xSpeed;
//  this.ySpeed = ySpeed;
//  this.fillColor = fillColor; // New parameter for fill color
//
//  // Function to update the circle's position and handle collisions
//  this.update = function() {
//    // Update circle position
//    this.x += this.xSpeed;
//    this.y += this.ySpeed;
//
//    // Check for collisions with the screen edges
//    if (this.x + this.radius > width || this.x - this.radius < 0) {
//      this.xSpeed *= -1; // Reverse horizontal direction
//    }
//
//    if (this.y + this.radius > height || this.y - this.radius < 0) {
//      this.ySpeed *= -1; // Reverse vertical direction
//    }
//
//    // Diagonal collisions
//    if (this.x + this.radius > width && this.y + this.radius > height) {
//      this.xSpeed *= -1; // Reverse horizontal direction
//      this.ySpeed *= -1; // Reverse vertical direction
//    }
//
//    if (this.x - this.radius < 0 && this.y - this.radius < 0) {
//      this.xSpeed *= -1; // Reverse horizontal direction
//      this.ySpeed *= -1; // Reverse vertical direction
//    }
//  };
//
//  // Function to draw the red circle
//  this.display = function() {
//    fill(this.fillColor); // Use the specified fill color
//    ellipse(this.x, this.y, this.radius * 2);
//  };
//}
//// Create an array to store multiple RedCircle instances
//var redCircles = [];
//var numRedCircles = 7; // Number of red circles
//
//function setup() {
//  createCanvas(400, 400);
//  
//  // Create multiple RedCircle instances and add them to the array
//  for (let i = 0; i < numRedCircles; i++) {
//    let x = random(width);
//    let y = random(height);
//    let xSpeed = random(-3, 3);
//    let ySpeed = random(-3, 3);
//    let fillColor = color(255, 0, 0); // Red fill color
//    
//    redCircles.push(new RedCircle(x, y, 25, xSpeed, ySpeed, fillColor));
//  }
//}
//
//function draw() {
//  background(220);
//
//  // Update and display all RedCircle instances
//  for (let i = 0; i < redCircles.length; i++) {
//    redCircles[i].update();
//    redCircles[i].display();
//  }
//}
// Modify the RedCircle constructor to include randomness
function RedCircle(xRange, yRange, radiusRange, speedRange, fillColorRange) {
  this.x = random(xRange[0], xRange[1]); // Random x position within a range
  this.y = random(yRange[0], yRange[1]); // Random y position within a range
  this.radius = random(radiusRange[0], radiusRange[1]); // Random radius within a range
  this.xSpeed = random(-speedRange, speedRange); // Random horizontal speed
  this.ySpeed = random(-speedRange, speedRange); // Random vertical speed
  this.fillColor = color(
    random(fillColorRange[0], fillColorRange[1]),
    random(fillColorRange[0], fillColorRange[1]),
    random(fillColorRange[0], fillColorRange[1])
  ); // Random fill color

  // Update method remains the same
  this.update = function() {
    // Update the position of the red circle (similar to your previous code)
    this.x += this.xSpeed;
    this.y += this.ySpeed;

    // Check for collisions with the screen edges (similar to your previous code)
    if (this.x + this.radius > width || this.x - this.radius < 0) {
      this.xSpeed *= -1; // Reverse horizontal direction
    }

    if (this.y + this.radius > height || this.y - this.radius < 0) {
      this.ySpeed *= -1; // Reverse vertical direction
    }
  };

  this.draw = function() {
    // Draw the red circle on the canvas (similar to your previous code)
    fill(this.fillColor);
    ellipse(this.x, this.y, this.radius * 2);
  };
}

