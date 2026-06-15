// Pendulum constructor function
function Pendulum(x, y, length, angle, gravity, damping) {
  this.origin = createVector(x, y); // Origin point (pivot)
  this.position = createVector(); // Current position of the pendulum bob
  this.length = length; // Length of the pendulum arm
  this.angle = angle; // Current angle
  this.velocity = 0; // Angular velocity
  this.gravity = gravity; // Strength of gravity
  this.damping = damping; // Damping factor (air resistance)

  this.update = function() {
    const angularAcceleration = (-1 * this.gravity / this.length) * sin(this.angle); // Calculate acceleration
    this.velocity += angularAcceleration; // Update velocity
    this.velocity *= this.damping; // Apply damping
    this.angle += this.velocity; // Update angle
  };

  this.display = function() {
    this.position.x = this.origin.x + this.length * sin(this.angle); // Calculate bob's x-coordinate
    this.position.y = this.origin.y + this.length * cos(this.angle); // Calculate bob's y-coordinate

    // Draw pendulum arm
    stroke(0);
    line(this.origin.x, this.origin.y, this.position.x, this.position.y);

    // Draw pendulum bob
    fill(0);
    ellipse(this.position.x, this.position.y, 40, 40);
  };
}
