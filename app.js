(function () {
  var data = (window.AI_CREATORS || []).slice().sort(function (a, b) {
    return a.name.localeCompare(b.name);
  });
  var tbody = document.querySelector("#creators tbody");
  var q = document.getElementById("q");
  var kind = document.getElementById("kind");
  var origin = document.getElementById("origin");
  var niche = document.getElementById("niche");
  var reset = document.getElementById("reset");
  var count = document.getElementById("count");
  var empty = document.getElementById("empty");

  function fillSelect(sel, key) {
    var vals = [];
    data.forEach(function (d) { if (vals.indexOf(d[key]) === -1) vals.push(d[key]); });
    vals.sort().forEach(function (v) {
      var o = document.createElement("option");
      o.value = v; o.textContent = v;
      sel.appendChild(o);
    });
  }
  fillSelect(kind, "kind");
  fillSelect(origin, "origin");
  fillSelect(niche, "niche");

  function cell(label, content) {
    var td = document.createElement("td");
    td.setAttribute("data-label", label);
    if (typeof content === "string") td.textContent = content;
    else td.appendChild(content);
    return td;
  }
  function link(href, text, cls) {
    var a = document.createElement("a");
    a.href = href; a.textContent = text;
    a.rel = "noopener noreferrer"; a.target = "_blank";
    if (cls) a.className = cls;
    return a;
  }

  function render() {
    var term = q.value.trim().toLowerCase();
    var rows = data.filter(function (d) {
      if (kind.value && d.kind !== kind.value) return false;
      if (origin.value && d.origin !== origin.value) return false;
      if (niche.value && d.niche !== niche.value) return false;
      if (!term) return true;
      var hay = [d.name, d.handle, "@" + d.handle, d.kind, d.niche, d.origin, d.creator, d.disclosure].join(" ").toLowerCase();
      return term.split(/\s+/).every(function (t) { return hay.indexOf(t) !== -1; });
    });

    tbody.textContent = "";
    rows.forEach(function (d) {
      var tr = document.createElement("tr");
      var name = document.createElement("strong");
      name.textContent = d.name;
      tr.appendChild(cell("Creator", name));
      tr.appendChild(cell("Instagram", link("https://www.instagram.com/" + encodeURIComponent(d.handle) + "/", "@" + d.handle, "handle")));
      var tag = document.createElement("span");
      tag.className = "tag"; tag.textContent = d.kind;
      tag.classList.add(d.kind === "Human (confirmed)" ? "tag-human" : "tag-ai");
      tr.appendChild(cell("Type", tag));
      tr.appendChild(cell("Country", d.origin));
      tr.appendChild(cell("Niche", d.niche || ""));
      tr.appendChild(cell("Made by / known for", d.creator));
      tr.appendChild(cell("Confirmed", d.disclosure));
      var ul = document.createElement("ul");
      d.sources.forEach(function (s) {
        var li = document.createElement("li");
        li.appendChild(link(s.url, s.label));
        ul.appendChild(li);
      });
      tr.appendChild(cell("Sources", ul));
      tbody.appendChild(tr);
    });

    var humans = rows.filter(function (d) { return d.kind === "Human (confirmed)"; }).length;
    count.textContent = rows.length + " of " + data.length + " accounts shown (" + (rows.length - humans) + " AI or virtual, " + humans + " confirmed human)";
    empty.hidden = rows.length !== 0;
  }

  [q, kind, niche, origin].forEach(function (el) {
    el.addEventListener("input", render);
    el.addEventListener("change", render);
  });
  reset.addEventListener("click", function () {
    q.value = ""; kind.value = ""; niche.value = ""; origin.value = "";
    render(); q.focus();
  });
  render();
})();
