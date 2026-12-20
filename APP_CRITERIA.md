# App Criteria

<div align="center">

[Deutsch](#de) ● [简体中文（中国大陆）](#zh-cn)

</div>

Before opening a new app request/PR with updates to a config, please read the following information to ensure that the app you want is suitable for this site. It will save you and the maintainers of the repo time. If you choose to ignore these instructions, your request/PR may be ignored.


### Before opening an app request:

1. Check the config website to see if the app you want is already available there.

2. Search in both open AND closed issues to see if this app has already been requested by someone else.

3. Forks of apps will not be accepted, unless both the package name and display name of the app has been changed. This is so people do not unknowingly download unofficial versions of apps.

4. Only configs from official sources from the app are accepted. This means reupload site (eg. APKPure, APKMirror etc...) configs will NOT be added.

5. Where the platform provides a star/favorite count (GitHub, GitLab, Codeberg/Forgejo, etc.), the app's source repository should have at least 100 of them. Sources without a star count (a plain website, SourceForge) are exempt. This keeps the repo from bloating with unknown or abandoned projects.

6. Where the platform exposes a creation date, the source project should be at least 8 months old. Brand-new projects can be requested again once they are older.


If you've gone through the above steps, then you can [open an app request](https://github.com/ImranR98/apps.obtainium.imranr.dev/issues). Make sure to include at a minimum:

- The link from where you can download the APK.
- What you have tried to get the app working so far. If you have a working config, consider creating a PR yourself.


### Before opening a PR:

1. Search in both open AND closed PRs to see if someone has already tried to add the app at some point, and if it was declined, the reason why.

2. Forks of apps will not be accepted, unless both the package name and display name of the app has been changed. This is so people do not unknowingly download unofficial versions of apps.

3. Only configs from official sources from the app are accepted. This means reupload site (eg. APKPure, APKMirror etc...) configs will NOT be added.

If you've gone through the above steps, then you can open a PR. Keep these things in mind:

- Keep the amount of alternative configs to a minimum, only provide the ones that will work the best in the long term.
- Ensure that you leave as many config options as you can as the default setting. Only change what you need. For example, with a GitHub config you would not add an app with the `Include prereleases` setting enabled unless necessary as not everyone will want prereleases.
- Apps whose source has not been updated in the last 12 months will receive increased scrutiny and may be rejected.
- Where the platform provides a star/favorite count (GitHub, GitLab, Codeberg/Forgejo, etc.), the app's source repository must have at least 100 of them. Sources without a star count (a plain website, SourceForge) are exempt. This keeps the repo from bloating with unknown or abandoned projects.
- Where the platform exposes a creation date, the source project must be at least 8 months old. Brand-new projects can be resubmitted once they are older.
- If you want to contribute a large number of apps, please do so in one PR instead of creating separate PRs for each app. Ignoring this rule may cause the PRs to be rejected as spam.

<span id="de"></span>
# App-Kriterien

Bevor Sie eine neue App-Anfrage oder einen neuen Pull-Request mit einer neuen Konfiguration eröffnen, lesen Sie bitte die folgenden Informationen, um sicherzustellen, dass die von Ihnen gewünschte App für diese Website geeignet ist. Dies erspart Ihnen und den Betreuern des Repositoriums Zeit. Wenn Sie sich entscheiden, diese Anweisungen zu ignorieren, wird Ihr(e) Anfrage/PR ignoriert werden.


### Bevor Sie eine App-Anfrage öffnen:

1. Überprüfen Sie die Konfigurationswebsite, um zu überprüfen, ob die gewünschte Anwendung dort bereits verfügbar ist.

2. Durchsuchen Sie sowohl offene als auch geschlossene Diskussionen, um zu sehen, ob diese App bereits von jemand anderem angefordert wurde.

3. In der Regel werden Forks und Mods von Apps nicht akzeptiert, es sei denn, sowohl der Paketname als auch der Anzeigename der App wurden geändert. Damit soll verhindert werden, dass Benutzer unwissentlich inoffizielle Versionen von Anwendungen herunterladen.

4. Es werden nur Konfigurationen aus offiziellen Quellen der App akzeptiert. Das bedeutet, dass Konfigurationen von Re-Upload-Seiten (z.B. APKPure, APKMirror usw.) NICHT hinzugefügt werden.

5. Sofern die Plattform eine Stern-/Favoritenanzahl anbietet (GitHub, GitLab, Codeberg/Forgejo usw.), sollte das Quell-Repository der App mindestens 100 davon haben. Quellen ohne Sternanzahl (z. B. eine reine Website oder SourceForge) sind ausgenommen. Das verhindert, dass das Repo mit unbekannten oder aufgegebenen Projekten aufgebläht wird.

6. Sofern die Plattform ein Erstellungsdatum liefert, sollte das Quellprojekt mindestens 8 Monate alt sein. Ganz neue Projekte können erneut angefragt werden, sobald sie älter sind.


Nachdem Sie die oben genannten Punkte überprüft haben, können Sie [eine App-Anfrage eröffnen](https://github.com/ImranR98/apps.obtainium.imranr.dev/issues). Stellen Sie sicher, dass Sie mindestens die folgenden Informationen angeben:

- Den Link, über den Sie die APK herunterladen können.
- Was Sie bisher versucht haben, um die App zum Laufen zu bringen. Wenn Sie eine funktionierende Konfiguration haben, sollten Sie selbst einen PR erstellen.


### Bevor Sie einen Pull-Request erstellen:

1. Durchsuchen Sie sowohl offene als auch geschlossene PRs, um zu prüfen, ob bereits jemand versucht hat, die App hinzuzufügen, und um die Begründung einer etwaigen Ablehnung zu finden.

2. In der Regel werden Forks und Mods von Apps nicht akzeptiert, es sei denn, sowohl der Paketname als auch der Anzeigename der App wurden geändert. Damit soll verhindert werden, dass Benutzer unwissentlich inoffizielle Versionen von Anwendungen herunterladen.

3. Es werden nur Konfigurationen aus offiziellen Quellen der Anwendung akzeptiert. Das bedeutet, dass Konfigurationen von Re-Upload-Seiten (z.B. APKPure, APKMirror usw.) NICHT hinzugefügt werden.

Nachdem Sie die oben genannten Punkte überprüft haben, können Sie einen PR eröffnen. Stellen Sie sicher, dass Sie mindestens die folgenden Informationen angeben:

- Halten Sie die Anzahl der alternativen Konfigurationen so gering wie möglich und geben Sie nur die an, die langfristig am besten funktionieren.
- Stellen Sie sicher, dass Sie so viele Konfigurationsoptionen wie möglich als Standardeinstellung belassen. Ändern Sie nur, was zwingend für eine zufriedenstellend lauffähige Konfiguration benötigt wird. Bei einer GitHub-Konfiguration würden Sie zum Beispiel keine App mit der Einstellung „Vorabversionen einbeziehen“ hinzufügen, es sei denn, dies ist notwendig, da nicht jeder Vorabversionen haben möchte.
- Apps, deren Quelle in den letzten 12 Monaten nicht aktualisiert wurde, werden verstärkt geprüft und können abgelehnt werden.
- Sofern die Plattform eine Stern-/Favoritenanzahl anbietet (GitHub, GitLab, Codeberg/Forgejo usw.), muss das Quell-Repository der App mindestens 100 davon haben. Quellen ohne Sternanzahl (z. B. eine reine Website oder SourceForge) sind ausgenommen. Das verhindert, dass das Repo mit unbekannten oder aufgegebenen Projekten aufgebläht wird.
- Sofern die Plattform ein Erstellungsdatum liefert, muss das Quellprojekt mindestens 8 Monate alt sein. Ganz neue Projekte können erneut eingereicht werden, sobald sie älter sind.
- Wenn Sie eine große Anzahl von Apps beitragen möchten, tun Sie dies bitte in einem einzigen PR, anstatt für jede App einen separaten PR zu erstellen. Die Missachtung dieser Regel kann dazu führen, dass die PRs als Spam abgelehnt werden.

<span id="zh-cn"></span>
# 应用标准

在提交更新配置的新应用请求/PR 之前，请阅读以下信息，以确保您想要的应用适合本网站。这将节省您和软件仓库维护者的时间。如果您选择忽略这些说明，您的请求/PR 可能会被忽略。

### 打开应用请求之前：

1. 检查配置网站，查看您想要的应用是否已经可用。

2. 在已打开和已关闭的讨论中搜索，查看是否已有提出过的该应用请求。

3. 除非软件包名称和显示名称都已更改，否则不会接受应用的分支。这是为了避免人们在不知情的情况下下载非官方版本的应用。

4. 只接受来自应用官方源的配置。这意味着不会添加第三方下载站（如 APKPure、APKMirror 等……）的配置。

5. 如果平台提供星标/收藏数（GitHub、GitLab、Codeberg/Forgejo 等），应用的源仓库应至少有 100 个星标。没有星标概念的来源（如普通网站、SourceForge）不受此限制。这可以避免仓库被未知或已放弃的项目充塞。

6. 如果平台提供创建日期，源项目应至少有 8 个月的历史。全新的项目可以在满 8 个月后再次申请。


如果您已完成上述步骤，则可以[打开应用请求](https://github.com/ImranR98/apps.obtainium.imranr.dev/issues)。请确保至少包含：

- 您可以下载 APK 的链接。
- 到目前为止，您为使应用正常运行所做的尝试。如果您的配置可以正常运行，请考虑自行创建 PR。


### 在创建 PR 之前

1. 在已打开和已关闭的 PR 中搜索，看看是否有人曾尝试添加该应用，如果被拒绝，请查看原因。

2. 除非软件包名称和显示名称都已更改，否则不会接受应用的分支。这是为了避免人们在不知情的情况下下载非官方版本的应用。

3. 只接受来自应用官方源的配置。这意味着不会添加第三方下载站（如 APKPure、APKMirror 等……）的配置。

如果您已完成上述步骤，那么就可以开启 PR。请牢记以下几点：

- 尽量减少备选配置的数量，只提供长期效果最好的配置。
- 确保将尽可能多的配置选项保留为默认设置。只更改需要的配置。例如，在 GitHub 配置中，除非有必要，否则不会在添加应用时启用“包含预发布版本”设置，因为不是每个人都需要预发布版本。
- 源代码在过去 12 个月内未更新的应用将受到更严格的审查，并可能被拒绝。
- 如果平台提供星标/收藏数（GitHub、GitLab、Codeberg/Forgejo 等），应用的源仓库必须至少有 100 个星标。没有星标概念的来源（如普通网站、SourceForge）不受此限制。这可以避免仓库被未知或已放弃的项目充塞。
- 如果平台提供创建日期，源项目必须至少有 8 个月的历史。全新的项目可以在满 8 个月后重新提交。
- 如果您想贡献大量应用，请在一个 PR 中提交，而不是为每个应用单独创建 PR。无视此规则可能导致这些 PR 被作为垃圾信息拒绝。
