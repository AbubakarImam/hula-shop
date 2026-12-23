// YOUR PRODUCTS LIVE HERE. Edit this file to change the caps.
// To use a real photo: put it in "public/images", then write its path in "photo",
// for example  photo: "/images/blue-hula.png"  (no "public" in the path).
// While photo is empty (""), the page draws a cap for you.

export type Motif = "zig" | "dot" | "arch" | "diamond" | "star";

export type Cap = {
  name: string;
  note: string;
  photo: string;
  ground: string; // page colour
  cloth: string; // cap colour
  shade: string; // darker cap colour
  threads: [string, string]; // stitching colours
  rows: [Motif, Motif, Motif]; // stitching patterns: top, middle, bottom
};

export const caps: Cap[] = [
  {
    name: "Farin", note: "White with indigo and red thread", photo: "",
    ground: "#f6bd2e", cloth: "#fffaf0", shade: "#d9cdbb",
    threads: ["#2b2380", "#e4482f"], rows: ["zig", "star", "dot"],
  },
  {
    name: "Shuni", note: "Indigo with sky and white thread", photo: "",
    ground: "#ff8a6b", cloth: "#2f278c", shade: "#191350",
    threads: ["#ffffff", "#7fd0f5"], rows: ["dot", "arch", "zig"],
  },
  {
    name: "Jan zare", note: "Red with gold and cream thread", photo: "",
    ground: "#86cdf2", cloth: "#c92f35", shade: "#861a2b",
    threads: ["#ffd766", "#fff3dc"], rows: ["zig", "diamond", "zig"],
  },
  {
    name: "Ganye", note: "Leaf green with yellow and white thread", photo: "",
    ground: "#f7a9c4", cloth: "#14714f", shade: "#084632",
    threads: ["#ffe066", "#ffffff"], rows: ["dot", "star", "arch"],
  },
];
