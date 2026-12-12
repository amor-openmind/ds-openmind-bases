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
    var seen = Object.create(null), count = 0;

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
      var attrs = {d:route(p, type), "class":type};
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
      spec.split(";").forEach(function (row) {
        var match = row.trim().match(/^([^>]+)>([^:]+):([^:]+)(?::(.*))?$/);
        if (match) connect(byId(match[1]), byId(match[2]), match[3], match[4] || "");
      });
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
