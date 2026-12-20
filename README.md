# context-counter

A Claude Code mod that shows how full the context window is, in a row above the prompt:

```
Context 12% · 120k / 1M  ▰▰▱▱▱▱▱▱▱▱
```

The bar turns amber at 60% and red at 80%. It updates after every turn and shows in the Claude desktop app's Code tab, where a `statusLine` command is not shown. In the terminal it stays hidden; use a `statusLine` command there.

## Install

At the prompt of a terminal Claude Code session:

```
/plugin install context-counter --marketplace andi/context-counter
```

From a shell:

```
claude plugin install context-counter --marketplace andi/context-counter
```

Answer `y` to add the marketplace, then pick a scope (user scope makes it show in all of the desktop app's local sessions).

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `andi/context-counter`, then Add plugin.
