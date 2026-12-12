# Plan every task in `plan/`

Every task gets a plan file before any work starts, and the file moves as the work moves. A look at `plan/` then shows what is open, what is half done, and what is finished.

`plan/` is gitignored. It lives only in your local checkout, is never committed, and each person working on the repository keeps their own.

## Where `plan/` lives

Always use `plan/` at the root of the **main checkout**, even when you work in a worktree, so every task of one person sits in one place. From inside any worktree, find it with:

```bash
plan="$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/plan"
mkdir -p "$plan"/{todo,steps,steps-done,done}
```

## Folders and file names

| Folder | Holds | File name |
| --- | --- | --- |
| `plan/todo/` | A task that is not finished | `<YYYY-mm-DD_HH-MM-SS>_<task>.md` |
| `plan/steps/` | A step of a task that is not finished | `<NNN>_<YYYY-mm-DD_HH-MM-SS>_<task>.md` |
| `plan/steps-done/` | A finished step | the same name it had in `plan/steps/` |
| `plan/done/` | A finished task | the same name it had in `plan/todo/` |

- `<YYYY-mm-DD_HH-MM-SS>` is the moment the task started, from `date +%Y-%m-%d_%H-%M-%S`. All steps of a task carry the task's timestamp, so the timestamp ties each step to its task.
- `<task>` is what you want to do, in lowercase kebab-case: `add-vehicle-capacity-api`. Use the same `<task>` in the task file and in every step file.
- `<NNN>` is the step number, three digits from `001`, in the order the steps run.

Example for one task:

```text
plan/todo/2026-12-12_14-16-39_add-vehicle-capacity-api.md
plan/steps/001_2026-12-12_14-16-39_add-vehicle-capacity-api.md
plan/steps/002_2026-12-12_14-16-39_add-vehicle-capacity-api.md
plan/steps-done/...   (each step moves here when it is done)
plan/done/2026-12-12_14-16-39_add-vehicle-capacity-api.md   (when the whole task is done)
```

## The rule

1. **When a task starts, write `plan/todo/<timestamp>_<task>.md`.** Write it before you change any file. Say what was asked, in the user's words, what done means, and the branch or worktree you use.
2. **Break the task into steps in `plan/steps/`.** Write one file per step, `001_<timestamp>_<task>.md`, `002_...`, and so on. Each step says what to do, which files it touches, and how to check it. Add, split, or renumber steps that are still open when the plan changes, and note the change in the task file.
3. **When a step is done, move it to `plan/steps-done/`.** Use `mv`, keep the name, and add a line at the end that says what you did and how you checked it. Move each step as soon as it is done, not all at the end.
4. **When every step is done, move the task to `plan/done/`.** Only when `plan/steps/` holds no step of that task and the checks in [`workflow.md`](workflow.md) passed. Add a short result at the end: what changed, what you verified, and what you did not test.

If you stop before the task is done, leave the files where they are. The next session reads `plan/todo/` and `plan/steps/` and picks up from there.

## Templates

Task file:

```markdown
# <Task in a few words>

Started: <YYYY-mm-DD HH:MM:SS>
Branch: <feat/short-name> in <worktree path>

## Asked
<What the user asked for.>

## Done when
<What must be true when the task is finished.>

## Result
<Filled in when the task moves to plan/done/.>
```

Step file:

```markdown
# <NNN> <Step in a few words>

Task: <YYYY-mm-DD_HH-MM-SS>_<task>

## Do
<What to change, and in which files.>

## Check
<How to tell the step works.>

## Did
<Filled in when the step moves to plan/steps-done/.>
```
