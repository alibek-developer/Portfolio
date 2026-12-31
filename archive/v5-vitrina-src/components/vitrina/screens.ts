/** Drawings of what each product does, painted on the shop's screens. Not screenshots. 1280 x 800. */
type C = CanvasRenderingContext2D;
const box = (c: C, x: number, y: number, w: number, h: number, r: number, fill: string) => {
  c.fillStyle = fill;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
};

export function drawScreen(c: C, slug: string, name: string, color: string, font: string) {
  const text = (s: string, x: number, y: number, size: number, fill: string, weight = 600) => {
    c.font = `${weight} ${size}px ${font}`;
    c.fillStyle = fill;
    c.fillText(s, x, y);
  };
  const lines = (x: number, y: number, ws: number[], fill: string, h = 14, gap = 34) => ws.forEach((w, i) => box(c, x, y + i * gap, w, h, h / 2, fill));
  c.textBaseline = "alphabetic";

  if (slug === "hdp-academy") {
    box(c, 0, 0, 1280, 800, 0, "#12241a");
    box(c, 0, 520, 1280, 280, 0, "#1a3526");
    const phone = (x: number, y: number, h: number, draw: () => void) => {
      box(c, x - 10, y - 10, 320, h + 20, 46, "#050a07");
      c.save();
      c.beginPath();
      c.roundRect(x, y, 300, h, 38);
      c.clip();
      box(c, x, y, 300, h, 0, "#f7fced");
      draw();
      c.restore();
    };
    phone(130, 150, 700, () => {
      box(c, 154, 200, 252, 160, 20, color);
      c.fillStyle = "#0e1a12";
      c.beginPath();
      c.moveTo(262, 248);
      c.lineTo(262, 312);
      c.lineTo(314, 280);
      c.fill();
      lines(154, 392, [210, 150], "#cde9ae", 18, 40);
      for (let i = 0; i < 4; i++) box(c, 154, 490 + i * 74, 252, 58, 16, i ? "#e6f3d6" : "#cde9ae");
    });
    phone(490, 70, 800, () => {
      text("a² + b² = c²", 528, 180, 40, "#0e1a12", 700);
      c.strokeStyle = "#0e1a12";
      c.lineWidth = 7;
      c.lineJoin = "round";
      c.beginPath();
      c.moveTo(545, 440);
      c.lineTo(545, 236);
      c.lineTo(735, 440);
      c.closePath();
      c.fillStyle = color;
      c.fill();
      c.stroke();
      c.strokeRect(545, 408, 32, 32);
      box(c, 514, 500, 252, 66, 18, "#e6f3d6");
      box(c, 514, 582, 252, 66, 18, color);
      box(c, 514, 664, 252, 66, 18, "#e6f3d6");
    });
    phone(850, 150, 700, () => {
      c.fillStyle = "#e8a33d";
      c.beginPath();
      c.arc(1000, 330, 88, 0, 7);
      c.fill();
      c.strokeStyle = "#fff";
      c.lineWidth = 16;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(962, 332);
      c.lineTo(990, 360);
      c.lineTo(1040, 302);
      c.stroke();
      lines(900, 470, [200, 140], "#cde9ae", 18, 40);
      box(c, 874, 590, 252, 70, 20, "#0e1a12");
    });
  } else if (slug === "al-khwarizmi") {
    box(c, 0, 0, 1280, 800, 0, "#f5f7fb");
    box(c, 0, 0, 250, 800, 0, "#0d1324");
    box(c, 36, 40, 44, 44, 12, color);
    lines(36, 150, [150, 120, 165, 100, 140], "#33405f", 16, 56);
    box(c, 20, 192, 210, 46, 12, color);
    lines(36, 207, [130], "#ffffff", 16);
    ["Web Development", "Data Science", "AI & ML", "English"].forEach((s, i) => {
      const x = 290 + (i % 4) * 240;
      box(c, x, 44, 222, 210, 18, i ? "#ffffff" : color);
      box(c, x + 22, 66, 46, 46, 12, i ? "#dfe7fb" : "#ffffff");
      text(s, x + 20, 166, 20, i ? "#0d1324" : "#ffffff", 650);
      box(c, x + 22, 200, 178, 10, 5, i ? "#e6eaf4" : "#7ea2ff");
      box(c, x + 22, 200, [120, 70, 150, 40][i], 10, 5, i ? color : "#ffffff");
    });
    box(c, 290, 288, 942, 470, 18, "#ffffff");
    for (let i = 0; i < 6; i++) {
      const y = 326 + i * 70;
      c.fillStyle = ["#c9d6fb", "#ffd9a8", "#bfe8d3", "#f3c6d6", "#d9d0f7", "#c9d6fb"][i];
      c.beginPath();
      c.arc(340, y + 14, 20, 0, 7);
      c.fill();
      box(c, 380, y + 6, [210, 170, 230, 190, 150, 205][i], 16, 8, "#1c2743");
      box(c, 680, y + 6, 150, 16, 8, "#dfe4ef");
      box(c, 900, y + 6, 120, 16, 8, "#dfe4ef");
      box(c, 1090, y - 2, 110, 34, 17, i % 3 === 1 ? "#ffe9c9" : "#d6f3e3");
      if (i < 5) box(c, 320, y + 50, 880, 2, 1, "#eef1f7");
    }
  } else if (slug === "exportyor-ai") {
    box(c, 0, 0, 1280, 800, 0, "#f3f1ea");
    c.fillStyle = "#d8d3c4";
    for (let y = 0; y < 26; y++)
      for (let x = 0; x < 48; x++) {
        const v = Math.sin(x * 0.42 + 1) + Math.sin(y * 0.5 + x * 0.16) + Math.sin(x * 0.13 - y * 0.32);
        if (v > 0.15) {
          c.beginPath();
          c.arc(26 + x * 26, 40 + y * 19, 5, 0, 7);
          c.fill();
        }
      }
    c.strokeStyle = color;
    c.lineWidth = 6;
    c.setLineDash([18, 12]);
    c.beginPath();
    c.moveTo(270, 370);
    c.quadraticCurveTo(620, 20, 1010, 250);
    c.stroke();
    c.setLineDash([]);
    for (const [x, y] of [[270, 370], [1010, 250]]) {
      c.fillStyle = color;
      c.beginPath();
      c.arc(x, y, 20, 0, 7);
      c.fill();
      c.fillStyle = "#fff";
      c.beginPath();
      c.arc(x, y, 8, 0, 7);
      c.fill();
    }
    ["Bojxona stavkasi", "Logistika narxi", "Eksport hujjatlari"].forEach((s, i) => {
      const x = 60 + i * 396;
      box(c, x, 486, 368, 264, 22, i === 2 ? "#16211c" : "#ffffff");
      text(s, x + 30, 546, 29, i === 2 ? "#ffffff" : "#16211c", 650);
      lines(x + 30, 586, [290, 240, 180], i === 2 ? "#3b4a43" : "#e7e3d8", 16, 38);
      box(c, x + 30, 700, i === 2 ? 170 : 120, 24, 12, color);
    });
  } else if (slug === "readscribe") {
    box(c, 0, 0, 1280, 800, 0, "#efe5d0");
    box(c, 90, 60, 700, 740, 10, "#fffaf0");
    const rows = ["The morning light came", "slowly through the window,", "and the whole street", "seemed to wake up", "one door at a time."];
    c.font = `500 46px Georgia, serif`;
    const before = c.measureText("and the whole ").width;
    box(c, 150 + before - 10, 306, c.measureText("street").width + 20, 60, 10, color);
    rows.forEach((s, i) => {
      c.fillStyle = "#2b2419";
      c.fillText(s, 150, 186 + i * 82);
    });
    lines(150, 610, [520, 470, 380], "#e8dcc3", 18, 52);
    box(c, 830, 120, 380, 250, 24, "#2b2419");
    text("street", 866, 192, 44, "#fffaf0", 650);
    text("ko'cha", 866, 254, 38, color, 600);
    box(c, 866, 298, 130, 40, 20, "#51452f");
    box(c, 830, 410, 380, 300, 24, "#ffffff");
    lines(866, 462, [300, 260, 290, 200, 240], "#eadfca", 16, 44);
  } else {
    // a neutral cover for a project without its own drawing yet
    box(c, 0, 0, 1280, 800, 0, "#14161c");
    box(c, 80, 80, 1120, 640, 28, color);
    text(name, 140, 640, 96, "#14161c", 700);
  }
}
