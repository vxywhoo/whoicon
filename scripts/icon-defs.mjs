import { star, gear, thickPolyline, circlePath } from "./geometry.mjs";
const P = (d, extra = {}) => ["path", { d, ...extra }];
const C = (cx, cy, r, extra = {}) => ["circle", { cx, cy, r, ...extra }];
const R = (x, y, width, height, rx, extra = {}) => ["rect", { x, y, width, height, rx, ...extra }];
const NONE = { fill: "none" };
const EO = { fillRule: "evenodd", clipRule: "evenodd" };

const gearOutline = gear({ R: 9, r: 7 });
const gearFilled = gear({ R: 9.5, r: 7.3 }) + circlePath(12, 12, 3.5);
const checkCut = thickPolyline([[7.8, 12.4], [10.7, 15.3], [16.3, 9.2]], 1.1);
const mailCut = thickPolyline([[4.6, 8.4], [12, 13.4], [19.4, 8.4]], 0.8);

export const icons = [
  { name: "Home", category: "navigation", tags: ["house", "main", "start", "dashboard"],
    outline: [P("M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"), P("M9 20v-5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v5")],
    filled: [P("M12 3.5 3.5 10.2V19a1.5 1.5 0 0 0 1.5 1.5h4v-5.5a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5v5.5h4a1.5 1.5 0 0 0 1.5-1.5v-8.8z")] },
  { name: "Search", category: "navigation", tags: ["find", "magnifier", "lookup", "zoom"],
    outline: [C(11, 11, 6.5), P("m16 16 4.5 4.5")],
    filled: [P(circlePath(11, 11, 7.5) + circlePath(11, 11, 4.5), EO), P("m16.5 16.5 4 4", NONE)] },
  { name: "User", category: "user", tags: ["person", "profile", "account", "avatar"],
    outline: [C(12, 8, 3.5), P("M4.5 20.5a7.5 6 0 0 1 15 0")],
    filled: [C(12, 8, 4), P("M4.5 19.5a7.5 6 0 0 1 15 0v.5a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1z")] },
  { name: "Heart", category: "user", tags: ["like", "love", "favorite", "health"],
    outline: [P("M12 20.5C12 20.5 4 16 4 9.5A4.5 4.5 0 0 1 12 6.7 4.5 4.5 0 0 1 20 9.5C20 16 12 20.5 12 20.5z")],
    filled: [P("M12 20.8C12 20.8 3.5 16.2 3.5 9.6A4.6 4.6 0 0 1 12 7.1 4.6 4.6 0 0 1 20.5 9.6C20.5 16.2 12 20.8 12 20.8z")] },
  { name: "Star", category: "user", tags: ["favorite", "rating", "bookmark", "review"],
    outline: [P(star({ R: 8.8, r: 4 }))],
    filled: [P(star({ R: 8, r: 3.7 }), { sw: 2 })] },
  { name: "Calendar", category: "business", tags: ["date", "schedule", "event", "agenda"],
    outline: [R(4, 5, 16, 15, 3), P("M4 10h16"), P("M8.5 3v4M15.5 3v4"), P("M8 14.5h.01M12 14.5h.01M16 14.5h.01")],
    filled: [
      P("M4 8.5V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v.5z"),
      P("M4 10h16v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" + circlePath(8, 15.5, 1) + circlePath(12, 15.5, 1) + circlePath(16, 15.5, 1), EO),
      P("M8.5 3.5v3M15.5 3.5v3", NONE)] },
  { name: "ShoppingCart", category: "ecommerce", tags: ["cart", "basket", "buy", "checkout", "store"],
    outline: [P("M3 4h2.2l2.2 10.4a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20.5 8H6"), C(9.5, 19.5, 1), C(16.5, 19.5, 1)],
    filled: [P("M6 8h14.5l-1.7 6.6a1.5 1.5 0 0 1-1.5 1.1H8.7a1.5 1.5 0 0 1-1.5-1.2z"), P("M3 4h2.2L6 8", NONE), C(9.5, 19.5, 1.5), C(16.5, 19.5, 1.5)] },
  { name: "Coffee", category: "food", tags: ["cup", "drink", "cafe", "tea", "hot"],
    outline: [P("M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"), P("M16 10h1.5a2 2 0 0 1 0 4H16"), P("M8 3.5v2M13 3.5v2")],
    filled: [P("M4.5 8.5h12v5.5a5.5 5.5 0 0 1-5.5 5.5h-1A5.5 5.5 0 0 1 4.5 14z"), P("M16.5 10h1a2.25 2.25 0 0 1 0 4.5h-1", NONE), P("M8 3.5v2M13 3.5v2", NONE)] },
  { name: "Settings", category: "technology", tags: ["gear", "cog", "preferences", "config"],
    outline: [P(gearOutline), C(12, 12, 3)],
    filled: [P(gearFilled, EO)] },
  { name: "Camera", category: "technology", tags: ["photo", "picture", "capture", "lens"],
    outline: [P("M3 10a3 3 0 0 1 3-3h2.5l.9-1.6A1 1 0 0 1 10.3 5h3.4a1 1 0 0 1 .9.4L15.5 7H18a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"), C(12, 13.5, 3.2)],
    filled: [P("M3 10a3 3 0 0 1 3-3h2.5l.9-1.6A1 1 0 0 1 10.3 5h3.4a1 1 0 0 1 .9.4L15.5 7H18a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" + circlePath(12, 13.5, 3.5), EO)] },
  { name: "Lock", category: "security", tags: ["secure", "padlock", "private", "password"],
    outline: [R(4.5, 10.5, 15, 9.5, 3), P("M8 10.5V8a4 4 0 0 1 8 0v2.5"), P("M12 15v1.5")],
    filled: [P("M7 10.5h10a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-4.5a3 3 0 0 1 3-3z" + circlePath(12, 15.8, 1.5), EO), P("M8 10.5V8a4 4 0 0 1 8 0v2.5", NONE)] },
  { name: "Mail", category: "communication", tags: ["email", "envelope", "message", "inbox"],
    outline: [R(3, 5, 18, 14, 3), P("m4 8.5 8 5.5 8-5.5")],
    filled: [P("M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z" + mailCut, EO)] },
  { name: "Bell", category: "communication", tags: ["notification", "alert", "ring", "reminder"],
    outline: [P("M6 10a6 6 0 0 1 12 0v4.5l1.5 2.5h-15L6 14.5z"), P("M10 20.2a2 2 0 0 0 4 0")],
    filled: [P("M5.5 10a6.5 6.5 0 0 1 13 0v4.2l1.7 2.6a.7.7 0 0 1-.6 1.1H4.4a.7.7 0 0 1-.6-1.1l1.7-2.6z"), P("M10 20.5a2 2 0 0 0 4 0", NONE)] },
  { name: "Folder", category: "files", tags: ["directory", "documents", "storage", "files"],
    outline: [P("M4 18V7a2 2 0 0 1 2-2h3.2a2 2 0 0 1 1.5.7l1.2 1.4a2 2 0 0 0 1.5.7H18a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z")],
    filled: [P("M3.5 18V7a2.5 2.5 0 0 1 2.5-2.5h3.2a2.5 2.5 0 0 1 1.9.9l1 1.2a1 1 0 0 0 .8.4H18A2.5 2.5 0 0 1 20.5 9.5V18A2.5 2.5 0 0 1 18 20.5H6A2.5 2.5 0 0 1 3.5 18z")] },
  { name: "CheckCircle", category: "status", tags: ["success", "done", "complete", "verified", "ok"],
    outline: [C(12, 12, 9), P("m8 12.5 2.7 2.7 5.5-5.9")],
    filled: [P(circlePath(12, 12, 9.5) + checkCut, EO)] },
];
