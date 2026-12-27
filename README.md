# emregemici.com

Personal site of Emre Gemici, computer engineer and mobile app developer.
Plain HTML, CSS and JavaScript, no build step, hosted on Vercel.

- `site/index.html`: Turkish page, the source of the structure
- `site/en/index.html`: English page, generated from the Turkish one. Do not edit it by hand
- `uret_en.py`: generates the English page and stops if any Turkish text is left

```bash
python3 uret_en.py                          # after changing site/index.html
python3 -m http.server 8790 --directory site
```
