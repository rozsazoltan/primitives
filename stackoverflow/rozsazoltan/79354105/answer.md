# Stack Overflow Question 79354105 — Answers

- Question ID: 79354105
- Question title: What is this "chain" icon that appeared in the gutter of VS Code for me recently?
- Question URL: https://stackoverflow.com/questions/79354105/what-is-this-chain-icon-that-appeared-in-the-gutter-of-vs-code-for-me-recently
- Question author: João Pedro Felizardo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79354178
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79354105/what-is-this-chain-icon-that-appeared-in-the-gutter-of-vs-code-for-me-recently/79354178#79354178
- Question author: João Pedro Felizardo

### Answer Markdown

There is an issue related to this in the GitHub repository: [microsoft/vscode #237740 issue](https://github.com/microsoft/vscode/issues/237740)

> Turning off PL/SQL, PostgreSQL or any extension that depends on them worked for me

> It's a bug in the [vscode-database-client](https://github.com/cweijan/vscode-database-client) extension `v8.1.1`, see [cweijan/vscode-database-client#1392](https://github.com/cweijan/vscode-database-client/issues/1392).
> 
> Installing `v8.1.0` fixes it.
> 
> ![Image](https://github.com/user-attachments/assets/98232c63-f5d9-4241-86c0-d1c952b20eb7)

By the way, this icon is mentioned in the description of the add-on. It seems that on [January 14, 2025, a version 8.1.2 update](https://marketplace.visualstudio.com/items?itemName=cweijan.vscode-postgresql-client2) was recently released.

> **Execute SQL Query**
> 
> In the Database Explorer panel, click the Open Query button.
> 
> ![cweijan.vsocde-postgresql-client2-icon-in-first-line](https://doc.database-client.com/images/newquery.jpg)
