# Role Lens

Turn a technical job description into a Boolean search and a set of first-call questions. Role Lens runs locally in one HTML file. No account, package installation or API key is needed.

**Status** · v0.1.0 is an early, rule-based prototype for recruiters. The three examples are fictional. The project does not collect usage data or claim any external adoption.

## Try it in a minute

1. Download this repository using **Code → Download ZIP**, extract it and open **index.html** in a modern browser.
2. Start with the low-latency C++ example. It describes multithreading as optional. Click **Multithreading** to take it out of the search.
3. Compare the result with the hiring manager's priorities. Add a custom skill or deselect another term to widen the search.
4. Use **Copy search** for a sourcing platform or **Save brief** for a plain-text file containing the query and screening prompts.

Choosing a different example or using **Clear all** resets your edits. Custom skills stay selected when you edit the description directly. Use **Clear all** before starting another role.

## Why this exists

A recruiter looking for low-latency engineers might search only for “C++20” and miss someone who writes “C++17” or “CPP”. That same search can become too restrictive if the recruiter includes every optional technology in the brief. Role Lens makes the keyword choices editable and shows the resulting search as you work.

For example, entering “Linux and K8s” produces the following search.

```text
"Linux" AND ("Kubernetes" OR "K8s")
```

One of the suggested screening prompts is “What signals did you use to troubleshoot a failed Kubernetes rollout?”

## How it works

- The built-in dictionary groups technical aliases into 24 concepts. The matching code ignores case and handles punctuation such as the plus signs in C++ and kdb+.
- Selected concepts are joined with AND. Related spellings within a concept are joined with OR. Custom skills are quoted literally.
- Each built-in concept has a hand-written question. A custom term gets a generic follow-up prompt.
- The page has no analytics, backend or external scripts. It does not save descriptions to local storage. Downloaded briefs and clipboard contents can include custom terms, so keep confidential details out of the tool.

## Limitations

Review every term. The tool cannot tell whether a skill is optional, negated or required. Related versions may have different requirements. Short aliases such as ML and CPP can have unrelated meanings. Search syntax varies by platform. The tool does not parse résumés, rank applicants or make hiring recommendations.

## Development

The matching functions and interface live in separate script blocks in **index.html**. With Node.js 20 or later, run the tests from the project folder.

```sh
node --test engine.test.cjs
```

To contribute a skill, add a list of aliases and a practical question to the skills array. Include a test with a fictional job description and check for accidental matches. Please keep real candidate and client information out of examples and issues.

Possible next steps include warnings for optional terms, more examples for trading infrastructure roles and recruiter feedback on question quality. These are ideas for future releases.

## License

[MIT](LICENSE)
