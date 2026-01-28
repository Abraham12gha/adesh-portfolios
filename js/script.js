fetch("json/project.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("works-container");

    data.categories.forEach(category => {
      // Section Title
      container.innerHTML += `
        <h3 style="margin:20px 30px;">${category.title}</h3>
        <div class="row folio-entries" id="${category.title.replace(/\s/g,'')}"></div>
      `;

      const row = document.getElementById(category.title.replace(/\s/g,''));

      category.projects.forEach((project, index) => {
        row.innerHTML += `
          <div class="column entry">
            <a href="${project.image}" 
               class="entry__link glightbox"
               data-glightbox="title: ${project.title}; description: .desc-${project.title.replace(/\s/g,'')}">

              <div class="entry__thumb">
                <img src="${project.thumb}" alt="${project.title}">
              </div>

              <div class="entry__info">
                <h4 class="entry__title">${project.title}</h4>
                <div class="entry__cat">${project.category}</div>
              </div>
            </a>

            <div class="glightbox-desc desc-${project.title.replace(/\s/g,'')}">
              <p>
                ${project.description}
                <a href="${project.link}" target="_blank">Project Link</a>
              </p>
            </div>
          </div>
        `;
      });
    });

    // Re-initialize GLightbox AFTER content loads
    GLightbox({ selector: '.glightbox' });
  })
  .catch(err => console.error("Projects load error:", err));
