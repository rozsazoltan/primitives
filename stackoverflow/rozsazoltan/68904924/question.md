# Stack Overflow Question 68904924

- Question ID: 68904924
- Title: Disable VSCode Extensions in user settings
- URL: https://stackoverflow.com/questions/68904924/disable-vscode-extensions-in-user-settings
- Question author: Nenzo
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm building a VSCode appliance in docker with multiple pre-installed extensions.
By default the extensions get enabled when a session is created including a settings file in $HOME/.local/share/code-server/User/state/<sessionid>.json.
When I disable an extension in the UI the extension gets an entry in this config file meaning that it is disabled.

Is there a way to disable an extension before a session is created?
I was looking at the $HOME/.local/share/code-server/User/settings.json file but in the documentation I can't see an attribute for that.

thanks in advance
