---
title: "Dad Joke"
summary: "A tiny agent skill with a Bash script, eight dad jokes and no network calls. A test project you can also run from the command line."
role: "Creator"
createdAt: "2026-11-18T16:49:26Z"
year: "2026"
stack: ["Bash", "Agent Skills"]
githubLink: "https://github.com/nearbycoder/dummy-skills-test"
featured: false
accent: "amber"
draft: false
image: "/images/projects/dad-joke-skill.webp"
imageAlt: "Terminal output from three runs of dad-joke.sh, including “Why did the scarecrow learn Bash? He wanted to work in a different field.”"
imageCaption: "Three calls to the script in dummy-skills-test, run locally in Bash."
---

In 2021 I put [a dad joke on a schedule](/projects/dadjokes-slack-bot/). It took a Lambda function, a joke API and a Slack bot. For this little experiment, the entire joke supply fits in a Bash array.

## One skill, two files

The [skill directory](https://github.com/nearbycoder/dummy-skills-test/tree/main/skills/dad-joke) contains a `SKILL.md` file for the agent and a script that works on its own. From the root of the repository you can run it directly.

```bash
./skills/dad-joke/scripts/dad-joke.sh
```

Bash supplies a random number through `$RANDOM`. The script divides it by the number of jokes, takes the remainder as an array index and prints that entry. With eight jokes the result is always between zero and seven. Nothing keeps track of the last pick, so a joke can come up twice in a row.

The repository is called [dummy-skills-test](https://github.com/nearbycoder/dummy-skills-test). The whole thing landed in one commit on November 18, 2026.
