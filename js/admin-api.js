/* AJAX admin layer: all admin data is loaded/saved through PHP JSON APIs. */
"use strict";

const API = {
  projects: "../api/projects.php",
  categories: "../api/categories.php",
  clients: "../api/clients.php",
  videos: "../api/videos.php",
  links: "../api/social-links.php",
  dashboard: "../api/dashboard.php",
  profile: "../api/profile.php",
  settings: "../api/settings.php",
  auth: "../api/auth.php"
};

async function apiFetch(url, options = {}) {
  const response = await fetch(url, {
    credentials: "same-origin",
    ...options,
    headers: {
      Accept: "application/json",
      ...(options.headers || {})
    }
  });
  let data = {};
  try { data = await response.json(); } catch (_) {}
  if (!response.ok || data.success === false) {
    if (response.status === 401) window.location.href = "../index.html?login=error";
    throw new Error(data.message || "Request failed.");
  }
  return data;
}

const esc = (v) => String(v ?? "").replace(/[&<>"']/g, c => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
}[c]));

function imgPath(path, fallback="../assets/logo/logo.png") {
  return path ? "../" + String(path).replace(/^\/+/, "") : fallback;
}

function openAdminDrawer(id) {
  const d=document.getElementById(id);
  if(!d)return;
  d.classList.add("is-open"); d.setAttribute("aria-hidden","false");
  document.body.classList.add("drawer-open");
}
function closeAdminDrawer(id) {
  const d=document.getElementById(id);
  if(!d)return;
  d.classList.remove("is-open"); d.setAttribute("aria-hidden","true");
  if(!document.querySelector(".admin-drawer.is-open")) document.body.classList.remove("drawer-open");
}
function setField(form,name,value="") {
  const el=form.elements[name]; if(el) el.value=value ?? "";
}
function resetDrawer(form, titleId, title, saveId, saveText) {
  form.reset(); setField(form,"id","");
  document.getElementById(titleId)?.replaceChildren(document.createTextNode(title));
  document.getElementById(saveId)?.replaceChildren(document.createTextNode(saveText));
}
function showImage(inputSelector, imgSelector) {
  const input=document.querySelector(inputSelector), img=document.querySelector(imgSelector);
  if(!input||!img)return;
  input.addEventListener("change",()=>{const f=input.files?.[0];if(f){img.src=URL.createObjectURL(f);img.classList.remove("is-hidden");}});
}
async function submitForm(form, url, successMessage, onDone) {
  const button=form.querySelector('button[type="submit"]');
  const old=button?.innerHTML;
  if(button){button.disabled=true;button.textContent="Saving...";}
  try {
    const data=await apiFetch(url,{method:"POST",body:new FormData(form)});
    alert(data.message || successMessage);
    onDone?.(data);
  } catch(e){ alert(e.message); }
  finally { if(button){button.disabled=false;button.innerHTML=old || "Save";} }
}

/* Dashboard */
async function loadDashboard(){
  if(!document.getElementById("statProjects"))return;
  try{
    const d=await apiFetch(API.dashboard);
    document.getElementById("statProjects").textContent=d.stats.projects;
    document.getElementById("statVideos").textContent=d.stats.videos;
    document.getElementById("statClients").textContent=d.stats.clients;
    document.getElementById("statLinks").textContent=d.stats.social_links;
  }catch(e){console.error(e);}
}

/* Projects */
let projectData=[];
// async function loadCategories(selected=""){
//   const select=document.getElementById("projectCategory"); if(!select)return;
//   try{
//     const d=await apiFetch(API.categories);
//     select.innerHTML='<option value="">Select category</option>'+
//       d.categories.filter(c=>c!=="Other").map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join("")+
//       '<option value="Other">Other</option>';
//     select.value=selected && [...select.options].some(o=>o.value===selected) ? selected : (selected ? "Other" : "");
//     select.dispatchEvent(new Event("change"));
//   }catch(e){select.innerHTML='<option value="">Unable to load categories</option>';}
// }
// function projectRow(p){
//   const image=imgPath(p.image);
//   return `<tr data-search-row>
//     <td><div class="table-project"><img src="${esc(image)}" alt="${esc(p.title)}"><div><strong>${esc(p.title)}</strong>${p.second_name?`<span>${esc(p.second_name)}</span>`:""}</div></div></td>
    
//     <td>
//         ${esc(project.category_name || "")}
//     </td>

//     <td>
//         ${esc(project.subcategory_name || "")}
//     </td>
//     <td><span class="status-badge ${p.status==="active"?"active":"inactive"}">${esc(p.status[0].toUpperCase()+p.status.slice(1))}</span></td>
//     <td>${esc(p.created_at ? new Date(p.created_at.replace(" ","T")).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}) : "-")}</td>
//     <td><div class="table-actions"><button type="button" class="table-action edit" data-edit-project="${p.id}" title="Edit"><span class="material-symbols-rounded">edit</span></button><button type="button" class="table-action delete" data-delete-project="${p.id}" title="Delete"><span class="material-symbols-rounded">delete</span></button></div></td>
//   </tr>`;
// }
function projectRow(p) {

  const image = imgPath(p.image);

  return `
    <tr data-search-row>

      <td>
        <div class="table-project">

          <img
            src="${esc(image)}"
            alt="${esc(p.title)}"
          >

          <div>
            <strong>
              ${esc(p.title)}
            </strong>

            ${
              p.second_name
                ? `<span>${esc(p.second_name)}</span>`
                : ""
            }
          </div>

        </div>
      </td>


      <td>
        ${esc(p.category_name || "")}
      </td>


      <td>
        ${esc(p.subcategory_name || "")}
      </td>


      <td>
        <span
          class="status-badge ${
            p.status === "active"
              ? "active"
              : "inactive"
          }"
        >
          ${esc(
            p.status
              ? p.status.charAt(0).toUpperCase() +
                p.status.slice(1)
              : ""
          )}
        </span>
      </td>


      <td>
        ${
          p.created_at
            ? new Date(
                p.created_at.replace(" ", "T")
              ).toLocaleDateString(
                "en-GB",
                {
                  day: "2-digit",
                  month: "short",
                  year: "numeric"
                }
              )
            : "-"
        }
      </td>


      <td>
        <div class="table-actions">

          <button
            type="button"
            class="table-action edit"
            data-edit-project="${p.id}"
            title="Edit"
          >
            <span class="material-symbols-rounded">
              edit
            </span>
          </button>


          <button
            type="button"
            class="table-action delete"
            data-delete-project="${p.id}"
            title="Delete"
          >
            <span class="material-symbols-rounded">
              delete
            </span>
          </button>

        </div>
      </td>

    </tr>
  `;
}
async function loadProjects(){
  const rows=document.getElementById("projectsRows");if(!rows)return;
  try{const d=await apiFetch(API.projects);projectData=d.projects;document.getElementById("projectsCount").textContent=`${projectData.length} project${projectData.length===1?"":"s"}`;rows.innerHTML=projectData.length?projectData.map(projectRow).join(""):`<tr><td colspan="6"><div class="empty-state"><span class="material-symbols-rounded empty-icon">collections</span><h3>No projects yet</h3><p>Click Add Project to create your first Portfolio card.</p></div></td></tr>`;
  }catch(e){rows.innerHTML=`<tr><td colspan="6"><div class="empty-state"><p>${esc(e.message)}</p></div></td></tr>`;}
}
// function fillProject(p){
//   const f=document.getElementById("projectForm");if(!f)return;
//   setField(f,"id",p.id);setField(f,"title",p.title);setField(f,"second_name",p.second_name);setField(f,"description",p.description);setField(f,"project_url",p.project_url);setField(f,"sort_order",p.sort_order);setField(f,"status",p.status);
//   loadCategories(p.category).then(()=>{const sel=f.elements.category; if(sel.value!=="Other")f.elements.other_category.value=""; else f.elements.other_category.value=p.category;});
//   const img=document.getElementById("projectImagePreview");if(img){img.src=imgPath(p.image);img.classList.remove("is-hidden");}
//   document.getElementById("projectDrawerTitle").textContent="Edit Project";document.getElementById("projectSaveText").textContent="Update Project";openAdminDrawer("projectModal");
// }
function fillProject(p) {

    const form =
        document.getElementById("projectForm");

    if (!form) return;


    /*
     * Basic fields
     */

    setField(form, "id", p.id);
    setField(form, "title", p.title || "");
    setField(form, "second_name", p.second_name || "");
    setField(form, "description", p.description || "");
    setField(form, "project_url", p.project_url || "");
    setField(form, "sort_order", p.sort_order ?? 0);
    setField(form, "status", p.status || "active");


    /*
     * Category
     */

    const categorySelect =
        document.getElementById("projectCategory");

    const subcategorySelect =
        document.getElementById("projectSubcategory");

    const otherWrapper =
        document.getElementById("projectOtherSubcategory");

    const otherInput =
        document.getElementById("projectOtherSubcategoryInput");


    if (categorySelect) {

        categorySelect.value =
            p.category_type || "";

        categorySelect.dispatchEvent(
            new Event("change")
        );

    }


    /*
     * Give the category change handler
     * time to populate the subcategories.
     */

    setTimeout(() => {

        if (!subcategorySelect) return;


        const savedSubcategory =
            String(
                p.subcategory_name || ""
            ).trim();


        const option =
            [...subcategorySelect.options]
                .find(
                    item =>
                        item.value.toLowerCase() ===
                        savedSubcategory.toLowerCase()
                );


        if (option) {

            subcategorySelect.value =
                option.value;

            otherWrapper?.classList.add(
                "is-collapsed"
            );

            if (otherInput) {

                otherInput.value = "";

                otherInput.required = false;

            }

        } else if (savedSubcategory) {

            subcategorySelect.value = "Other";

            otherWrapper?.classList.remove(
                "is-collapsed"
            );

            if (otherInput) {

                otherInput.value =
                    savedSubcategory;

                otherInput.required = true;

            }

        }

    }, 50);


    /*
     * Existing image
     */

    const preview =
        document.getElementById(
            "projectImagePreview"
        );


    if (preview) {

        if (p.image) {

            preview.src =
                imgPath(p.image);

            preview.classList.remove(
                "is-hidden"
            );

        } else {

            preview.src = "";

            preview.classList.add(
                "is-hidden"
            );

        }

    }


    /*
     * Drawer title
     */

    const drawerTitle =
        document.getElementById(
            "projectDrawerTitle"
        );

    const saveText =
        document.getElementById(
            "projectSaveText"
        );


    if (drawerTitle) {

        drawerTitle.textContent =
            "Edit Project";

    }


    if (saveText) {

        saveText.textContent =
            "Update Project";

    }


    openAdminDrawer(
        "projectModal"
    );

}
// async function initProjects(){
//   const form=document.getElementById("projectForm");if(!form)return;
//   await loadCategories();await loadProjects();
//   document.getElementById("projectsRows").addEventListener("click",e=>{
//     const edit=e.target.closest("[data-edit-project]"),del=e.target.closest("[data-delete-project]");
//     if(edit){const p=projectData.find(x=>x.id==edit.dataset.editProject);if(p)fillProject(p);}
//     if(del && confirm("Delete this project?")) apiFetch(`${API.projects}?id=${encodeURIComponent(del.dataset.deleteProject)}`,{method:"DELETE"}).then(()=>loadProjects()).catch(x=>alert(x.message));
//   });
//   form.addEventListener("submit",async e=>{e.preventDefault();await submitForm(form,API.projects,"",async()=>{closeAdminDrawer("projectModal");await loadProjects();});});
//   const cat=form.elements.category, other=document.getElementById("projectOtherCategory");
//   cat.addEventListener("change",()=>{const show=cat.value==="Other";other.classList.toggle("is-collapsed",!show);form.elements.other_category.required=show;});
//   showImage('input[name="image"]','#projectImagePreview');
//   if(new URLSearchParams(location.search).get("action")==="add"){resetDrawer(form,"projectDrawerTitle","Add Project","projectSaveText","Save Project");loadCategories();openAdminDrawer("projectModal");}
// }
async function initProjects() {

    const form = document.getElementById("projectForm");

    if (!form) return;

    const categorySelect =
        document.getElementById("projectCategory");

    const subcategorySelect =
        document.getElementById("projectSubcategory");

    const otherWrapper =
        document.getElementById("projectOtherSubcategory");

    const otherInput =
        document.getElementById("projectOtherSubcategoryInput");

    const rows =
        document.getElementById("projectsRows");


    /*
     * Load projects
     */
    await loadProjects();


    /*
     * CATEGORY / SUBCATEGORY
     */

    const industryOptions = [
        "Real Estate",
        "Education",
        "Health Care",
        "FMCG",
        "Architecture",
        "Manufacturing",
        "Hospitality",
        "Life Sciences"
    ];

    const workOptions = [
        "Ad Films",
        "Branding",
        "Graphic Design",
        "Print"
    ];


    function hideOtherSubcategory() {

        otherWrapper?.classList.add("is-collapsed");

        if (otherInput) {
            otherInput.required = false;
            otherInput.value = "";
        }

    }


    function showOtherSubcategory(value = "") {

        otherWrapper?.classList.remove("is-collapsed");

        if (otherInput) {
            otherInput.required = true;
            otherInput.value = value;
        }

    }


    function populateSubcategories(type, selectedValue = "") {

        if (!subcategorySelect) return;

        subcategorySelect.innerHTML = "";

        const first =
            document.createElement("option");

        first.value = "";
        first.textContent = "Select subcategory";

        subcategorySelect.appendChild(first);


        const options =
            type === "industry"
                ? industryOptions
                : workOptions;


        options.forEach(name => {

            const option =
                document.createElement("option");

            option.value = name;
            option.textContent = name;

            subcategorySelect.appendChild(option);

        });


        const other =
            document.createElement("option");

        other.value = "Other";
        other.textContent = "Other";

        subcategorySelect.appendChild(other);


        /*
         * Select existing value
         */
        if (selectedValue) {

            const found =
                [...subcategorySelect.options]
                    .find(
                        option =>
                            option.value.toLowerCase() ===
                            String(selectedValue)
                                .trim()
                                .toLowerCase()
                    );


            if (found) {

                subcategorySelect.value =
                    found.value;

                hideOtherSubcategory();

            } else {

                /*
                 * Custom subcategory
                 */
                subcategorySelect.value = "Other";

                showOtherSubcategory(
                    selectedValue
                );

            }

        } else {

            subcategorySelect.value = "";

            hideOtherSubcategory();

        }

    }


    categorySelect?.addEventListener(
        "change",
        () => {

            const type =
                categorySelect.value;

            if (!type) {

                subcategorySelect.innerHTML =
                    `<option value="">Select subcategory</option>`;

                hideOtherSubcategory();

                return;
            }

            populateSubcategories(type);

        }
    );


    subcategorySelect?.addEventListener(
        "change",
        () => {

            if (
                subcategorySelect.value === "Other"
            ) {

                showOtherSubcategory();

            } else {

                hideOtherSubcategory();

            }

        }
    );


    /*
     * EDIT / DELETE
     */

    rows?.addEventListener(
        "click",
        event => {

            const edit =
                event.target.closest(
                    "[data-edit-project]"
                );

            const del =
                event.target.closest(
                    "[data-delete-project]"
                );


            /*
             * EDIT
             */
            if (edit) {

                const project =
                    projectData.find(
                        item =>
                            String(item.id) ===
                            String(
                                edit.dataset.editProject
                            )
                    );


                if (project) {

                    fillProject(project);

                }

            }


            /*
             * DELETE
             */
            if (
                del &&
                confirm("Delete this project?")
            ) {

                apiFetch(
                    `${API.projects}?id=${encodeURIComponent(
                        del.dataset.deleteProject
                    )}`,
                    {
                        method: "DELETE"
                    }
                )
                .then(() => loadProjects())
                .catch(error =>
                    alert(error.message)
                );

            }

        }
    );


    /*
     * SAVE PROJECT
     */

    form.addEventListener(
        "submit",
        async event => {

            event.preventDefault();


            /*
             * IMPORTANT:
             * If Other is selected,
             * make sure the custom name
             * is sent as subcategory_id.
             */

            if (
                subcategorySelect &&
                subcategorySelect.value === "Other"
            ) {

                if (
                    !otherInput ||
                    !otherInput.value.trim()
                ) {

                    alert(
                        "Please enter the new subcategory."
                    );

                    otherInput?.focus();

                    return;

                }

            }


            await submitForm(
                form,
                API.projects,
                "Project saved successfully.",
                async () => {

                    closeAdminDrawer(
                        "projectModal"
                    );

                    await loadProjects();

                }
            );

        }
    );


    /*
     * ADD PROJECT BUTTON
     */

    document
        .querySelectorAll(
            "[data-open-project-modal]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    resetDrawer(
                        form,
                        "projectDrawerTitle",
                        "Add Project",
                        "projectSaveText",
                        "Save Project"
                    );


                    if (categorySelect) {

                        categorySelect.value = "";

                    }


                    if (subcategorySelect) {

                        subcategorySelect.innerHTML =
                            `<option value="">Select subcategory</option>`;

                    }


                    hideOtherSubcategory();


                    const imagePreview =
                        document.getElementById(
                            "projectImagePreview"
                        );


                    if (imagePreview) {

                        imagePreview.src = "";

                        imagePreview.classList.add(
                            "is-hidden"
                        );

                    }

                }
            );

        });


    /*
     * ADD ACTION FROM URL
     */

    if (
        new URLSearchParams(location.search)
            .get("action") === "add"
    ) {

        resetDrawer(
            form,
            "projectDrawerTitle",
            "Add Project",
            "projectSaveText",
            "Save Project"
        );


        if (categorySelect) {

            categorySelect.value = "";

        }


        if (subcategorySelect) {

            subcategorySelect.innerHTML =
                `<option value="">Select subcategory</option>`;

        }


        hideOtherSubcategory();


        openAdminDrawer("projectModal");

    }

}
/* Clients */
let clientData=[];
function clientRow(c){return `<tr data-search-row><td>${c.logo?`<img class="client-table-image" src="${esc(imgPath(c.logo))}" alt="${esc(c.name)}">`:`<div class="client-table-placeholder"><span class="material-symbols-rounded">person</span></div>`}</td><td><strong class="client-table-name">${esc(c.name)}</strong></td><td>${esc(c.website||"-")}</td><td><span class="status-badge ${c.status==="active"?"active":"inactive"}">${esc(c.status[0].toUpperCase()+c.status.slice(1))}</span></td><td><div class="table-actions"><button class="table-action edit" type="button" data-edit-client="${c.id}" title="Edit"><span class="material-symbols-rounded">edit</span></button><button class="table-action delete" type="button" data-delete-client="${c.id}" title="Delete"><span class="material-symbols-rounded">delete</span></button></div></td></tr>`;}
async function loadClients(){const rows=document.getElementById("clientsRows");if(!rows)return;try{const d=await apiFetch(API.clients);clientData=d.clients;document.getElementById("clientsCount").textContent=`${clientData.length} client${clientData.length===1?"":"s"}`;rows.innerHTML=clientData.length?clientData.map(clientRow).join(""):`<tr><td colspan=""><div class="empty-state"><span class="material-symbols-rounded empty-icon">groups</span><h3>No clients yet</h3><p>Add the first client name and image.</p></div></td></tr>`;}catch(e){rows.innerHTML=`<tr><td colspan="5"><div class="empty-state"><p>${esc(e.message)}</p></div></td></tr>`;}}
function fillClient(c){const f=document.getElementById("clientForm");setField(f,"id",c.id);setField(f,"name",c.name);setField(f,"website",c.website);setField(f,"sort_order",c.sort_order);setField(f,"status",c.status);const img=document.getElementById("clientImagePreview");img.src=imgPath(c.logo);img.classList.remove("is-hidden");document.getElementById("clientDrawerTitle").textContent="Edit Client";document.getElementById("clientSaveText").textContent="Update Client";openAdminDrawer("clientModal");}
async function initClients(){const f=document.getElementById("clientForm");if(!f)return;await loadClients();document.getElementById("clientsRows").addEventListener("click",e=>{const ed=e.target.closest("[data-edit-client]"),de=e.target.closest("[data-delete-client]");if(ed){const c=clientData.find(x=>x.id==ed.dataset.editClient);if(c)fillClient(c);}if(de&&confirm("Delete this client?"))apiFetch(`${API.clients}?id=${de.dataset.deleteClient}`,{method:"DELETE"}).then(loadClients).catch(x=>alert(x.message));});f.addEventListener("submit",async e=>{e.preventDefault();await submitForm(f,API.clients,"",async()=>{closeAdminDrawer("clientModal");await loadClients();});});showImage('input[name="logo"]','#clientImagePreview');if(new URLSearchParams(location.search).get("action")==="add"){resetDrawer(f,"clientDrawerTitle","Add Client","clientSaveText","Save Client");openAdminDrawer("clientModal");}}
/* Videos */
let videoData=[];
function videoRow(v){return `<tr data-search-row><td><div class="table-project">${v.thumbnail?`<img src="${esc(v.thumbnail)}" alt="${esc(v.title)}">`:""}<div><strong>${esc(v.title)}</strong></div></div></td><td><a class="admin-url" href="${esc(v.youtube_url)}" target="_blank" rel="noopener">${esc(v.youtube_url)}</a></td><td><div class="table-description">${esc(v.description||"—")}</div></td><td><span class="status-badge ${v.status==="active"?"active":"inactive"}">${esc(v.status[0].toUpperCase()+v.status.slice(1))}</span></td><td><div class="table-actions"><button type="button" class="table-action edit" data-edit-video="${v.id}"><span class="material-symbols-rounded">edit</span></button><button type="button" class="table-action delete" data-delete-video="${v.id}"><span class="material-symbols-rounded">delete</span></button></div></td></tr>`;}
async function loadVideos(){const rows=document.getElementById("videosRows");if(!rows)return;try{const d=await apiFetch(API.videos);videoData=d.videos;document.getElementById("videosCount").textContent=`${videoData.length} video${videoData.length===1?"":"s"}`;rows.innerHTML=videoData.length?videoData.map(videoRow).join(""):`<tr><td colspan="5"><div class="empty-state"><h3>No videos yet</h3><p>Add a YouTube URL and it will appear on the public Videos page.</p></div></td></tr>`;}catch(e){rows.innerHTML=`<tr><td colspan="5"><div class="empty-state"><p>${esc(e.message)}</p></div></td></tr>`;}}
function fillVideo(v){const f=document.getElementById("videoForm");setField(f,"id",v.id);setField(f,"title",v.title);setField(f,"youtube_url",v.youtube_url);setField(f,"description",v.description);setField(f,"sort_order",v.sort_order);setField(f,"status",v.status);const img=document.getElementById("videoThumbnailPreview");if(v.thumbnail){img.src=v.thumbnail;img.classList.remove("is-hidden");}document.getElementById("videoDrawerTitle").textContent="Edit Video";document.getElementById("videoSaveText").textContent="Update Video";openAdminDrawer("videoModal");}
async function initVideos(){const f=document.getElementById("videoForm");if(!f)return;await loadVideos();document.getElementById("videosRows").addEventListener("click",e=>{const ed=e.target.closest("[data-edit-video]"),de=e.target.closest("[data-delete-video]");if(ed){const v=videoData.find(x=>x.id==ed.dataset.editVideo);if(v)fillVideo(v);}if(de&&confirm("Delete this video?"))apiFetch(`${API.videos}?id=${de.dataset.deleteVideo}`,{method:"DELETE"}).then(loadVideos).catch(x=>alert(x.message));});f.addEventListener("submit",async e=>{e.preventDefault();await submitForm(f,API.videos,"",async()=>{closeAdminDrawer("videoModal");await loadVideos();});});f.elements.youtube_url?.addEventListener("input",()=>{});if(new URLSearchParams(location.search).get("action")==="add"){resetDrawer(f,"videoDrawerTitle","Add Video","videoSaveText","Save Video");openAdminDrawer("videoModal");}}
/* Links */
let linkData=[];
function linkRow(l){return `<tr data-search-row><td><strong>${esc(l.platform)}</strong></td><td><a class="admin-url" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.url)}</a></td><td><span class="status-badge ${l.status==="active"?"active":"inactive"}">${esc(l.status[0].toUpperCase()+l.status.slice(1))}</span></td><td><div class="table-actions"><button type="button" class="table-action edit" data-edit-link="${l.id}"><span class="material-symbols-rounded">edit</span></button><button type="button" class="table-action delete" data-delete-link="${l.id}"><span class="material-symbols-rounded">delete</span></button></div></td></tr>`;}
async function loadLinks(){const rows=document.getElementById("linksRows");if(!rows)return;try{const d=await apiFetch(API.links);linkData=d.links;document.getElementById("linksCount").textContent=`${linkData.length} link${linkData.length===1?"":"s"}`;rows.innerHTML=linkData.length?linkData.map(linkRow).join(""):`<tr><td colspan="4"><div class="empty-state"><h3>No links yet</h3><p>Add a social or custom link.</p></div></td></tr>`;}catch(e){rows.innerHTML=`<tr><td colspan="4"><div class="empty-state"><p>${esc(e.message)}</p></div></td></tr>`;}}
function fillLink(l){const f=document.getElementById("linkForm");setField(f,"id",l.id);setField(f,"platform",["Facebook","Instagram","LinkedIn","YouTube","Pinterest","Threads","Twitter / X","WhatsApp"].includes(l.platform)?l.platform:"Other");setField(f,"other_platform",["Facebook","Instagram","LinkedIn","YouTube","Pinterest","Threads","Twitter / X","WhatsApp"].includes(l.platform)?"":l.platform);setField(f,"url",l.url);setField(f,"sort_order",l.sort_order);setField(f,"status",l.status);f.elements.platform.dispatchEvent(new Event("change"));document.getElementById("linkDrawerTitle").textContent="Edit Link";document.getElementById("linkSaveText").textContent="Update Link";openAdminDrawer("linkModal");}
async function initLinks(){const f=document.getElementById("linkForm");if(!f)return;await loadLinks();document.getElementById("linksRows").addEventListener("click",e=>{const ed=e.target.closest("[data-edit-link]"),de=e.target.closest("[data-delete-link]");if(ed){const l=linkData.find(x=>x.id==ed.dataset.editLink);if(l)fillLink(l);}if(de&&confirm("Delete this link?"))apiFetch(`${API.links}?id=${de.dataset.deleteLink}`,{method:"DELETE"}).then(loadLinks).catch(x=>alert(x.message));});f.addEventListener("submit",async e=>{e.preventDefault();let obj=Object.fromEntries(new FormData(f).entries());if(obj.platform==="Other")obj.platform=obj.other_platform;delete obj.other_platform;try{await apiFetch(API.links,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(obj)});alert("Link saved successfully.");closeAdminDrawer("linkModal");await loadLinks();}catch(x){alert(x.message);}});f.elements.platform.addEventListener("change",()=>{const show=f.elements.platform.value==="Other";document.getElementById("linkOtherName").classList.toggle("is-collapsed",!show);f.elements.other_platform.required=show;});if(new URLSearchParams(location.search).get("action")==="add"){resetDrawer(f,"linkDrawerTitle","Add Link","linkSaveText","Save Link");openAdminDrawer("linkModal");}}
/* Profile */
async function initProfile(){const f=document.getElementById("profileForm");if(!f)return;try{const d=await apiFetch(API.profile);setField(f,"username",d.admin.username);setField(f,"email",d.admin.email);setField(f,"mobile",d.admin.mobile);document.getElementById("profileSummary").textContent=`${d.admin.username} · ${d.admin.email}`;document.getElementById("profileMobile").textContent=d.admin.mobile||"-";document.getElementById("adminLogoPreview").src=imgPath(d.logo,"../assets/logo/logo.png");document.getElementById("drawerLogoPreview").src=imgPath(d.logo,"../assets/logo/logo.png");}catch(e){console.error(e);}
f.addEventListener("submit",async e=>{e.preventDefault();await submitForm(f,API.profile,"",async()=>{closeAdminDrawer("profileModal");await initProfile();});});
const lf=document.getElementById("logoForm");lf?.addEventListener("submit",async e=>{e.preventDefault();await submitForm(lf,API.settings,"",async d=>{closeAdminDrawer("settingsModal");document.getElementById("adminLogoPreview").src=imgPath(d.logo);document.getElementById("drawerLogoPreview").src=imgPath(d.logo);});});
}
document.addEventListener("DOMContentLoaded",()=>{loadDashboard();initProjects();initClients();initVideos();initLinks();initProfile();});

document.addEventListener("click", async (event) => {
  const link = event.target.closest("[data-admin-logout]");
  if (!link) return;
  event.preventDefault();
  if (!confirm("Are you sure you want to logout?")) return;
  try {
    const d = await apiFetch(API.auth + "?action=logout", { method: "POST" });
    window.location.href = d.redirect || "../index.html";
  } catch (e) { alert(e.message); }
});


// <td><span class="category-badge">
//     ${esc(p.category)}
//     </span></td>