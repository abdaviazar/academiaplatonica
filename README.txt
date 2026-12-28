ACADEMIA PLATONICA – NEW WEBSITE

UPLOAD
1. Download a complete copy of the present site from your server and keep it.
2. Upload everything INSIDE the folder "website" (not the folder itself) to the
   place where the present index.html is. Let it replace files of the same name.
3. Open the site and reload once. If it looks odd, the browser is still showing
   an old copy: reload with Cmd+Shift+R (Mac) or Ctrl+F5 (Windows).
The page names are those of the present site (profile-de.html, meetings-en.html
and so on), so existing links keep working. Old files that are no longer used
can stay or be deleted later.
To look at the site before uploading, double-click website/index.html.

STILL TO COME
- Impressum: impressum.html, impressum-en.html
- Privacy notice: datenschutz.html, datenschutz-en.html
  All four now say "[Text folgt]" / "[Text to follow]". Put each paragraph
  between <p> and </p>. Please do this before the site goes public.
- Plato apud posteriores: the menu link goes to the present address at the
  university, which did not answer when last tried (December 2026).

CHANGING TEXTS
Open the page in a plain text editor (not Word), change the words between the
tags, save as UTF-8. German and English are separate files. The news sentence
stands in two places per language: index.html and news-de.html, or
index-en.html and news-en.html.

CHANGING PHOTOGRAPHS
bilder/tagung-2025.jpg         large picture, any proportions
bilder/klein/tagung-2025.jpg   small picture for the list, 640 x 427 pixels
Replace both and keep the names. If the large picture gets a new size, also
change data-breite (width) and data-hoehe (height) in both meetings pages.

FOR WHOEVER RUNS THE SERVER
- Static HTML, CSS and one small script. No database, no PHP.
- No cookies, no tracking, nothing loaded from other servers. The typeface
  (Cardo, SIL Open Font License) is in the folder "schrift".
- The present site cannot be reached by https. Please set up a certificate.
- 404.html is the error page. On Apache, rename htaccess.txt to .htaccess and
  put it beside index.html; if the site then shows an error, delete it again.
  If a .htaccess is there already, add the lines to it instead of replacing it.
  On nginx: error_page 404 /404.html;
- 404.html expects the site at the top level of its domain.
