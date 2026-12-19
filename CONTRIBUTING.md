<div align="center">

[Deutsch](#beitragen)

</div>

# Contributing

- To contribute content, create a [pull request](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request) with valid changes/additions to any files in the repo.
- To test locally, run: `npm run dev` (you should have Node 22 installed, run `npm i` once to install dependencies).
- See https://github.com/ImranR98/Obtainium/issues/1214 for background/context for this repo.


## Contributing Apps

> [!IMPORTANT]
> Please make sure to read the [app criteria](APP_CRITERIA.md) before opening a PR with new/updated app configs.

- You can auto-generate config files from an Obtainium export by running `node scripts/generate_from_export.js <path to Obtainium export>`
- Note: Auto-generated entries will not have icon or description data, and their category is `other`. A non-empty English description is required (see [Config File Format](#config-file-format)); adding an icon and categories other than the generated `other` is not required but would result in a better user experience.
- You can also auto-generate config files from an Obtainium URL redirection link by running `scripts/generate_from_url.py`
- Note: Using `scripts/generate_from_url.py` requires "Colorama": install it with `pip install -r scripts/requirements.txt`
- Run `npm run validate` to check app icons and automatically set dead ones to `null` (`npm run validate:check` reports without modifying files)
- Apps whose source has not been updated in the last 12 months will receive increased scrutiny and may be rejected.
- Where the platform provides a star/favorite count (GitHub, GitLab, Codeberg/Forgejo, etc.), the app's source repository must have at least 100 of them. Sources without a star count (a plain website, SourceForge) are exempt. This keeps the repo from bloating with unknown or abandoned projects.
- Where the platform exposes a creation date, the source project must be at least 8 months old. Brand-new projects can be resubmitted once they are older.
- If you want to contribute a large number of apps, please do so in one PR instead of creating separate PRs for each app. Ignoring this rule may cause the PRs to be rejected as spam.


### Where to Put Your Config

Config files must be placed in the `public/data/apps/` directory:

- `public/data/apps/complex/<package-id>.json` — apps that need custom settings (an app using `additionalSettings`, a non-default source, or multiple variants). These use a `configs` array.
- `public/data/apps/simple/<package-id>.json` — apps that work with default settings only (e.g. a plain GitHub source). These use a single `config` object.

Do not put config files anywhere else (e.g. a top-level `data/` directory) — files outside `public/data/apps/` are not loaded by the website.


### Config File Format

Each file describes one app. Top-level fields:

| Field | Required | Description |
| --- | --- | --- |
| `config` | simple apps | One app config object (see below). A simple app must not also have `configs`. |
| `configs` | complex apps | A non-empty array of app config objects, one per variant. The first one is the main entry on the website; the others are listed as alternatives. A complex app must not also have `config`. |
| `icon` | no | An `https://` URL of the app icon, or `null`. |
| `categories` | yes | A non-empty array of category keys from [`public/data/categories.json`](public/data/categories.json), without duplicates (e.g. `["vpn"]`). |
| `description` | yes | The app description by language code. `en` is required and must be a non-empty string (not `null`); other languages (`de`, `ja`, ...) are optional. Example: `{"en": "A short description."}` |

An app config object is the app as Obtainium imports it. `id`, `url`, `author` and `name` must be non-empty strings:

| Field | Required | Description |
| --- | --- | --- |
| `id` | yes | The Android package name (e.g. `org.schabi.newpipe`). Must not be used in any other config file; the file is named after it. |
| `url` | yes | The source URL Obtainium checks for updates (e.g. the GitHub repository or the download page). Must start with `http://` or `https://`. |
| `author` | yes | The app author shown on the website. Obtainium shows it too, unless `additionalSettings` sets a different `appAuthor`. |
| `name` | yes | The app name shown on the website. Obtainium shows it too, unless `additionalSettings` sets a different `appName`. |
| `additionalSettings` | no (complex only) | Obtainium's app settings, as a JSON object **encoded as a string** (e.g. `"{\"includePrereleases\":true}"`). Any setting you leave out uses Obtainium's default. When `appName`, `appAuthor` or `about` is missing, the website fills it in from `name`, `author` or `description`. |
| `overrideSource` | no (complex only) | The Obtainium source to use instead of the one detected from `url` (e.g. `"HTML"`, `"FDroidRepo"`, `"DirectAPKLink"`), or `null` to let Obtainium detect it. |
| `preferredApkIndex` | no (complex only) | An integer: the APK Obtainium prefers when a release has several (`0` is the first). |
| `altLabel` | no (complex only) | The label of this variant on the website (e.g. `"arm64-v8a (GitHub)"`), shown when the app has more than one variant. It is not passed to Obtainium. |

These tables list the fields contributors set. The website ignores other top-level fields; other fields in an app config object are passed to Obtainium as they are.

The setting names in `additionalSettings` are those of Obtainium's app settings and depend on the source. The easiest way to get them right is to add and configure the app in Obtainium, export your apps, and generate the file with `scripts/generate_from_export.js` (see above). The script skips apps whose ID already has a config file, and the files it creates have no description (`"en": null`): add a non-empty English description before opening a PR.

Simple app (`public/data/apps/simple/app.mihon.json`):

```json
{
    "config": {
        "id": "app.mihon",
        "url": "https://github.com/mihonapp/mihon",
        "author": "Mihon",
        "name": "Mihon"
    },
    "icon": "https://github.com/mihonapp.png",
    "categories": ["utilities", "anime_and_manga"],
    "description": {
        "en": "Discover and read manga, webtoons, comics, and more – easier than ever on your Android device."
    }
}
```

Complex app (`public/data/apps/complex/<package-id>.json`):

```json
{
    "configs": [
        {
            "id": "com.example.app",
            "url": "https://example.com/download/",
            "author": "Example",
            "name": "Example",
            "overrideSource": "HTML",
            "additionalSettings": "{\"apkFilterRegEx\":\"arm64-v8a\"}",
            "altLabel": "arm64-v8a"
        },
        {
            "id": "com.example.app",
            "url": "https://example.com/download/",
            "author": "Example",
            "name": "Example",
            "overrideSource": "HTML",
            "additionalSettings": "{\"apkFilterRegEx\":\"armeabi-v7a\"}",
            "altLabel": "armeabi-v7a"
        }
    ],
    "icon": null,
    "categories": ["other"],
    "description": {
        "en": "A short description of the app."
    }
}
```


### Minimal Example

To add an app config to this repo, your app configuration JSON must contain at least the `id`, `url`, `author`, und `name` keys. Note that for any app-specific setting you don't define in `additionalSettings`, the default value will be used.

For example:
- Minimal app JSON: `{"id":"dev.patrickgold.florisboard.beta","url":"https://github.com/florisboard/florisboard","author":"florisboard","name":"FlorisBoard Beta","additionalSettings":"{\"includePrereleases\":true}"}`
- As URL: https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22dev.patrickgold.florisboard.beta%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fflorisboard%2Fflorisboard%22%2C%22author%22%3A%22florisboard%22%2C%22name%22%3A%22FlorisBoard%20Beta%22%2C%22additionalSettings%22%3A%22%7B%5C%22includePrereleases%5C%22%3Atrue%7D%22%7D

---

# Beitragen

- Um Inhalte beizusteuern, erstellen Sie einen [Pull-Request](https://docs.github.com/de/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request) mit gültigen Änderungen/Ergänzungen zu allen Dateien im Repo.
- Um Ihre Änderungen lokal zu testen, führen Sie bitte `npm run dev` aus
- Siehe https://github.com/ImranR98/Obtainium/issues/1214 für den Hintergrund/Kontext für dieses Repo.


## Apps beisteuern

> [!IMPORTANT]
> Bitte stellen Sie sicher, dass Sie die [App-Kriterien](APP_CRITERIA.md) lesen, bevor Sie einen PR mit neuen/aktualisierten App-Konfigurationen eröffnen.

- Sie können Konfigurationsdateien automatisch aus einem Obtainium-Export generieren, indem Sie `node scripts/generate_from_export.js <Pfad zum Obtainium-Export>` ausführen.
- Hinweis: Automatisch generierte Einträge haben keine Symbol- oder Beschreibungsdaten, und ihre Kategorie ist `other`. Eine nicht leere englische Beschreibung ist erforderlich (siehe [Aufbau der Konfigurationsdatei](#aufbau-der-konfigurationsdatei)); ein Symbol und andere Kategorien als das generierte `other` hinzuzufügen ist nicht zwingend erforderlich, ist aber erwünscht, weil es zu einer besseren Benutzerfreundlichkeit führen würde.
- Sie können auch automatisch Konfigurationsdateien aus einem Obtainium-URL-Umleitungslink generieren, indem Sie `scripts/generate_from_url.py` ausführen.
- Hinweis: Die Verwendung von `scripts/generate_from_url.py` erfordert „Colorama“: `pip install -r scripts/requirements.txt`.
- Führen Sie `npm run validate` aus, um App-Symbole zu prüfen und defekte automatisch auf `null` zu setzen (`npm run validate:check` meldet sie nur, ohne Dateien zu ändern).
- Apps, deren Quelle in den letzten 12 Monaten nicht aktualisiert wurde, werden verstärkt geprüft und können abgelehnt werden.
- Sofern die Plattform eine Stern-/Favoritenanzahl anbietet (GitHub, GitLab, Codeberg/Forgejo usw.), muss das Quell-Repository der App mindestens 100 davon haben. Quellen ohne Sternanzahl (z. B. eine reine Website oder SourceForge) sind ausgenommen. Das verhindert, dass das Repo mit unbekannten oder aufgegebenen Projekten aufgebläht wird.
- Sofern die Plattform ein Erstellungsdatum liefert, muss das Quellprojekt mindestens 8 Monate alt sein. Ganz neue Projekte können erneut eingereicht werden, sobald sie älter sind.
- Wenn Sie eine große Anzahl von Apps beitragen möchten, tun Sie dies bitte in einem einzigen PR, anstatt für jede App einen separaten PR zu erstellen. Die Missachtung dieser Regel kann dazu führen, dass die PRs als Spam abgelehnt werden.


### Wohin mit der Konfiguration

Konfigurationsdateien müssen im Verzeichnis `public/data/apps/` abgelegt werden:

- `public/data/apps/complex/<package-id>.json` — für Apps, die benutzerdefinierte Einstellungen benötigen (eine App mit `additionalSettings`, einer nicht standardmäßigen Quelle oder mehreren Varianten). Diese verwenden ein `configs`-Array.
- `public/data/apps/simple/<package-id>.json` — für Apps, die nur mit Standardeinstellungen funktionieren (z. B. eine einfache GitHub-Quelle). Diese verwenden ein einzelnes `config`-Objekt.

Legen Sie Konfigurationsdateien nicht an anderen Orten ab (z. B. in einem `data`-Verzeichnis auf oberster Ebene) — Dateien außerhalb von `public/data/apps/` werden von der Website nicht geladen.


### Aufbau der Konfigurationsdatei

Jede Datei beschreibt eine App. Felder auf oberster Ebene:

| Feld | Erforderlich | Beschreibung |
| --- | --- | --- |
| `config` | einfache Apps | Ein App-Konfigurationsobjekt (siehe unten). Eine einfache App darf nicht zusätzlich `configs` haben. |
| `configs` | komplexe Apps | Ein nicht leeres Array von App-Konfigurationsobjekten, eines pro Variante. Das erste ist der Haupteintrag auf der Website; die anderen werden als Alternativen aufgeführt. Eine komplexe App darf nicht zusätzlich `config` haben. |
| `icon` | nein | Eine `https://`-URL des App-Symbols oder `null`. |
| `categories` | ja | Ein nicht leeres Array von Kategorieschlüsseln aus [`public/data/categories.json`](public/data/categories.json), ohne Duplikate (z. B. `["vpn"]`). |
| `description` | ja | Die App-Beschreibung nach Sprachcode. `en` ist erforderlich und muss ein nicht leerer String sein (nicht `null`); andere Sprachen (`de`, `ja`, ...) sind optional. Beispiel: `{"en": "A short description."}` |

Ein App-Konfigurationsobjekt ist die App so, wie Obtainium sie importiert. `id`, `url`, `author` und `name` müssen nicht leere Strings sein:

| Feld | Erforderlich | Beschreibung |
| --- | --- | --- |
| `id` | ja | Der Android-Paketname (z. B. `org.schabi.newpipe`). Darf in keiner anderen Konfigurationsdatei vorkommen; die Datei wird danach benannt. |
| `url` | ja | Die Quell-URL, die Obtainium auf Updates prüft (z. B. das GitHub-Repository oder die Download-Seite). Muss mit `http://` oder `https://` beginnen. |
| `author` | ja | Der App-Autor, der auf der Website angezeigt wird. Obtainium zeigt ihn ebenfalls an, sofern `additionalSettings` keinen anderen `appAuthor` setzt. |
| `name` | ja | Der App-Name, der auf der Website angezeigt wird. Obtainium zeigt ihn ebenfalls an, sofern `additionalSettings` keinen anderen `appName` setzt. |
| `additionalSettings` | nein (nur komplex) | Die App-Einstellungen von Obtainium als JSON-Objekt, **als String kodiert** (z. B. `"{\"includePrereleases\":true}"`). Für jede weggelassene Einstellung gilt der Standardwert von Obtainium. Fehlen `appName`, `appAuthor` oder `about`, füllt die Website sie aus `name`, `author` bzw. `description` aus. |
| `overrideSource` | nein (nur komplex) | Die Obtainium-Quelle, die statt der aus `url` erkannten verwendet wird (z. B. `"HTML"`, `"FDroidRepo"`, `"DirectAPKLink"`), oder `null`, damit Obtainium sie erkennt. |
| `preferredApkIndex` | nein (nur komplex) | Eine Ganzzahl: die APK, die Obtainium bevorzugt, wenn ein Release mehrere enthält (`0` ist die erste). |
| `altLabel` | nein (nur komplex) | Die Bezeichnung dieser Variante auf der Website (z. B. `"arm64-v8a (GitHub)"`), angezeigt, wenn die App mehr als eine Variante hat. Sie wird nicht an Obtainium übergeben. |

Diese Tabellen führen die Felder auf, die Beitragende setzen. Andere Felder auf oberster Ebene ignoriert die Website; andere Felder in einem App-Konfigurationsobjekt werden unverändert an Obtainium übergeben.

Die Einstellungsnamen in `additionalSettings` sind die der App-Einstellungen von Obtainium und hängen von der Quelle ab. Am einfachsten richten Sie die App in Obtainium ein, exportieren Ihre Apps und erzeugen die Datei mit `scripts/generate_from_export.js` (siehe oben). Das Skript überspringt Apps, für deren ID bereits eine Konfigurationsdatei existiert, und die erzeugten Dateien haben keine Beschreibung (`"en": null`): Fügen Sie vor dem Öffnen eines PRs eine nicht leere englische Beschreibung hinzu. Beispiele für eine einfache und eine komplexe App finden Sie im [englischen Abschnitt](#config-file-format).


### Minimalbeispiel

Um eine App-Konfiguration zu diesem Repo hinzuzufügen, muss Ihre App-Konfiguration JSON mindestens die Schlüssel `id`, `url`, `author`, und `name` enthalten. Beachten Sie, dass für jede app-spezifische Einstellung, die Sie nicht in `additionalSettings` definieren, der Standardwert verwendet wird.

Zum Beispiel:
- Minimale App JSON: `{"id":"dev.patrickgold.florisboard.beta","url":"https://github.com/florisboard/florisboard","author":"florisboard","name":"FlorisBoard Beta","additionalSettings":"{\"includePrereleases\":true}"}`
- Als URL: https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22dev.patrickgold.florisboard.beta%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2Fflorisboard%2Fflorisboard%22%2C%22author%22%3A%22florisboard%22%2C%22name%22%3A%22FlorisBoard%20Beta%22%2C%22additionalSettings%22%3A%22%7B%5C%22includePrereleases%5C%22%3Atrue%7D%22%7D
