let particles = [];
let flowers = [];

let bgColors = [
  [255, 245, 248],
  [240, 248, 255],
  [248, 240, 255],
  [255, 252, 235]
];

let bgIndex = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {

  background(
    bgColors[bgIndex][0],
    bgColors[bgIndex][1],
    bgColors[bgIndex][2]
  );

  for(let i = particles.length - 1; i >= 0; i--){

    particles[i].update();
    particles[i].show();

    if(particles[i].alpha <= 0){
      particles.splice(i,1);
    }
  }

  for(let flower of flowers){
    flower.show();
  }
}

function mouseMoved(){

  particles.push(
    new Particle(mouseX,mouseY)
  );
}

function mousePressed(){

  flowers.push(
    new Flower(mouseX,mouseY)
  );
}

function keyPressed(){

  if(key === ' '){

    bgIndex++;

    if(bgIndex >= bgColors.length){
      bgIndex = 0;
    }
  }
}

function startExperience(){

  document.getElementById("landing").style.display = "none";
}

function windowResized(){

  resizeCanvas(
    windowWidth,
    windowHeight
  );
}

class Particle{

  constructor(x,y){

    this.x = x;
    this.y = y;

    this.size = random(8,20);

    this.alpha = 255;

    this.color = color(
      random(200,255),
      random(200,255),
      random(255)
    );
  }

  update(){

    this.y -= 1;
    this.alpha -= 3;
  }

  show(){

    noStroke();

    fill(
      red(this.color),
      green(this.color),
      blue(this.color),
      this.alpha
    );

    ellipse(
      this.x,
      this.y,
      this.size
    );
  }
}

class Flower{

  constructor(x,y){

    this.x = x;
    this.y = y;

    this.petals = int(random(5,9));

    this.size = random(20,40);

    this.color = color(
      random(220,255),
      random(180,240),
      random(220,255)
    );
  }

  show(){

    push();

    translate(this.x,this.y);

    for(let i=0;i<this.petals;i++){

      rotate(TWO_PI/this.petals);

      fill(this.color);

      ellipse(
        this.size,
        0,
        this.size,
        this.size/2
      );
    }

    fill(255,230,120);

    circle(0,0,this.size);

    pop();
  }
}