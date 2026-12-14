# stargazers-log

A log of the repositories I've starred.

## Data Structure (`events.json`)

The `events.json` file contains an array of starred repository objects:

```json
[
  { "name": "octocat/Hello-World", "starred": "2024-01-15" }
]
```

### Fields

- `name` (`string`): GitHub repository name in `owner/repo` format.
- `starred` (`string`): ISO 8601 formatted date (`YYYY-MM-DD`) indicating when the repository was starred.

*Note: Standard JSON does not support comments (`//` or `/* */`). Adding comments inside `events.json` will cause JSON parsing errors in web browsers (`JSON.parse`).*
