// IncomingCircles.js

// Constructor function for incoming circles
function IncomingCircles() {
  // Constants for circle properties
  var circleSize = 30;
  var speed = 2;

  // Variables for the circles
  var circleTop;
  var circleBottom;

  // Initialize the circles
  this.setup = function() {
    var centerX = width / 2;
    var centerY = height / 2;
    
    // Create the circle coming from the top
    circleTop = new Circle(centerX, -circleSize, circleSize, color(255, 0, 0), speed);

    // Create the circle coming from the bottom
    circleBottom = new Circle(centerX, height + circleSize, circleSize, color(0, 0, 255), -speed);
  };

  // Update the circles' positions
  this.update = function() {
    circleTop.update();
    circleBottom.update();
  };

  // Draw the circles on the canvas
  this.draw = function() {
    circleTop.draw();
    circleBottom.draw();
  };

  // Circle constructor function
  function Circle(x, y, radius, fillColor, ySpeed) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.fillColor = fillColor;
    this.ySpeed = ySpeed;

    this.update = function() {
      this.y += this.ySpeed;
    };

    this.draw = function() {
      fill(this.fillColor);
      ellipse(this.x, this.y, this.radius * 2);
    };
  }
}
