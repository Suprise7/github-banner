# 🗡️ Animiertes GitHub Banner mit Live-Stats

Dein Custom Mahoraga-Banner — animiert + automatische Zahlen über die GitHub-API.

## Was du am Ende hast
Eine URL wie `https://dein-projekt.vercel.app/api/banner`, die du in dein Profil-README einbaust. Sie zeigt dein Design, dreht das Rad, und füllt die Zahlen live aus deinem GitHub-Account.

---

## Setup (Schritt für Schritt)

### 1. GitHub Token erstellen
1. Gehe auf https://github.com/settings/tokens
2. Klicke **"Generate new token"** → **"Generate new token (classic)"**
3. Name: z.B. `banner-stats`
4. Expiration: `No expiration` (oder 1 Jahr)
5. Scopes ankreuzen: nur **`read:user`** und **`repo`** (für private Repo-Stars)
6. **"Generate token"** klicken
7. Den Token kopieren (beginnt mit `ghp_...`) — du siehst ihn nur EINMAL!

### 2. Projekt zu GitHub hochladen
1. Erstelle ein neues Repo auf GitHub, z.B. `github-banner`
2. Lade die Dateien aus diesem Ordner hoch (`api/banner.js`, `package.json`)
   - Entweder per Drag & Drop im Browser ("Add file" → "Upload files")
   - Oder per Git wenn du magst

### 3. Auf Vercel deployen
1. Gehe auf https://vercel.com und logge dich mit GitHub ein
2. **"Add New..."** → **"Project"**
3. Wähle dein `github-banner` Repo → **"Import"**
4. **WICHTIG — bevor du auf Deploy klickst:** öffne **"Environment Variables"**
   - Name: `GITHUB_TOKEN`
   - Value: dein Token aus Schritt 1 (`ghp_...`)
   - **"Add"** klicken
5. Jetzt **"Deploy"** klicken
6. Warte ~1 Minute → du bekommst eine URL wie `https://github-banner-xyz.vercel.app`

### 4. Banner testen
Öffne im Browser:
```
https://DEIN-PROJEKT.vercel.app/api/banner?user=Suprise7&name=Suprise7
```
Du solltest dein animiertes Banner mit echten Zahlen sehen. 🎉

### 5. In dein Profil-README einbauen
In deinem `Suprise7/Suprise7` Repo, in die `README.md`:
```md
![banner](https://DEIN-PROJEKT.vercel.app/api/banner?user=Suprise7&name=Suprise7)
```

---

## Anpassen
- **`?user=`** → dein GitHub-Username (woher die Stats kommen)
- **`?name=`** → der angezeigte Name im Banner
- Design ändern: `api/banner.js` editieren → bei GitHub committen → Vercel deployt automatisch neu

## Wichtig zu wissen
- **"Total Commits" / "Contributed to" / "Total Issues" / "Total PRs"** = Werte vom **aktuellen Jahr** (so macht's GitHub's API; All-Time-Commits gehen über GraphQL nicht ohne durch jedes Jahr zu iterieren).
- **"Total Merged PRs"** und **"Stars"** = All-Time.
- Die Zahlen cachen 30 Min (damit nicht bei jedem Aufruf die API belastet wird).
- Der Token bleibt sicher bei Vercel — er ist NIE im Code oder im SVG sichtbar.

## Wenn die Zahlen alle 0 sind
→ Token fehlt oder ist falsch. Check bei Vercel unter Settings → Environment Variables, dass `GITHUB_TOKEN` gesetzt ist, und deploye neu (Deployments → ⋯ → Redeploy).
