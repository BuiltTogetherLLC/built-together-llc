# Built Together LLC

Marketing website for Built Together LLC, a veteran owned custom heat-press apparel shop serving customers all over the United States.

The only contact method on this site is email: [office@builttogetherllc.com](mailto:office@builttogetherllc.com).

## Preview

```bash
npm run build
npm run preview
```

Then open [http://127.0.0.1:4173](http://127.0.0.1:4173).

For a quick local look without the build step:

```bash
npm run dev
```

## Quote form

The Request a Quote form does not use a backend. Submitting it opens a `mailto:` link to `office@builttogetherllc.com` with the form fields filled in.

## Deploy

This is a static site. After `npm run build`, publish the `dist/` folder to any static host, or point the host at the project root. `index.html` is the entry page.

## Brand files

The BT monogram in `assets/bt-mark.svg` is the site mark. If the original traced logo files are available, replace that SVG and regenerate the favicon from the official mark.
