let walkers = [];
let numWalkers = 20;

function setup() {
  createCanvas(600, 600);
  background(255); // white canvas
  strokeWeight(1.5);
  
  for (let i = 0; i < numWalkers; i++) {
    walkers.push(new Walker(random(width), random(height)));
  }
}

function draw() {
  for (let w of walkers) {
    w.update();
    w.show();
  }
}

class Walker {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.prev = this.pos.copy();
    this.brightness = random(50, 200);
  }

  update() {
    this.prev = this.pos.copy();

    // Random movement with chaos
    let step = p5.Vector.random2D().mult(random(1, 4));
    let angle = noise(this.pos.x * 0.01, this.pos.y * 0.01, frameCount * 0.01) * TWO_PI * 3;
    let chaos = p5.Vector.fromAngle(angle).mult(random(0.3, 2));
    this.pos.add(step).add(chaos);

    // Wrap edges
    if (this.pos.x < 0) this.pos.x += width;
    if (this.pos.x > width) this.pos.x -= width;
    if (this.pos.y < 0) this.pos.y += height;
    if (this.pos.y > height) this.pos.y -= height;

    // Slightly vary brightness
    this.brightness += random(-2, 2);
    this.brightness = constrain(this.brightness, 50, 200);
  }

  show() {
    // Only draw line if step is small (avoid long jumps)
    if (p5.Vector.dist(this.pos, this.prev) < 20) {
      stroke(this.brightness);
      line(this.prev.x, this.prev.y, this.pos.x, this.pos.y);
    }
  }
}
