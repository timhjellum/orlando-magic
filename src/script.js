// style and .less imports
import './style.css';
// scripts
import "./scripts/scripts.js";
import "./scripts/skills.js";

// gallery wireframes (copied to dist; see the ?wireframe rule in webpack.config.js)
import '../orlando-magic-wireframe--add-contact.html?wireframe';
import '../orlando-magic-wireframe--column-chooser.html?wireframe';
import '../orlando-magic-wireframe--intel-report.html?wireframe';
import '../orlando-magic-wireframe--media-attachment.html?wireframe';
import '../orlando-magic-wireframe--search-results.html?wireframe';
import '../orlando-magic-wireframe--team-page.html?wireframe';

// images
// gallery screenshot (slot 04): add its import here, e.g.
// import './images/your-screenshot.webp';

// meta images
import './images/icon.svg';
import './images/apple-touch-icon.png';
import './images/icon-192.png';
import './images/icon-mask.png';
import './images/icon-512.png';
import './images/og-image.jpg';
// root files
import '../favicon.ico';
import '../manifest.webmanifest';
import '../robots.txt';
import '../sitemap.xml';
import '../skills.json'; // emitted to dist/ so skills.js can fetch it