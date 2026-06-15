//// Define the Particle constructor for fluid simulation
//function FluidParticle(x, y, size, speedX, speedY, fillColor) {
//  this.x = x;
//  this.y = y;
//  this.size = size;
//  this.speedX = speedX;
//  this.speedY = speedY;
//  this.fillColor = fillColor;
//
//  this.update = function() {
//    // Update the position of the fluid particle
//    this.x += this.speedX;
//    this.y += this.speedY;
//
//    // Check for collisions with the screen edges
//    if (this.x + this.size > width || this.x - this.size < 0) {
//      this.speedX *= -1; // Reverse horizontal direction
//    }
//
//    if (this.y + this.size > height || this.y - this.size < 0) {
//      this.speedY *= -1; // Reverse vertical direction
//    }
//  };
//
//  this.draw = function() {
//    // Draw the fluid particle on the canvas
//    noStroke();
//    fill(this.fillColor);
//    ellipse(this.x, this.y, this.size);
//  };
//}
// Global variables for the controls and input
var controls = null;
// Store visualizations in a container
var vis = null;
// Variables for the p5 sound object
var sound = null;
// Variable for p5 fast Fourier transform
var fourier;
var isInitialized;

var redCircles = []; // Array to store red circles
var particles = []; // Array to store particles
var numRedCircles = 7; // Number of red circles
var numParticles = 50; // Number of particles
var redCircleRadius = 50; // Size of red circles
var redCircleSpeed = 3; // Speed of red circles
var particleSpeedRange = 2; // Range of particle speeds
var particleRadiusRange = 5; // Range of particle radii

// Global variable to store fireworks
var fireworks = [];

// Create yellow circle
var yellowCircle;

// Create revolving circles
var circle1;
var circle2;
var colorPalette;

// Background color variables
var backgroundColors = []; // Array to store background colors
var currentBackgroundColor; // Current background color
var targetBackgroundColor; // Target background color
var transitionSpeed = 5; // Speed of background color transition

// Lighting effect variables
var lightX;
var lightY;

// Create an instance of the BackgroundColorChanger
var bgColorChanger;

var circleX;
var circleY;
var circleRadius = 25;
var xSpeed = 3;
var ySpeed = 3;

var fluidParticles = []; // Array to store fluid particles
var numFluidParticles = 500; // Number of fluid particles
var fluidParticleSizeRange = 5; // Range of fluid particle sizes
var fluidParticleSpeedRange = 1; // Range of fluid particle speeds

// Declare the pendulums array at the global scope
var pendulums = [];


function preload() {
  soundFormats('mp3'); // Specify the sound format
  sound = loadSound('assets/stomper_reggae_bit.mp3');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  circleX = width / 2;
  circleY = height / 2;
  background(0);
  controls = new ControlsAndInput();
  isInitialized = false;

  // Instantiate the FFT object
  fourier = new p5.FFT(); // Create a new instance of the FFT object


  // Create a new visualization container and add visualizations
  vis = new Visualisations();
  vis.add(new Spectrum());
  vis.add(new WavePattern());
  vis.add(new Needles());

  // Create red circles
  for (let i = 0; i < numRedCircles; i++) {
    let x = random(width); // Random x position
    let y = random(height); // Random y position
    let xSpeed = random(-redCircleSpeed, redCircleSpeed); // Random horizontal speed
    let ySpeed = random(-redCircleSpeed, redCircleSpeed); // Random vertical speed
    let fillColor = color(255, 0, 0); // Red fill color

    redCircles.push(new RedCircle(x, y, redCircleRadius, xSpeed, ySpeed, fillColor));
  }

  // Create particles
  for (let i = 0; i < numParticles; i++) {
    let x = random(width); // Random x position
    let y = random(height); // Random y position
    let speedX = random(-particleSpeedRange, particleSpeedRange); // Random horizontal speed
    let speedY = random(-particleSpeedRange, particleSpeedRange); // Random vertical speed
    let radius = random(particleRadiusRange); // Random radius
    let fillColor = color(random(255), random(255), random(255)); // Random fill color

    particles.push(new Particle(x, y, radius, speedX, speedY, fillColor));
  }

  // Create yellow circle
  yellowCircle = new Circle(width / 2, height / 2, 200, color(255, 255, 0));

  // Create revolving circles
  circle1 = new RevolvingCircle(yellowCircle, 100, color(255, 150, 0));
  circle2 = new RevolvingCircle(yellowCircle, 200, color(150, 255, 0));
  // Create an instance of ColorPalette with your desired colors
  colorPalette = new ColorPalette([
    color(255, 0, 0),   // Red
    color(0, 255, 0),   // Green
    color(0, 0, 255),   // Blue
    color(255, 255, 0), // Yellow
    color(255, 0, 255), // Magenta
  ]);

  // Initialize background colors
  backgroundColors.push(color(0, 0, 0)); // Initial background color
  backgroundColors.push(color(255, 0, 0)); // Add more colors as needed
  backgroundColors.push(color(0, 0, 255)); // Add more colors as needed
  currentBackgroundColor = backgroundColors[0]; // Set the current background color
  targetBackgroundColor = backgroundColors[0]; // Set the target background color

  // Initialize lighting effect
  lightX = width / 2;
  lightY = height / 2;

  // Create an instance of BackgroundColorChanger
  bgColorChanger = new BackgroundColorChanger();
    
  // Create fluid particles
  for (let i = 0; i < numFluidParticles; i++) {
    let x = random(width); // Random x position
    let y = random(height); // Random y position
    let size = random(2, fluidParticleSizeRange); // Random size
    let speedX = random(-fluidParticleSpeedRange, fluidParticleSpeedRange); // Random horizontal speed
    let speedY = random(-fluidParticleSpeedRange, fluidParticleSpeedRange); // Random vertical speed
    let fillColor = color(random(100, 200), random(100, 200), random(200, 255), 150); // Blueish fill color with transparency

    fluidParticles.push(new FluidParticle(x, y, size, speedX, speedY, fillColor));
  }    
     // Create pendulums
  for (let i = 0; i < 5; i++) {
    const length = random(100, 200); // Pendulum length
    const angle = PI / 4; // Initial angle (45 degrees)
    const gravity = 0.4; // Gravity strength
    const damping = 0.99; // Damping factor (air resistance)
    let x = width - 50; // Adjust the x-coordinate as needed
    let y = height / 2;
    let pendulumLength = random(50, 200); // Random pendulum length
    let pendulumAngle = PI / 4; // Initial angle
    let pendulumColor = color(random(100, 255), random(100, 255), random(100, 255)); // Vibrant color
  

    // Create a new pendulum and add it to the array
    pendulums.push(new Pendulum(width / 2 + i * 50, 100, length, angle, gravity, damping));
  }
}

function draw() {
 background(255);   
  // Smoothly transition background color
  currentBackgroundColor = lerpColor(currentBackgroundColor, targetBackgroundColor, transitionSpeed * 0.01);
  background(currentBackgroundColor);

  let amplitude = sound.getLevel();
  // Get the current color based on amplitude
  let currentColor = colorPalette.updateColor(amplitude);
  // Update and draw the lighting effect
  lightX = mouseX; // Update the light position based on the mouse
  lightY = mouseY;
  // Draw lighting effect
  drawLight(lightX, lightY, currentColor);
  // Check if the music is playing
  if (sound.isPlaying()) {
    // Update and draw the selected visualization
    vis.selectedVisual.draw();
  
    // Update and draw the yellow circle
    yellowCircle.update();
    yellowCircle.draw();

    // Update and draw the revolving circles
    circle1.update();
    circle1.draw();
    circle2.update();
    circle2.draw();

    // Draw smaller rectangles around the revolving circles
    for (let angle = 0; angle < TWO_PI; angle += PI / 6) {
      let x = circle1.center.x + circle1.radius * cos(circle1.angle + angle);
      let y = circle1.center.y + circle1.radius * sin(circle1.angle + angle);

      // Generate a random color for each rectangle
      let randomColor = color(random(255), random(255), random(255));
      fill(randomColor);
      rect(x, y, 20, 20);
    }

    // Update and draw the red circles
    for (let i = 0; i < redCircles.length; i++) {
      redCircles[i].update();
      redCircles[i].draw();
    }

    // Update and draw particles
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }

    // Update circle position
    circleX += xSpeed;
    circleY += ySpeed;

    // Check for collisions with the screen edges
    if (circleX + circleRadius > width || circleX - circleRadius < 0) {
      xSpeed *= -1; // Reverse horizontal direction
    }

    if (circleY + circleRadius > height || circleY - circleRadius < 0) {
      ySpeed *= -1; // Reverse vertical direction
    }

    // Diagonal collisions
    if (circleX + circleRadius > width && circleY + circleRadius > height) {
      xSpeed *= -1; // Reverse horizontal direction
      ySpeed *= -1; // Reverse vertical direction
    }

    if (circleX - circleRadius < 0 && circleY - circleRadius < 0) {
      xSpeed *= -1; // Reverse horizontal direction
      ySpeed *= -1; // Reverse vertical direction
    }

    // Draw the red circle
    fill(255, 0, 0);
    ellipse(circleX, circleY, circleRadius * 2);
  }
      // Update and draw fluid particles
  for (let i = 0; i < fluidParticles.length; i++) {
    fluidParticles[i].update();
    fluidParticles[i].draw();
  }
  // Update and display all pendulums
  for (const pendulum of pendulums) {
    pendulum.update();
    pendulum.display();
  }
    
  // Draw the controls on top
  controls.draw();

  if (!isInitialized) {
    background(0);
    text("Press any key to start", width / 2, height / 2);
  }
}

function mouseClicked() {
    
  controls.mousePressed();
}

function keyPressed() {
  controls.keyPressed(keyCode);
  if (!isInitialized) {
    isInitialized = true;
    sound.setVolume(0.2);
    sound.loop();
  } else {
    if (key === ' ') {
      if (sound.isPaused()) {
        sound.play();
      } else {
        sound.pause();
      }
    }
  }
}

// When the window has been resized, resize the canvas to fit
// If the visualization needs to be resized, call its onResize method
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  if (vis.selectedVisual.hasOwnProperty('onResize')) {
    vis.selectedVisual.onResize();
  }
}

// Draw lighting effect
function drawLight(x, y, color) {
  let maxRadius = dist(x, y, width / 2, height / 2);
  for (let r = maxRadius; r > 0; r -= 10) {
    let alpha = map(r, 0, maxRadius, 0, 255);
    fill(red(color), green(color), blue(color), alpha);
    noStroke();
    ellipse(x, y, r * 2);
  }
}

// Constructor function for changing background color
function BackgroundColorChanger() {
  this.changeColor = function(newColor) {
    targetBackgroundColor = newColor;
  };
}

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

// RevolvingCircle constructor function
function RevolvingCircle(center, radius, fillColor) {
  this.center = center;
  this.radius = radius;
  this.angle = 0;
  this.speed = 0.01;
  this.fillColor = fillColor;

  this.update = function() {
    // Update the angle of rotation
    this.angle += this.speed;
  };

  this.draw = function() {
    // Calculate the position of the revolving circle
    var x = this.center.x + this.radius * cos(this.angle);
    var y = this.center.y + this.radius * sin(this.angle);

    // Draw the circle on the canvas
    fill(this.fillColor);
    ellipse(x, y, 20, 20);
  };
}
// Define the Particle constructor for fluid simulation
function FluidParticle(x, y, size, speedX, speedY, fillColor) {
  this.x = x;
  this.y = y;
  this.size = size;
  this.speedX = speedX;
  this.speedY = speedY;
  this.fillColor = fillColor;

  this.update = function() {
    // Update the position of the fluid particle
    this.x += this.speedX;
    this.y += this.speedY;

    // Check for collisions with the screen edges
    if (this.x + this.size > width || this.x - this.size < 0) {
      this.speedX *= -1; // Reverse horizontal direction
    }

    if (this.y + this.size > height || this.y - this.size < 0) {
      this.speedY *= -1; // Reverse vertical direction
    }
  };

  this.draw = function() {
    // Draw the fluid particle on the canvas
    noStroke();
    fill(this.fillColor);
    ellipse(this.x, this.y, this.size);
  };
}
// Define the RedCircle constructor function
function RedCircle(x, y, radius, xSpeed, ySpeed, fillColor) {
  this.x = x;
  this.y = y;
  this.radius = radius;
  this.xSpeed = xSpeed;
  this.ySpeed = ySpeed;
  this.fillColor = fillColor;

  this.update = function() {
    // Update the position of the red circle
    this.x += this.xSpeed;
    this.y += this.ySpeed;

    // Check for collisions with the screen edges
    if (this.x + this.radius > width || this.x - this.radius < 0) {
      this.xSpeed *= -1; // Reverse horizontal direction
    }

    if (this.y + this.radius > height || this.y - this.radius < 0) {
      this.ySpeed *= -1; // Reverse vertical direction
    }
  };

  this.draw = function() {
    // Draw the red circle on the canvas
    fill(this.fillColor);
    ellipse(this.x, this.y, this.radius * 2);
  };
}
// Define the Particle constructor for a particle system
function Particle(x, y, radius, speedX, speedY, fillColor) {
  this.x = x;
  this.y = y;
  this.radius = radius;
  this.speedX = speedX;
  this.speedY = speedY;
  this.fillColor = fillColor;

  this.update = function() {
    // Update the position of the particle
    this.x += this.speedX;
    this.y += this.speedY;

    // Apply gravity or other forces as needed
    // Example: this.speedY += gravity;

    // Check for collisions with the screen edges
    if (this.x + this.radius > width || this.x - this.radius < 0) {
      this.speedX *= -1; // Reverse horizontal direction
    }

    if (this.y + this.radius > height || this.y - this.radius < 0) {
      this.speedY *= -1; // Reverse vertical direction
    }
  };

  this.draw = function() {
    // Draw the particle on the canvas
    fill(this.fillColor);
    ellipse(this.x, this.y, this.radius * 2);
  };
}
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
