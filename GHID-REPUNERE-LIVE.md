# Ghid — Publicare și repunere LIVE pe raahenergie.ro

## ⚡ Cum se publică site-ul (normal)

Din 25 septembrie 2026 publicarea este **automată**. Nu se mai urcă fișiere de mână.

```
git pull            # ia ultimele modificări
# ...modifici fișierele...
git add -A && git commit -m "ce ai schimbat"
git push            # ← aici se publică pe raahenergie.ro
```

`git push` pe `main` pornește workflow-ul `.github/workflows/deploy.yml`, care urcă pe
HostGate prin FTPS doar fișierele modificate. Durează ~1 minut. Progresul se vede la
**GitHub → repo → tab Actions**.

> ⚠️ **Fă `git pull` ÎNAINTE de orice modificare.** Dacă lucrezi pe o copie veche a
> repo-ului și faci push, suprascrii ce e live cu o versiune mai veche.

**Ce NU se urcă pe server** (lista `exclude` din `deploy.yml`): `.git*`, `.github/`,
orice `*.md` (inclusiv acest ghid), orice `*.rtf`, `start-server.bat`,
`Start Server.command`. Dacă adaugi un fișier care nu trebuie să ajungă public,
adaugă-l în `exclude`.

---

## ⚠️ Capcană: modificările făcute direct pe server nu se repară singure

Workflow-ul ține pe server un fișier `.ftp-deploy-sync-state.json` cu o amprentă a
fiecărui fișier urcat ultima dată, și urcă doar ce s-a schimbat **față de evidența lui** —
nu față de ce e chiar acum pe server.

Deci: dacă cineva editează un fișier direct din cPanel File Manager, workflow-ul crede
că fișierul e deja corect și **nu îl mai suprascrie niciodată**. Repo-ul și site-ul rămân
diferite în silență.

**Soluție:** nu edita niciodată direct pe server. Dacă s-a întâmplat deja, șterge
`.ftp-deploy-sync-state.json` din cPanel și rulează din nou workflow-ul
(**Actions → Deploy to HostGate → Run workflow**). Atunci urcă tot, de la zero.

---

## 🆘 Repunere manuală (doar dacă GitHub Actions nu merge)

Fișierele site-ului, toate direct în `public_html` (nu în subfolder):

- `index.html`
- `style.css`
- `main.js`
- `logo.png`
- `favicon.ico`
- `apple-touch-icon.png`

cPanel → **File Manager** → `public_html` → **Upload** → trage cele **6 fișiere**.
După aceea șterge `.ftp-deploy-sync-state.json` (vezi secțiunea de mai sus), altfel
publicările automate următoare vor sări peste fișierele urcate manual.

---

## 🗑️ Dacă apare iar WordPress peste site

**A. Backup întâi:**
cPanel → **Backup** → **Download a Full Account Backup** → **Generate Backup**, aștepți
mail-ul și descarci `.tar.gz`. (Minim: **phpMyAdmin** → baza WordPress → **Export** → **Go**.)

**B. Șterge fișierele:**
1. cPanel → **File Manager** → `public_html`
2. **Settings** (sus dreapta) → bifează **Show Hidden Files** (ca să vezi `.htaccess`)
3. **Select All** → **Delete** → bifează **Skip the Trash** → **Confirm**
4. `public_html` trebuie să rămână **complet gol**

**C. Șterge baza de date:**
cPanel → **phpMyAdmin** → baza cu `wp` în nume → tab **Operations** →
**Remove database (DROP)** → **Confirm**

**D. Oprește reinstalarea:**
cPanel → **Softaculous** / **WordPress Manager** → dacă apare o instalare WordPress,
click pe iconița roșie de ștergere → confirmă. Apoi dezactivează
**Auto Install / Auto Upgrade** pentru domeniu.

**E. Repune site-ul:**
GitHub → **Actions** → **Deploy to HostGate** → **Run workflow**. Urcă tot singur.

**F. Schimbă parola de cPanel.** Dacă WordPress a apărut fără să-l instalezi tu,
contul a fost accesat de altcineva.

---

## ✅ Verificare după publicare

1. Deschide **raahenergie.ro** → `Cmd + Shift + R` (hard refresh)
2. Verifică iconița din tab (favicon) și semnătura din footer: **„Designed & Developed by VlachDev"**
3. Dacă folosești Cloudflare și vezi versiunea veche: dashboard → **Caching** → **Purge Everything**
4. Verifică rapid că repo-ul și site-ul sunt identice:

```
curl -s https://raahenergie.ro/ | shasum
git show origin/main:index.html | shasum
```

Cele două amprente trebuie să fie identice.
