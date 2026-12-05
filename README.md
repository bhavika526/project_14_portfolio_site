# project_14_portfolio_site
SkillPilot Project - Portfolio Site on GitHub Pages

My final portfolio site, deployed with GitHub Pages.

Live site: https://bhavika526.github.io/portfolio/

(If your repository has a different name, the live address is https://bhavika526.github.io/REPOSITORY-NAME/.)

Task Steps
Step	Where it is done
1. Ensure the repository has an index.html at the root	index.html is in the top level of the repository, not inside a folder
2. Configure the repository settings to serve the site from the main branch	Settings, then Pages: Source is Deploy from a branch, Branch is main, Folder is / (root)
3. Test the live URL on multiple devices for responsiveness	The checklist below
Project Structure
portfolio/
├── index.html
├── style.css
├── script.js
├── ACCESSIBILITY.md
└── README.md

The three site files must stay in the top level, next to each other. GitHub Pages looks for index.html there, and file names are case-sensitive (index.html, not Index.html).

How to Deploy
Put index.html, style.css, and script.js in the top level of a public repository.
Open Settings, then Pages.
Under Build and deployment, set Source to Deploy from a branch.
Choose the branch main and the folder / (root), then click Save.
Wait 1 to 2 minutes. GitHub shows "Your site is live at ..." at the top of the Pages settings.
Open the address and check that the page loads.
Responsive Testing Checklist

Open the live address on each device (or in Chrome DevTools: F12, then Ctrl + Shift + M for the device toolbar). Tick the box when the page passes.

Device	Screen width	Tested
Phone (portrait)	320 to 430 px	
Phone (landscape)	about 800 px	
Tablet	768 to 834 px	
Laptop	1280 px	
Large desktop monitor	1920 px	

What to check on every device:

The page loads from the live address and shows no broken pictures
There is no sideways scrolling
Text is easy to read without zooming
On phones, the Menu button opens and closes the links
On tablets and desktops, the links show in the header
The project cards show in 1 column on phones, and in more columns on wider screens
The GitHub Profile button opens in a new tab
Features
Responsive layout for phones, tablets, and desktops
Accessible: alt text, WCAG contrast, ARIA roles, skip link, and keyboard focus outlines (see ACCESSIBILITY.md)
Pictures are embedded in index.html, so the site needs no image files
Works with relative links, so it loads correctly from the /portfolio/ address
Inline icon, so the browser does not request a missing favicon.ico
Technologies Used
HTML5
CSS3 (CSS variables, Grid, Flexbox, media queries)
JavaScript (only for the mobile menu button)
Git and GitHub Pages
