function loadProjects(listEl, jsonUrl) {
  if (!listEl) return;

  fetch(jsonUrl)
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (data) {
      var projects = (data && data.projects) || [];
      if (!projects.length) {
        listEl.textContent = "No projects listed yet.";
        return;
      }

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
      listEl.textContent = "Could not load the project list.";
    });
}
