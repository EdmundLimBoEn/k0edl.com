function loadProjects(listEl, jsonUrl) {
  if (!listEl) return;

  fetch(jsonUrl)
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (data) {
      var projects = data && data.projects;
      if (!Array.isArray(projects) || !projects.length || !projects.every(function (p) {
        return p && typeof p === "object" &&
          ((typeof p.title === "string" && p.title.trim()) ||
           (typeof p.slug === "string" && p.slug.trim())) &&
          ["title", "slug", "page", "url", "description"].every(function (key) {
            return p[key] == null || typeof p[key] === "string";
          }) &&
          (p.external == null || typeof p.external === "boolean");
      })) return;

      var ul = document.createElement("ul");
      ul.className = "project-list";

      projects.forEach(function (p) {
        var li = document.createElement("li");
        var href = p.page || p.url || "";
        var title = p.title || p.slug || "Project";

        if (href) {
          var a = document.createElement("a");
          a.href = href;
          a.textContent = title;
          if (!p.page && p.external) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
          }
          li.appendChild(a);
        } else {
          li.appendChild(document.createTextNode(title));
        }

        if (p.description) {
          li.appendChild(document.createTextNode(" — " + p.description));
        }

        ul.appendChild(li);
      });

      listEl.replaceChildren(ul);
    })
    .catch(function () {
      // Keep the HTML list if the feed cannot be loaded.
    });
}
