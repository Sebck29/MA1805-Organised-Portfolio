function setup() {
  createCanvas(400, 400); // create a 400x400 canvas
 
}

function draw() {
  background(255); // Grey background

  //Face
  fill(255); // white color for the head
  stroke(255, 0, 0); // r, g, b
  circle(200, 200, 250)

  // eyes
  fill(255, 0, 0); // r, g, b
  circle(150, 170, 50); // left eye
  circle(250, 170, 50) // right eye
 
 
 
  // smile
  stroke(255, 0, 0); // red color for the stroke
  strokeWeight(8); // make the stroke thicker
  noFill(); // I discovered I dont actually need fill for the arc/smile
  arc(width / 2, height / 2 + 30, 120, 100, 0, PI); // smile 
}
