;;; LWK Viewer sync for AutoCAD 2021 and later (Windows).
;;;
;;;   LWKVIEWERLOGIN    sign in once (a year)
;;;   LWKVIEWERPUBLISH  plot the layouts to PDF and publish them as sheets,
;;;                     and send the DWG (with its xrefs) for the server to draw
;;;
;;; AutoCAD makes the files; the upload is done by plugins\windows\lwk.ps1
;;; (Windows PowerShell, built into Windows), run and waited for here.
;;; Load with APPLOAD (add it to the Startup Suite to have it every time).

(vl-load-com)

(setq lwk:*reg* "HKEY_CURRENT_USER\\Software\\LWKViewer")

;; where lwk.ps1 is: remembered; else on AutoCAD's support path; else asked once
(defun lwk:ps1 (/ p)
  (setq p (vl-registry-read lwk:*reg* "Uploader"))
  (if (not (and p (findfile p)))
    (progn
      (setq p (findfile "lwk.ps1"))
      (if (not p)
        (setq p (getfiled "LWK Viewer: where is lwk.ps1 (in the plugins\\windows folder)?" "" "ps1" 0)))
      (if p (vl-registry-write lwk:*reg* "Uploader" p))))
  p)

;; runs lwk.ps1 with these arguments in a console window, waits, and gives its exit code
(defun lwk:run (args / ps sh code)
  (if (setq ps (lwk:ps1))
    (progn
      (setq sh (vlax-create-object "WScript.Shell"))
      (setq code (vlax-invoke-method sh 'Run
                   (strcat "powershell.exe -NoProfile -ExecutionPolicy Bypass -File \"" ps "\" " args)
                   1 :vlax-true))
      (vlax-release-object sh)
      code)
    (progn (princ "\nLWK Viewer: lwk.ps1 not found - nothing done.") nil)))

(defun lwk:q (s) (strcat "\"" s "\""))

;; a layout's name as a file name (\ / : * ? " < > | are not allowed)
(defun lwk:safe (s) (vl-string-translate "\\/:*?\"<>|" "---------" s))

(defun c:LWKVIEWERLOGIN ()
  (lwk:run "login -Pause")
  (princ "\nLWK Viewer: sign-in window closed.")
  (princ))

;; the paper-space layouts, in the order of their tabs
(defun lwk:layouts (/ doc out)
  (setq doc (vla-get-ActiveDocument (vlax-get-acad-object)) out '())
  (vlax-for lay (vla-get-Layouts doc)
    (if (= (vla-get-ModelType lay) :vlax-false)
      (setq out (cons (cons (vla-get-TabOrder lay) (vla-get-Name lay)) out))))
  (mapcar 'cdr (vl-sort out '(lambda (a b) (< (car a) (car b))))))

;; the files the xrefs of this drawing come from (those that can be found)
(defun lwk:xrefs (/ doc out p f)
  (setq doc (vla-get-ActiveDocument (vlax-get-acad-object)) out '())
  (vlax-for b (vla-get-Blocks doc)
    (if (= (vla-get-IsXRef b) :vlax-true)
      (progn
        (setq p (vla-get-Path b))
        (setq f (cond ((findfile p))
                      ((findfile (strcat (getvar "DWGPREFIX") p)))
                      ((findfile (strcat (getvar "DWGPREFIX") (vl-filename-base p) (vl-filename-extension p))))))
        (if (and f (not (member f out))) (setq out (cons f out))))))
  out)

(defun lwk:plot (name pdf)
  (if (findfile pdf) (vl-file-delete pdf))
  ;; -PLOT, not detailed: the layout's own page setup, to the PDF printer
  (command "_.-PLOT" "_N" name "" "DWG To PDF.pc3" pdf "_N" "_Y")
  (findfile pdf))

(defun c:LWKVIEWERPUBLISH (/ *error* old which dwgtoo project last names tmp n ok xs f args code)
  (setq old (mapcar '(lambda (v) (cons v (getvar v))) '("CMDECHO" "FILEDIA" "BACKGROUNDPLOT" "CTAB")))
  (defun *error* (msg)
    (foreach v old (if (/= (car v) "CTAB") (setvar (car v) (cdr v))))
    (if (and msg (not (wcmatch (strcase msg) "*CANCEL*,*QUIT*"))) (princ (strcat "\nLWK Viewer: " msg)))
    (princ))
  (cond
    ((/= 1 (getvar "DWGTITLED"))
     (princ "\nLWK Viewer: save the drawing first - its file name names it in the viewer."))
    (t
     (if (/= 0 (getvar "DBMOD"))
       (progn
         (initget "Yes No")
         (if (/= "No" (getkword "\nThe drawing has unsaved changes - save it now? [Yes/No] <Yes>: "))
           (command "_.QSAVE"))))
     (setq last (vl-registry-read lwk:*reg* "Project"))
     (setq project (vlax-ldata-get "LWKViewer" "project" last))
     (setq project (getstring t (strcat "\nViewer project" (if project (strcat " <" project ">") "") ": ")))
     (if (= project "") (setq project (vlax-ldata-get "LWKViewer" "project" last)))
     (if (or (not project) (= project ""))
       (princ "\nLWK Viewer: which viewer project? Nothing done.")
       (progn
         (vlax-ldata-put "LWKViewer" "project" project)
         (vl-registry-write lwk:*reg* "Project" project)
         (initget "All Current")
         (setq which (getkword "\nPublish [All layouts/Current layout] <All>: "))
         (initget "Yes No")
         (setq dwgtoo (/= "No" (getkword "\nSend the DWG too (drawn again by the server, in its own set)? [Yes/No] <Yes>: ")))
         (setq names (if (= which "Current")
                       (if (= (getvar "CTAB") "Model") '() (list (getvar "CTAB")))
                       (lwk:layouts)))
         (setq tmp (strcat (getenv "TEMP") "\\lwk-acad-" (rtos (getvar "CDATE") 2 6)))
         (vl-mkdir tmp)
         (setvar "CMDECHO" 0)
         (setvar "FILEDIA" 0)
         (setvar "BACKGROUNDPLOT" 0)
         (setq n 0)
         (foreach name names
           (princ (strcat "\nLWK Viewer: plotting " name " ..."))
           (if (lwk:plot name (strcat tmp "\\" (lwk:safe name) ".pdf"))
             (setq n (1+ n))
             (princ (strcat "\n  " name ": no PDF made - check its page setup."))))
         (foreach v old (if (/= (car v) "CTAB") (setvar (car v) (cdr v))))
         (if (and (= n 0) (not dwgtoo))
           (princ "\nLWK Viewer: no layout to publish (a layout tab, not Model).")
           (progn
             (setq args (strcat "autocad -Folder " (lwk:q tmp) " -Project " (lwk:q project)
                                " -Source " (lwk:q (strcat "AutoCAD: " (getvar "DWGNAME")))
                                " -Result " (lwk:q (strcat tmp "\\result.json")) " -Pause"))
             (if dwgtoo
               (progn
                 (setq xs (lwk:xrefs))
                 (setq f (open (strcat tmp "\\xrefs.txt") "w"))
                 (foreach x xs (write-line x f))
                 (close f)
                 (setq args (strcat args " -Dwg " (lwk:q (strcat (getvar "DWGPREFIX") (getvar "DWGNAME")))
                                    " -XrefList " (lwk:q (strcat tmp "\\xrefs.txt"))))))
             (princ (strcat "\nLWK Viewer: " (itoa n) " layout(s) plotted; sending ..."))
             (setq code (lwk:run args))
             (cond
               ((= code 0) (princ (strcat "\nLWK Viewer: published to " project ".")))
               ((= code nil))
               (t (princ "\nLWK Viewer: not everything was published - see the window's message.")))))))))
  (*error* nil)
  (princ))

(princ "\nLWK Viewer: LWKVIEWERLOGIN (once), then LWKVIEWERPUBLISH.")
(princ)
