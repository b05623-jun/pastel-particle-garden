let particles = [];
let stars = [];

let bgColors = [
    [5, 8, 22],
    [15, 23, 42],
    [30, 27, 75],
    [10, 10, 10]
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

    for (let i = particles.length - 1; i >= 0; i--) {

        particles[i].update();
        particles[i].show();

        if (particles[i].alpha <= 0) {
            particles.splice(i, 1);
        }
    }

    for (let star of stars) {
        star.show();
    }
}

function mouseMoved() {

    particles.push(
        new Particle(mouseX, mouseY)
    );
}

function mousePressed() {

    stars.push(
        new Star(mouseX, mouseY)
    );
}

function keyPressed() {

    if (key === ' ') {

        bgIndex++;

        if (bgIndex >= bgColors.length) {
            bgIndex = 0;
        }
    }
}

function startExperience() {

    document.getElementById("landing").style.display = "none";
}

function windowResized() {

    resizeCanvas(windowWidth, windowHeight);
}

class Particle {

    constructor(x, y) {

        this.x = x;
        this.y = y;

        this.size = random(8, 18);

        this.alpha = 255;

        this.color = color(
            random(120, 255),
            random(100, 200),
            255
        );
    }

    update() {

        this.y -= 1.5;
        this.alpha -= 4;
    }

    show() {

        noStroke();

        drawingContext.shadowBlur = 20;
        drawingContext.shadowColor = this.color;

        fill(
            red(this.color),
            green(this.color),
            blue(this.color),
            this.alpha
        );

        circle(
            this.x,
            this.y,
            this.size
        );
    }
}

class Star {

    constructor(x, y) {

        this.x = x;
        this.y = y;

        this.size = random(20, 40);

        this.color = color(
            random(180, 255),
            random(180, 255),
            255
        );
    }

    show() {

        push();

        translate(this.x, this.y);

        drawingContext.shadowBlur = 25;
        drawingContext.shadowColor = this.color;

        fill(this.color);
        noStroke();

        beginShape();

        for (let i = 0; i < 10; i++) {

            let angle = PI / 5 * i;

            let radius;

            if (i % 2 === 0) {
                radius = this.size;
            } else {
                radius = this.size / 2;
            }

            vertex(
                cos(angle) * radius,
                sin(angle) * radius
            );
        }

        endShape(CLOSE);

        pop();
    }
}