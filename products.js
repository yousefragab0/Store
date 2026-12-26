function isOut(c, size) {
  if (!c || !c.out) return false;
  if (c.out === true) return true;
  if (size == null) return false;
  return String(c.out).split(",").indexOf(String(size)) >= 0;
}
function allOut(p, c) {
  if (!c || !c.out) return false;
  if (c.out === true) return true;
  const L = sizesOf(p), o = String(c.out).split(",");
  return L.length > 0 && L.every(function (z) { return o.indexOf(String(z)) >= 0; });
}
