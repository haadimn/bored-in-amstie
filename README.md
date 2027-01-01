# Multi-link

A single static page that opens several URLs in new tabs from one shareable link. Open the page without a hash to make a link.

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
