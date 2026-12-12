(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var scheduled = false;
  var overlay = null;

  function el(name, attrs) {
    var node = document.createElementNS(NS, name);
    Object.keys(attrs || {}).forEach(function (key) { node.setAttribute(key, attrs[key]); });
    return node;
  }

  function ensureOverlay() {
    overlay = document.getElementById("om-connector-overlay");
    if (!overlay) {
      overlay = el("svg", {
        id: "om-connector-overlay",
        "class": "connector-layer",
        "aria-hidden": "true",
        preserveAspectRatio: "none"
      });
      document.body.appendChild(overlay);
    }
    return overlay;
  }

  function documentSize() {
    var root = document.documentElement;
    return {
      width: Math.max(root.scrollWidth, root.clientWidth, window.innerWidth || 0),
      height: Math.max(root.scrollHeight, root.clientHeight, window.innerHeight || 0)
    };
  }

  function resetOverlay() {
    var svg = ensureOverlay();
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var size = documentSize();
    svg.setAttribute("viewBox", "0 0 " + size.width + " " + size.height);
    svg.setAttribute("width", String(size.width));
    svg.setAttribute("height", String(size.height));
    return svg;
  }

  function rect(node) {
    var r = node.getBoundingClientRect();
    var sx = window.scrollX || document.documentElement.scrollLeft || 0;
    var sy = window.scrollY || document.documentElement.scrollTop || 0;
    return {
      left: r.left + sx,
      right: r.right + sx,
      top: r.top + sy,
      bottom: r.bottom + sy,
      cx: (r.left + r.right) / 2 + sx,
      cy: (r.top + r.bottom) / 2 + sy
    };
  }

  function ports(aNode, bNode) {
    var a = rect(aNode), b = rect(bNode);
    var dx = b.cx - a.cx, dy = b.cy - a.cy;
    if (Math.abs(dx) >= Math.abs(dy)) {
      return {x1: dx >= 0 ? a.right : a.left, y1: a.cy, x2: dx >= 0 ? b.left : b.right, y2: b.cy, horizontal: true};
    }
    return {x1: a.cx, y1: dy >= 0 ? a.bottom : a.top, x2: b.cx, y2: dy >= 0 ? b.top : b.bottom, horizontal: false};
  }

  function route(p, type) {
    if (type === "association" || type === "dependency" || type === "generalization") {
      return "M " + p.x1 + " " + p.y1 + " L " + p.x2 + " " + p.y2;
    }
    if (p.horizontal) {
      var x = (p.x1 + p.x2) / 2;
      return "M " + p.x1 + " " + p.y1 + " H " + x + " V " + p.y2 + " H " + p.x2;
    }
    var y = (p.y1 + p.y2) / 2;
    return "M " + p.x1 + " " + p.y1 + " V " + y + " H " + p.x2 + " V " + p.y2;
  }

  function isClassFrame(frame) {
    var note = frame.querySelector(".uml-type-note");
    return !!note && /CLASS DIAGRAM/i.test(note.textContent || "");
  }

  function useSmartRouting(frame) {
    return isClassFrame(frame) || frame.getAttribute("data-routing") === "smart";
  }

  function mergedBands(boxes, axis) {
    var spans = boxes.map(function (box) {
      return axis === "x" ? {start:box.left, end:box.right} : {start:box.top, end:box.bottom};
    }).sort(function (a,b) { return a.start - b.start; });
    var out = [];
    spans.forEach(function (span) {
      var last = out[out.length - 1];
      if (!last || span.start > last.end + 2) out.push({start:span.start, end:span.end});
      else last.end = Math.max(last.end, span.end);
    });
    return out;
  }

  function lanes(boxes, axis, ordinal) {
    var bands = mergedBands(boxes, axis);
    if (!bands.length) return [];
    var offsetSeq = [0, -6, 6, -10, 10, -14, 14, -18, 18];
    var offset = offsetSeq[ordinal % offsetSeq.length];
    var out = [
      bands[0].start - 16 - (ordinal % 4) * 7,
      bands[bands.length - 1].end + 16 + (ordinal % 4) * 7
    ];
    for (var i = 0; i < bands.length - 1; i += 1) {
      var low = bands[i].end + 5;
      var high = bands[i + 1].start - 5;
      if (high >= low) out.push(Math.max(low, Math.min(high, (low + high) / 2 + offset)));
    }
    return out;
  }

  function edgePoint(r, side, ordinal, invert) {
    var fractions = [0.18, 0.82, 0.30, 0.70, 0.42, 0.58, 0.50, 0.24, 0.76, 0.36, 0.64];
    var f = fractions[ordinal % fractions.length];
    if (invert) f = 1 - f;
    if (side === "left") return {x:r.left, y:r.top + (r.bottom-r.top)*f};
    if (side === "right") return {x:r.right, y:r.top + (r.bottom-r.top)*f};
    if (side === "top") return {x:r.left + (r.right-r.left)*f, y:r.top};
    return {x:r.left + (r.right-r.left)*f, y:r.bottom};
  }

  function compact(points) {
    var out = [];
    points.forEach(function (p) {
      var last = out[out.length - 1];
      if (!last || Math.abs(last.x-p.x) > 0.5 || Math.abs(last.y-p.y) > 0.5) out.push(p);
    });
    for (var i = out.length - 2; i > 0; i -= 1) {
      var a=out[i-1], b=out[i], c=out[i+1];
      if ((Math.abs(a.x-b.x)<0.5 && Math.abs(b.x-c.x)<0.5) || (Math.abs(a.y-b.y)<0.5 && Math.abs(b.y-c.y)<0.5)) out.splice(i,1);
    }
    return out;
  }

  function pathData(points) {
    if (!points.length) return "";
    var d = "M " + points[0].x + " " + points[0].y;
    for (var i=1;i<points.length;i+=1) d += " L " + points[i].x + " " + points[i].y;
    return d;
  }

  function segmentHitsRect(a, b, r) {
    var pad = 2;
    if (Math.abs(a.y-b.y) < 0.5) {
      var loX=Math.min(a.x,b.x), hiX=Math.max(a.x,b.x);
      return a.y > r.top+pad && a.y < r.bottom-pad && hiX > r.left+pad && loX < r.right-pad;
    }
    if (Math.abs(a.x-b.x) < 0.5) {
      var loY=Math.min(a.y,b.y), hiY=Math.max(a.y,b.y);
      return a.x > r.left+pad && a.x < r.right-pad && hiY > r.top+pad && loY < r.bottom-pad;
    }
    return true;
  }

  function routeConflict(a,b,c,d) {
    var ah=Math.abs(a.y-b.y)<0.5, ch=Math.abs(c.y-d.y)<0.5;
    if (ah && ch && Math.abs(a.y-c.y)<0.5) {
      return Math.min(Math.max(a.x,b.x),Math.max(c.x,d.x))-Math.max(Math.min(a.x,b.x),Math.min(c.x,d.x)) > 1 ? 20000 : 0;
    }
    if (!ah && !ch && Math.abs(a.x-c.x)<0.5) {
      return Math.min(Math.max(a.y,b.y),Math.max(c.y,d.y))-Math.max(Math.min(a.y,b.y),Math.min(c.y,d.y)) > 1 ? 900 : 0;
    }
    if (ah !== ch) {
      var h1=ah?a:c, h2=ah?b:d, v1=ah?c:a, v2=ah?d:b;
      var crossX=v1.x, crossY=h1.y;
      if (crossX>Math.min(h1.x,h2.x)+1 && crossX<Math.max(h1.x,h2.x)-1 && crossY>Math.min(v1.y,v2.y)+1 && crossY<Math.max(v1.y,v2.y)-1) return 20000;
    }
    return 0;
  }

  function exitPenalty(side, start, next) {
    if (side==="left" && next.x>start.x+0.5) return 50000;
    if (side==="right" && next.x<start.x-0.5) return 50000;
    if (side==="top" && next.y>start.y+0.5) return 50000;
    if (side==="bottom" && next.y<start.y-0.5) return 50000;
    return 0;
  }

  function enterPenalty(side, prev, end) {
    if (side==="left" && prev.x>end.x+0.5) return 50000;
    if (side==="right" && prev.x<end.x-0.5) return 50000;
    if (side==="top" && prev.y>end.y+0.5) return 50000;
    if (side==="bottom" && prev.y<end.y-0.5) return 50000;
    return 0;
  }

  function classRoute(frame, aNode, bNode, ordinal, usedRoutes) {
    var a=rect(aNode), b=rect(bNode);
    var nodeEls=Array.from(frame.querySelectorAll("[data-node]"));
    var boxes=nodeEls.map(function(n){var r=rect(n);r.node=n;return r;});
    var guardEls=Array.from(frame.querySelectorAll("h1,.sub,.diagram-caption,.foot,.uml-type-note"));
    var guardBoxes=guardEls.map(function(n){var r=rect(n);r.node=n;return r;});
    var routeBoxes=boxes.concat(guardBoxes);
    var sameRow=Math.abs(a.cy-b.cy)<4;
    var minTop=Math.min.apply(null,boxes.map(function(x){return x.top;}));
    var maxBottom=Math.max.apply(null,boxes.map(function(x){return x.bottom;}));
    var preferTop=((a.cy+b.cy)/2)<=(minTop+maxBottom)/2;
    var candidates=[], xLanes=lanes(boxes,"x",ordinal), yLanes=lanes(routeBoxes,"y",ordinal);
    var direct=ports(aNode,bNode);
    if (Math.abs(direct.y1-direct.y2)<0.5 && !isClassFrame(frame)) {
      candidates.push({
        sSide: direct.x2>=direct.x1 ? "right" : "left",
        tSide: direct.x2>=direct.x1 ? "left" : "right",
        points:[{x:direct.x1,y:direct.y1},{x:direct.x2,y:direct.y2}]
      });
    } else if (Math.abs(direct.x1-direct.x2)<0.5) {
      candidates.push({
        sSide: direct.y2>=direct.y1 ? "bottom" : "top",
        tSide: direct.y2>=direct.y1 ? "top" : "bottom",
        points:[{x:direct.x1,y:direct.y1},{x:direct.x2,y:direct.y2}]
      });
    }
    ["left","right"].forEach(function(sa){
      ["left","right"].forEach(function(sb){
        var s=edgePoint(a,sa,ordinal,false), t=edgePoint(b,sb,ordinal,true);
        xLanes.forEach(function(x){candidates.push({sSide:sa,tSide:sb,points:compact([s,{x:x,y:s.y},{x:x,y:t.y},t])});});
      });
    });
    ["top","bottom"].forEach(function(sa){
      ["top","bottom"].forEach(function(sb){
        var s=edgePoint(a,sa,ordinal,false), t=edgePoint(b,sb,ordinal,true);
        yLanes.forEach(function(y){candidates.push({sSide:sa,tSide:sb,points:compact([s,{x:s.x,y:y},{x:t.x,y:y},t])});});
      });
    });
    ["left","right"].forEach(function(sa){
      ["top","bottom"].forEach(function(sb){
        var s=edgePoint(a,sa,ordinal,false), t=edgePoint(b,sb,ordinal,true);
        xLanes.forEach(function(x){yLanes.forEach(function(y){
          candidates.push({sSide:sa,tSide:sb,points:compact([s,{x:x,y:s.y},{x:x,y:y},{x:t.x,y:y},t])});
        });});
      });
    });
    ["top","bottom"].forEach(function(sa){
      ["left","right"].forEach(function(sb){
        var s=edgePoint(a,sa,ordinal,false), t=edgePoint(b,sb,ordinal,true);
        yLanes.forEach(function(y){xLanes.forEach(function(x){
          candidates.push({sSide:sa,tSide:sb,points:compact([s,{x:s.x,y:y},{x:x,y:y},{x:x,y:t.y},t])});
        });});
      });
    });
    candidates.forEach(function(c){
      var score=(c.points.length-2)*18;
      score += exitPenalty(c.sSide,c.points[0],c.points[1]);
      score += enterPenalty(c.tSide,c.points[c.points.length-2],c.points[c.points.length-1]);
      for(var i=0;i<c.points.length-1;i+=1){
        var p=c.points[i],q=c.points[i+1];
        score += Math.abs(p.x-q.x)+Math.abs(p.y-q.y);
        routeBoxes.forEach(function(box){var sourceOnly=box.node===aNode&&i===0;var targetOnly=box.node===bNode&&i===c.points.length-2;if(!sourceOnly&&!targetOnly&&segmentHitsRect(p,q,box))score+=1000000;});
        usedRoutes.forEach(function(routePts){for(var j=0;j<routePts.length-1;j+=1)score+=routeConflict(p,q,routePts[j],routePts[j+1]);});
      }
      if (sameRow && c.points.length > 2) {
        var ys=c.points.map(function(p){return p.y;});
        var escaped=preferTop ? Math.min.apply(null,ys)<Math.min(a.top,b.top)-4 : Math.max.apply(null,ys)>Math.max(a.bottom,b.bottom)+4;
        if (!escaped) score+=250000;
      }
      c.score=score;
    });
    candidates.sort(function(x,y){return x.score-y.score;});
    var best=candidates[0];
    return best ? {d:pathData(best.points),points:best.points} : {d:route(ports(aNode,bNode),"association"),points:[]};
  }

  function plannedOrderCost(frame, rows, resolve) {
    var used=[], total=0;
    rows.forEach(function(row,ordinal){
      var a=resolve(row.from), b=resolve(row.to);
      if (!a || !b) { total+=1000000; return; }
      var routed=classRoute(frame,a,b,ordinal,used);
      routed.points.forEach(function(p,pi){
        if (pi>=routed.points.length-1) return;
        used.forEach(function(prior){for(var j=0;j<prior.length-1;j+=1) total+=routeConflict(p,routed.points[pi+1],prior[j],prior[j+1]);});
      });
      used.push(routed.points);
    });
    return total;
  }

  function optimizeClassRows(frame, rows, resolve) {
    if (!useSmartRouting(frame) || rows.length<3 || rows.length>12) return rows;
    var best=rows.slice(), bestCost=plannedOrderCost(frame,best,resolve), improved=true, pass=0;
    while (improved && pass<3 && bestCost>0) {
      improved=false; pass+=1;
      for (var i=0;i<best.length-1;i+=1) {
        for (var j=i+1;j<best.length;j+=1) {
          var candidate=best.slice(), tmp=candidate[i]; candidate[i]=candidate[j]; candidate[j]=tmp;
          var cost=plannedOrderCost(frame,candidate,resolve);
          if (cost<bestCost) { best=candidate; bestCost=cost; improved=true; }
        }
      }
    }
    return best;
  }

  function marker(defs, id, filled) {
    var m = el("marker", {id:id, viewBox:"0 0 10 10", refX:"9", refY:"5", markerWidth:"7", markerHeight:"7", orient:"auto", markerUnits:"strokeWidth"});
    var attrs = filled
      ? {d:"M 0 0 L 10 5 L 0 10 z", fill:"#000", stroke:"#000", "stroke-width":"1"}
      : {d:"M 1 1 L 9 5 L 1 9", fill:"none", stroke:"#000", "stroke-width":"1.4", "stroke-linecap":"round", "stroke-linejoin":"round"};
    m.appendChild(el("path", attrs));
    defs.appendChild(m);
  }

  function key(node) {
    if (!node.__omConnectorId) node.__omConnectorId = "n" + Math.random().toString(36).slice(2);
    return node.__omConnectorId;
  }

  function drawFrame(frame, ordinal, svg) {
    var defs = el("defs");
    var base = "omrel-" + ordinal;
    marker(defs, base + "-open", false);
    marker(defs, base + "-filled", true);
    svg.appendChild(defs);
    var seen = Object.create(null), count = 0, usedRoutes = [];

    function byId(id) {
      return Array.from(frame.querySelectorAll("[data-node]")).find(function (node) {
        return node.getAttribute("data-node") === id;
      });
    }

    function connect(a, b, type, label, forcedY) {
      if (!a || !b || a === b) return;
      var identity = type + "|" + key(a) + "|" + key(b) + "|" + (label || "");
      if (seen[identity]) return;
      seen[identity] = true;
      var p = ports(a, b);
      if (forcedY != null) {
        var ar = rect(a), br = rect(b);
        p = {x1:ar.cx, y1:forcedY, x2:br.cx, y2:forcedY, horizontal:true};
      }
      var markerId = type === "flow-relation" ? base + "-filled" : base + "-open";
      var routed = useSmartRouting(frame) && forcedY == null ? classRoute(frame, a, b, count, usedRoutes) : {d:route(p, type), points:[]};
      if (routed.points && routed.points.length) usedRoutes.push(routed.points);
      var attrs = {d:routed.d, "class":type};
      if (type !== "association") attrs["marker-end"] = "url(#" + markerId + ")";
      var path = el("path", attrs);
      svg.appendChild(path);
      if (label) {
        var text = el("text", {"class":"sequence-label", x:String(Math.min(p.x1,p.x2)+8), y:String(p.y1-6)});
        text.textContent = label;
        svg.appendChild(text);
      }
      count += 1;
    }

    var explicit = false;
    var spec = frame.getAttribute("data-relations");
    if (spec) {
      explicit = true;
      var relationRows=[];
      spec.split(";").forEach(function (row) {
        var match = row.trim().match(/^([^>]+)>([^:]+):([^:]+)(?::(.*))?$/);
        if (match) relationRows.push({from:match[1],to:match[2],type:match[3],label:match[4] || ""});
      });
      relationRows=optimizeClassRows(frame,relationRows,byId);
      relationRows.forEach(function (row) { connect(byId(row.from),byId(row.to),row.type,row.label); });
    }

    var messages = Array.from(frame.querySelectorAll(".sequence-message"));
    if (messages.length) {
      explicit = true;
      messages.forEach(function (message) {
        var r = rect(message);
        connect(
          byId(message.getAttribute("data-from")),
          byId(message.getAttribute("data-to")),
          message.getAttribute("data-kind") === "return" ? "dependency" : "flow-relation",
          message.textContent.trim(),
          r.cy
        );
      });
    }

    if (!explicit) {
      frame.querySelectorAll(".cols3").forEach(function (grid) {
        var stacks = Array.from(grid.children).filter(function (item) { return item.classList.contains("stack"); });
        if (stacks.length < 3) return;
        var actors = Array.from(stacks[0].querySelectorAll(":scope > .actor"));
        var useCases = Array.from(stacks[1].querySelectorAll(":scope > .uc"));
        var objects = Array.from(stacks[2].querySelectorAll(":scope > .io"));
        if (!actors.length || !useCases.length) return;
        actors.forEach(function (actor, index) { connect(actor, useCases[Math.min(index, useCases.length - 1)], "association"); });
        for (var i = actors.length; i < useCases.length; i += 1) connect(actors[actors.length - 1], useCases[i], "association");
        objects.forEach(function (object, index) {
          var useCase = useCases[Math.min(index, useCases.length - 1)];
          var inbound = object.textContent.trim().toUpperCase().indexOf("[IN]") === 0;
          connect(inbound ? object : useCase, inbound ? useCase : object, "dependency");
        });
      });
      frame.querySelectorAll(".flow,.lineage,.lane-body").forEach(function (container) {
        var nodes = Array.from(container.children).filter(function (item) {
          return item.matches(".node,.component,.io,.chip,.classbox,.boundary,.diagram-node,.activity-node,.state-node,.deployment-node,.package-node,.object-node");
        });
        for (var i = 0; i < nodes.length - 1; i += 1) connect(nodes[i], nodes[i + 1], "flow-relation");
      });
      frame.querySelectorAll(".cols2").forEach(function (grid) {
        var nodes = Array.from(grid.children);
        for (var i = 0; i < nodes.length - 1; i += 1) connect(nodes[i], nodes[i + 1], "dependency");
      });
      var classes = Array.from(frame.querySelectorAll(".classbox")).filter(function (item) { return !item.closest(".flow,.lineage"); });
      if (classes.length > 1 && !frame.querySelector(".cols2")) {
        for (var c = 1; c < classes.length; c += 1) connect(classes[0], classes[c], "association");
      }
    }
    frame.setAttribute("data-connector-count", String(count));
  }

  function draw(root) {
    var svg = resetOverlay();
    Array.from((root || document).querySelectorAll(".frame")).forEach(function (frame, index) {
      drawFrame(frame, index, svg);
    });
    document.body.classList.add("connectors-ready");
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      draw(document);
    });
  }

  window.OpenmindArchitectureConnectors = {draw:draw, schedule:schedule};
  window.addEventListener("resize", schedule);
  window.addEventListener("scroll", schedule, {passive:true});
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(schedule, 60); });
  } else {
    setTimeout(schedule, 60);
  }
}());

