// Create an instance of BackgroundColorRandomizer
var bgColorRandomizer;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(0);
  controls = new ControlsAndInput();
  isInitialized = false;
  // Instantiate the FFT object
  fourier = new p5.FFT();

  // Create a new visualization container and add visualizations
  vis = new Visualisations();
  vis.add(new Spectrum());
  vis.add(new WavePattern());
  vis.add(new Needles());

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

  // Create an instance of BackgroundColorRandomizer
  bgColorRandomizer = new BackgroundColorRandomizer();
}

function draw() {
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
    for (let angle = 0; angle < TWO_PI; angle += PI/6) {
      let x = circle1.center.x + circle1.radius * cos(circle1.angle + angle);
      let y = circle1.center.y + circle1.radius * sin(circle1.angle + angle);

      // Generate a random color for each rectangle
      let randomColor = color(random(255), random(255), random(255));
      fill(randomColor);
      rect(x, y, 20, 20);
    }

    // Draw the controls on top
    controls.draw();
  } else {
    // Music is not playing, set the background to black
    background(0);
  }

  if (!isInitialized) {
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

  // Check if the 'R' key is pressed
  if (key === 'r' || key === 'R') {
    bgColorRandomizer.randomizeColor(); // Randomize the background color
  }
}

// Constructor function for changing the background color randomly
function BackgroundColorRandomizer() {
  this.randomizeColor = function() {
    let randomColor = color(random(255), random(255), random(255));
    bgColorChanger.changeColor(randomColor); // Use the existing bgColorChanger to change the color
  };
}

