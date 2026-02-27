"use client";
import { useRef, useEffect } from "react";
import type p5 from "p5";

class Satellite {
  acceleration: p5.Vector;
  velocity: p5.Vector;
  position: p5.Vector;
  max: number;
  color: number;
  private sketch: p5;

  constructor(sketch: p5) {
    this.sketch = sketch;
    this.acceleration = sketch.createVector(0, 0);
    this.velocity = sketch.createVector(0, 0);
    this.position = sketch.createVector(
      sketch.windowWidth / sketch.random(1.8, 2.2),
      sketch.windowHeight / sketch.random(1.8, 2.2)
    );
    this.max = sketch.random(10.0, 15.0);
    this.color = sketch.random(180, 255);
  }

  update(target: p5.Vector) {
    const dir = target.copy();
    dir.sub(this.position);
    dir.setMag(this.sketch.random(0.4, 0.6));
    this.acceleration = dir;
    this.velocity.add(this.acceleration);
    this.position.add(this.velocity);
    this.velocity.limit(this.max);
  }

  render() {
    this.sketch.fill(this.color, 255, 255);
    // this.sketch.noStroke();
    this.sketch.ellipse(this.position.x, this.position.y, 15, 15);
  }
}

export default function P5Orbits() {
  const container = useRef<HTMLDivElement>(null);
  const p5Instance = useRef<p5 | null>(null);

  useEffect(() => {
    const bgColor = getComputedStyle(document.body).getPropertyValue("--color-dark-blue-800");

    const loadP5 = async () => {
      const P5 = (await import("p5")).default;
      if (container.current) {
        const c = container.current;

        p5Instance.current = new P5((sketch: p5) => {
          const numOfSatellites: number = 2;
          const satellites: Satellite[] = [];
          let bgWithAlpha: p5.Color;
          let target: p5.Vector;

          function resetSketch() {
            for (let b = 0; b < numOfSatellites; b++) {
              satellites.push(new Satellite(sketch));
            }
          }

          sketch.setup = () => {
            sketch.createCanvas(c.clientWidth, c.clientHeight);
            sketch.frameRate(30);
            target = sketch.createVector(sketch.width / 2, sketch.height / 2);
            bgWithAlpha = sketch.color(`${bgColor}`);
            bgWithAlpha.setAlpha(255 * 0.25);
            sketch.background(`${bgColor}`);
            sketch.colorMode(sketch.HSB);
            resetSketch();
          };

          sketch.draw = () => {
            sketch.background(bgWithAlpha);

            satellites.forEach(satellite => {
              satellite.update(target);
              satellite.render();
            });
          };

          sketch.mouseMoved = () => {
            target.set(sketch.mouseX, sketch.mouseY);
          };

          sketch.windowResized = () => {
            sketch.resizeCanvas(c.clientWidth, c.clientHeight);
          };
        }, c);
      }
    };
    loadP5();

    // Cleanup function
    return () => {
      if (p5Instance.current) {
        p5Instance.current.remove();
      }
    };
  }, []);

  return <div ref={container} style={{ position: "fixed", inset: "0" }} />;
}
