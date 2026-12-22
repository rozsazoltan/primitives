# Stack Overflow Question 64419695 — Answers

- Question ID: 64419695
- Question title: use github action workflow file of another repository
- Question URL: https://stackoverflow.com/questions/64419695/use-github-action-workflow-file-of-another-repository
- Question author: sab
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78960207
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/64419695/use-github-action-workflow-file-of-another-repository/78960207#78960207
- Question author: sab

### Answer Markdown

This can be done with the following code. If you need to reference a private repository, make sure that both repositories are owned by the same entity.

* [`jobs.<job_id>.steps[*].uses`](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions#jobsjob_idstepsuses)

```yml
name: Example Workflow
on:
  <your preferences when call it>

jobs:
  example:
    uses: <username>/<repository>/path/to/example-workflow-from-another-repo.yml@<branch-name>
    with:
      repository-name: ${{ github.repository }}
      another-inputs: value
    secrets:
      token: ${{ secrets.GITHUB_TOKEN }}
```

I usually recommend having a central repository per user and organization, for example, `.github` or `.github-private`, where you place these workflows. Then, you can reference these workflows from any other repository.
