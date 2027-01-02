# Bored in Amsterdam w/ Mustapha

A single static page that opens several URLs in new tabs from one shareable link. Without a hash it shows the default list (`DEFAULT` in `index.html`). Add `#new` to the address to make your own link.

Live: https://haadimn.github.io/bored-in-amstie/

## Landing page text

`content.md` is shown on the bare address. It supports headings, `- ` lists, paragraphs and `[links](https://…)`. Leave a blank line between blocks.

## Hash format

```
#name=Morning&u=https%3A%2F%2Fexample.com%2F&u=https%3A%2F%2Fexample.org%2F
```

- `u`: a URL-encoded `http:` or `https:` URL. Repeat it for each tab. Other schemes are ignored.
- `name`: optional heading and page title.

## Popups

Browsers usually block all but the first tab. Allow popups for the site and click the button again, or use the links on the page.

## Warning

**Do not include URLs that contain tokens or passwords.** Everyone who gets the link can read every URL in it, and the link can stay in browser history and chat logs.
