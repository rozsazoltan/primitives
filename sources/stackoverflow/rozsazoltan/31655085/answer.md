# Stack Overflow Question 31655085 — Answers

- Question ID: 31655085
- Question title: Database on a personal GitHub Pages
- Question URL: https://stackoverflow.com/questions/31655085/database-on-a-personal-github-pages
- Question author: Paran0a
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79423483
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/31655085/database-on-a-personal-github-pages/79423483#79423483
- Question author: Paran0a

### Answer Markdown

GitHub Pages is a static site on its own, as many have already pointed out. There are a few workarounds for using an external database, but why not rely on a public repository's issue tracker? Programmatically, we can read any issue from a repository.

* [GitHub REST API](https://docs.github.com/en/rest)
* [List repository issues](https://docs.github.com/en/rest/issues/issues?apiVersion=2022-11-28#list-repository-issues)
* [Get an issue](https://docs.github.com/en/rest/issues/issues#get-an-issue)

If the database is just needed for a blog-like page or a dynamic news page on GitHub Pages, you can create a script that queries the issues from your public repository and lists them as posts. By clicking on one of these posts, you can load the issue content and also display the comments as replies.

You don't actually need a data entry interface for your blog, since you can do that directly in your GitHub public repository.

#### Querying GitHub issues from a repository

Here, by following the API documentation, you can specify which issues written by a particular username you want to query, or which issues with specific labels you want to fetch, or you can sort them, etc.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const username = 'laravel';
    const repo = 'framework';

    async function getIssues(page = 1, perPage = 10) {
      try {
        // Query issues
        const response = await axios.get(`https://api.github.com/repos/${username}/${repo}/issues`, {
          params: {
            page: page,
            per_page: perPage,
          }
        });

        if (response.data.length === 0) {
          console.log('No more issues.');
          return;
        }

        console.log(`Issues on page ${page} (total ${response.data.length} results):`);
        response.data.forEach(issue => {
          console.log(`#${issue.number}: ${issue.title} - ${issue.html_url}`);
        });
      } catch (error) {
        console.error('Error fetching issues:', error);
      }
    }

    // Fetch the first 10 issues
    getIssues(1, 10);

    // Fetch the second 10 issues
    getIssues(2, 10);

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>


<!-- end snippet -->

#### Querying an issue with comments

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const username = 'laravel';
    const repo = 'framework';

    async function getIssueDetails(issueNumber) {
      try {
        // Query the issue
        const issueResponse = await axios.get(`https://api.github.com/repos/${username}/${repo}/issues/${issueNumber}`);
        console.log(`Issue #${issueResponse.data.number}: ${issueResponse.data.title}`);
        console.log(`Description: ${issueResponse.data.body}`);

        // Query the comments for the issue
        const commentsResponse = await axios.get(issueResponse.data.comments_url);
        if (commentsResponse.data.length === 0) {
          console.log('No comments.');
        } else {
          console.log(`Comments:`);
          commentsResponse.data.forEach(comment => {
            console.log(`- ${comment.user.login}: ${comment.body}`);
          });
        }
      } catch (error) {
        console.error('Error fetching issue details:', error);
      }
    }

    // Example: Query issue #5
    getIssueDetails(5);

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>


<!-- end snippet -->

#### Markdown renderer

To display the content, you just need a markdown renderer.

* [marked.js](https://marked.js.org/)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.getElementById('output').innerHTML = marked.parse(`
      # Marked in browser\n
      \n
      \`\`\`\n
      const example = "hello world";\n
      \`\`\`\n
      \n
      Rendered by **marked**.
    `);

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>

    <div id="output"></div>

<!-- end snippet -->
