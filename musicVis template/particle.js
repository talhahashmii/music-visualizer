// particle.js

function ParticleSystem(x, y) {
  this.particles = [];
  this.x = x;
  this.y = y;

  this.addParticle = function(speedX, speedY, radius, fillColor) {
    var particle = new Particle(this.x, this.y, radius, speedX, speedY, fillColor);
    this.particles.push(particle);
  };

  this.update = function() {
    for (var i = this.particles.length - 1; i >= 0; i--) {
      var particle = this.particles[i];
      particle.update();
      if (particle.isOffscreen()) {
        this.particles.splice(i, 1); // Remove particles that are offscreen
      }
    }
  };

  this.draw = function() {
    for (var i = 0; i < this.particles.length; i++) {
      var particle = this.particles[i];
      particle.draw();
    }
  };
}
