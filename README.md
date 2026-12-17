# Haoyi Zhang · Academic homepage

This repository serves a bilingual static homepage through GitHub Pages. Edit
`content.cjs` for public references, `research.cjs` for project summaries, and
`papers.cjs` for research notes. `graphics.cjs` generates the four paper diagrams; `paths.svg` is decorative. Styles and progressive enhancements are in
`portfolio.css` and `portfolio.js`.
Regenerate the HTML with:

```sh
node build-homepage.cjs
node test-homepage.cjs
```

The English and Chinese pages show the complete publication record by default. The current projects and collaborator sections link back to the relevant records. Searching includes the full bibliography. With JavaScript disabled, all works and the navigation remain visible.
The homepage does not distribute a copy of the application CV.
Only public-profile material belongs in this repository.
Keep published citations, public manuscripts, research talks, and SRC decisions
separate. An accepted abstract does not establish attendance, an award, or
publication. Link to public artifacts without copying private certificates,
decision notices, or anonymous submissions into this repository.
