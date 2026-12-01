function openCertificate(imageName) {
  const viewer = document.getElementById("imageViewer");
  const image = document.getElementById("certificateImage");

  if (!viewer || !image) return;

  image.src = imageName;
  viewer.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCertificate() {
  const viewer = document.getElementById("imageViewer");

  if (viewer) {
    viewer.classList.remove("active");
    document.body.style.overflow = "";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const certificateImage = document.getElementById("certificateImage");

  if (certificateImage) {
    certificateImage.addEventListener("click", function (event) {
      event.stopPropagation();
    });
  }

  // إعداد محرر المشاريع
  const editor = document.getElementById("codeEditor");
  const preview = document.getElementById("projectPreview");
  const runButton = document.getElementById("runProject");
  const resetButton = document.getElementById("resetProject");
  const filename = document.getElementById("editorFilename");
  const tabs = document.querySelectorAll(".project-tab");

  if (!editor || !preview || !runButton || !resetButton) return;

  const projects = {
    counter: {
      source: "source-counter",
      filename: "index.html",
      type: "html"
    },
    colors: {
      source: "source-colors",
      filename: "index.html",
      type: "html"
    },
    card: {
      source: "source-card",
      filename: "index.html",
      type: "html"
    },
    calculator: {
      source: "source-calculator",
      filename: "index.html",
      type: "html"
    },
    javascript: {
      source: "source-javascript",
      filename: "script.js",
      type: "javascript"
    }
  };

  let currentProject = "calculator";

  function getSource(projectId) {
    const project = projects[projectId];
    if (!project) return "";

    const source = document.getElementById(project.source);
    return source ? source.value.trim() : "";
  }

  function makeJavaScriptPreview(code) {
    const safeCode = JSON.stringify(code);

    return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>JavaScript Preview</title>
<style>
body{font-family:Arial,sans-serif;background:#fff;color:#171717;padding:18px;overflow-wrap:anywhere}
h3{color:#087f8c;margin-top:0}
#output{white-space:pre-wrap;line-height:1.8;overflow-wrap:anywhere}
.error{color:#c00;white-space:pre-wrap}
</style>
</head>
<body>
<h3>نتيجة تشغيل JavaScript</h3>
<pre id="output"></pre>
<script>
const output = document.getElementById("output");

function showMessage(type, args) {
  const line = document.createElement("div");
  if (type !== "log") line.className = "error";

  const values = Array.from(args).map(function(value) {
    if (typeof value === "object" && value !== null) {
      try { return JSON.stringify(value); }
      catch (error) { return String(value); }
    }
    return String(value);
  });

  line.textContent =
    (type === "error" ? "خطأ: " : type === "warn" ? "تحذير: " : "") +
    values.join(" ");

  output.appendChild(line);
}

console.log = function(...args) { showMessage("log", args); };
console.error = function(...args) { showMessage("error", args); };
console.warn = function(...args) { showMessage("warn", args); };

try {
  new Function(${safeCode})();
} catch (error) {
  showMessage("error", [error.name + ": " + error.message]);
}
<\/script>
</body>
</html>`;
  }

  function runCode() {
    const project = projects[currentProject];
    if (!project) return;

    if (project.type === "javascript") {
      preview.srcdoc = makeJavaScriptPreview(editor.value);
    } else {
      const html = editor.value.replace(/<\\\/script>/gi, "</script>");
      preview.srcdoc = html;
    }
  }

  function selectProject(projectId) {
    if (!projects[projectId]) return;

    currentProject = projectId;
    editor.value = getSource(projectId);

    if (filename) {
      filename.textContent = projects[projectId].filename;
    }

    tabs.forEach(function(tab) {
      const isActive = tab.dataset.project === projectId;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-pressed", String(isActive));
    });

    runCode();
  }

  tabs.forEach(function(tab) {
    tab.addEventListener("click", function() {
      selectProject(tab.dataset.project);
    });
  });

  runButton.addEventListener("click", runCode);

  resetButton.addEventListener("click", function() {
    editor.value = getSource(currentProject);
    runCode();
  });

  // فتح الآلة الحاسبة عند تحميل الموقع
  selectProject("calculator");
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeCertificate();
  }
});

const floatingContact = document.getElementById("floatingContact");
const floatingContactBtn = document.getElementById("floatingContactBtn");

if (floatingContact && floatingContactBtn) {
    floatingContactBtn.addEventListener("click", () => {
        const isOpen = floatingContact.classList.toggle("open");
        floatingContactBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
        if (!floatingContact.contains(event.target)) {
            floatingContact.classList.remove("open");
            floatingContactBtn.setAttribute("aria-expanded", "false");
        }
    });
}

/* Compact Navigation Menu */
const navMenuBtn = document.getElementById("navMenuBtn");
const navMenuLinks = document.getElementById("navMenuLinks");

if (navMenuBtn && navMenuLinks) {
    navMenuBtn.addEventListener("click", () => {
        const opened = navMenuLinks.classList.toggle("active");
        navMenuBtn.setAttribute("aria-expanded", String(opened));
    });

    navMenuLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenuLinks.classList.remove("active");
            navMenuBtn.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", event => {
        if (!event.target.closest(".top-nav")) {
            navMenuLinks.classList.remove("active");
            navMenuBtn.setAttribute("aria-expanded", "false");
        }
    });
}


// polish: reveal-on-scroll (design only)
(function () {
  try {
    var targets = document.querySelectorAll('.card, .about-card, .certificate-card, .section-description, .museum-heading, .preview-heading');
    if (!('IntersectionObserver' in window) || !targets.length) return;
    targets.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.setProperty('--rd', ((i % 3) * 0.08) + 's');
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('reveal-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  } catch (e) {}
})();
