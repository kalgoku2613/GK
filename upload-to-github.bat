@echo off
setlocal EnableExtensions

cd /d "%~dp0"

set "REPO_URL=https://github.com/kalgoku2613/GK.git"
if not "%~1"=="" set "REPO_URL=%~1"
set "BRANCH=main"

echo ============================================================
echo   GK Fashion World ^& Kalpana Bridal Studio - GitHub Uploader
echo   Target Repo: %REPO_URL%
echo   Branch:      %BRANCH%
echo ============================================================
echo.

where git >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Git is not installed or not in PATH.
  echo         Download Git for Windows: https://git-scm.com/download/win
  goto :fail
)

if not exist ".git" (
  echo [1/5] Initializing Git repository...
  git init -b %BRANCH%
  if errorlevel 1 goto :fail
) else (
  echo [1/5] Git repository detected.
)

git branch -M %BRANCH%
if errorlevel 1 goto :fail

git config user.name >nul 2>&1
if errorlevel 1 git config user.name "GK Collaborator"

git config user.email >nul 2>&1
if errorlevel 1 git config user.email "collaborator@users.noreply.github.com"

git remote get-url origin >nul 2>&1
if errorlevel 1 (
  echo [2/5] Adding remote origin: %REPO_URL%
  git remote add origin "%REPO_URL%"
) else (
  echo [2/5] Updating remote origin: %REPO_URL%
  git remote set-url origin "%REPO_URL%"
)
if errorlevel 1 goto :fail

echo [3/5] Staging project files ^(respecting .gitignore^)...
git add -A
if errorlevel 1 goto :fail

git diff --cached --quiet
if errorlevel 1 goto :do_commit
echo       No new file changes to commit; using latest local commit.
goto :sync_remote

:do_commit
set "COMMIT_MSG=update: bridal studio site & Netlify build"
if defined NO_PROMPT goto :run_commit
set /p "USER_MSG=Enter commit message [Press Enter for default]: "
if not "%USER_MSG%"=="" set "COMMIT_MSG=%USER_MSG%"

:run_commit
echo       Committing changes...
git commit -m "%COMMIT_MSG%"
if errorlevel 1 goto :fail

:sync_remote
echo [4/5] Checking remote branch ^(%BRANCH%^)...
set "GCM_INTERACTIVE=always"
set "GIT_TERMINAL_PROMPT=1"
git fetch origin %BRANCH% >nul 2>&1
if errorlevel 1 goto :push_now

git rev-parse --verify "origin/%BRANCH%" >nul 2>&1
if errorlevel 1 goto :push_now

echo       Syncing remote commits before pushing...
git pull --rebase origin %BRANCH% --allow-unrelated-histories
if errorlevel 1 (
  echo [ERROR] Rebase conflict while syncing with origin/%BRANCH%.
  echo         Resolve conflicts or run "git rebase --abort" and retry.
  goto :fail
)

:push_now
echo [5/5] Pushing to %REPO_URL% ^(%BRANCH%^)...
git push -u origin %BRANCH%
if errorlevel 1 goto :push_failed

echo.
echo ============================================================
echo   [SUCCESS] Project uploaded to %REPO_URL%
echo   Branch: %BRANCH%
echo   Netlify can now deploy directly from this GitHub repository.
echo ============================================================
if not defined NO_PAUSE pause
exit /b 0

:push_failed
echo.
echo [ERROR] Push to GitHub failed.
echo         Common fixes for collaborators:
echo         1. Make sure you accepted the collaborator invite for kalgoku2613/GK.
echo         2. Sign in with your collaborator GitHub account when prompted.
echo         3. To switch a cached GitHub login, run:
echo            cmdkey /delete:git:https://github.com
:fail
echo.
if not defined NO_PAUSE pause
exit /b 1
