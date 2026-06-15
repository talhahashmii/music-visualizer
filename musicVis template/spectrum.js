function Spectrum() {
  this.name = "spectrum";

  this.draw = function() {
    push();
    var spectrum = fourier.analyze();
    noStroke();

    for (var i = 0; i < spectrum.length; i++) {
      var y = map(i, 0, spectrum.length, 0, height);
      var w = map(spectrum[i], 0, 255, 0, width);
      var amplitude = spectrum[i];

      // Calculate color values based on amplitude
      var r = map(amplitude, 0, 255, 0, 255);
      var g = map(amplitude, 0, 255, 255, 0);
      var b = 0;

      fill(r, g, b);
      rect(0, y, w, height / spectrum.length);
    }

    pop();
  };
}
