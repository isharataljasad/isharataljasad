from pathlib import Path
import re,json,hashlib,shutil
ROOT=Path(__file__).resolve().parent.parent
source=(ROOT/'src/baseline.html').read_text(encoding='utf-8')
css=re.search(r'<style>([\s\S]+?)</style>',source)[1]
runtime=re.search(r'<script type="module">([\s\S]+?)</script>',source)[1]
overrides=(ROOT/'src/redesign.js').read_text(encoding='utf-8')
needle='rd("/src/main.js")'
assert runtime.count(needle)==1,'Application entry point must be unique'
runtime=runtime.replace(needle,overrides+'\n'+needle)
new_css=(ROOT/'src/redesign.css').read_text(encoding='utf-8')
dist=ROOT/'public'
(dist/'assets').mkdir(parents=True,exist_ok=True)
(dist/'assets/platform.css').write_text(css+'\n'+new_css,encoding='utf-8')
(dist/'assets/platform.js').write_text(runtime,encoding='utf-8')
build_id=hashlib.sha256((runtime+new_css).encode()).hexdigest()[:12]
page=f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#42217d"><meta name="description" content="بوصلة الباحث، منصة عربية تفاعلية لفهم المناهج واستكشاف القرارات البحثية."><meta name="rc-build" content="{build_id}"><title>بوصلة الباحث | Researcher’s Compass</title><link rel="icon" type="image/svg+xml" href="/assets/favicon.svg"><link rel="stylesheet" href="/assets/platform.css?v={build_id}"></head><body><div id="root"><p style="padding:60px;text-align:center">بوصلة الباحث — يجري تحميل المنصة…</p></div><noscript>تحتاج المنصة إلى تفعيل JavaScript لتشغيل الأدوات التفاعلية.</noscript><script type="module" src="/assets/platform.js?v={build_id}"></script></body></html>'''
(dist/'index.html').write_text(page,encoding='utf-8')
(dist/'404.html').write_text(page,encoding='utf-8')
(dist/'site').mkdir(exist_ok=True)
(dist/'site/index.html').write_text(page,encoding='utf-8')
(dist/'assets/favicon.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#42217d"/><path d="M18 17h28v12H30v18H18z" fill="#dcff72"/><circle cx="42" cy="42" r="7" fill="#ff9c89"/></svg>',encoding='utf-8')
(dist/'assets/modules').mkdir(parents=True,exist_ok=True)
(dist/'assets/img').mkdir(parents=True,exist_ok=True)
for _w in (800,1200,1672):shutil.copyfile(ROOT/f'src/img/hero-{_w}.webp',dist/f'assets/img/hero-{_w}.webp')
shutil.copyfile(ROOT/'src/modules/naturalistic-inquiry.html',dist/'assets/modules/naturalistic-inquiry.html')
shutil.copyfile(ROOT/'src/modules/naturalistic-procedures.html',dist/'assets/modules/naturalistic-procedures.html')
shutil.copyfile(ROOT/'src/modules/naturalistic-study.html',dist/'assets/modules/naturalistic-study.html')
shutil.copyfile(ROOT/'src/modules/naturalistic-check.html',dist/'assets/modules/naturalistic-check.html')
shutil.copyfile(ROOT/'src/modules/ethnography-introduction.html',dist/'assets/modules/ethnography-introduction.html')
shutil.copyfile(ROOT/'src/modules/ethnography-procedures.html',dist/'assets/modules/ethnography-procedures.html')
shutil.copyfile(ROOT/'src/modules/ethnography-study.html',dist/'assets/modules/ethnography-study.html')
shutil.copyfile(ROOT/'src/modules/ethnography-check.html',dist/'assets/modules/ethnography-check.html')
shutil.copyfile(ROOT/'src/modules/survey-introduction.html',dist/'assets/modules/survey-introduction.html')
shutil.copyfile(ROOT/'src/modules/survey-procedures.html',dist/'assets/modules/survey-procedures.html')
shutil.copyfile(ROOT/'src/modules/survey-study.html',dist/'assets/modules/survey-study.html')
shutil.copyfile(ROOT/'src/modules/survey-check.html',dist/'assets/modules/survey-check.html')
shutil.copyfile(ROOT/'src/modules/experimental-introduction.html',dist/'assets/modules/experimental-introduction.html')
shutil.copyfile(ROOT/'src/modules/experimental-procedures.html',dist/'assets/modules/experimental-procedures.html')
shutil.copyfile(ROOT/'src/modules/experimental-study.html',dist/'assets/modules/experimental-study.html')
shutil.copyfile(ROOT/'src/modules/experimental-check.html',dist/'assets/modules/experimental-check.html')
shutil.copyfile(ROOT/'src/modules/longitudinal-introduction.html',dist/'assets/modules/longitudinal-introduction.html')
shutil.copyfile(ROOT/'src/modules/longitudinal-procedures.html',dist/'assets/modules/longitudinal-procedures.html')
shutil.copyfile(ROOT/'src/modules/longitudinal-study.html',dist/'assets/modules/longitudinal-study.html')
shutil.copyfile(ROOT/'src/modules/longitudinal-check.html',dist/'assets/modules/longitudinal-check.html')
shutil.copyfile(ROOT/'src/modules/historical-introduction.html',dist/'assets/modules/historical-introduction.html')
shutil.copyfile(ROOT/'src/modules/historical-procedures.html',dist/'assets/modules/historical-procedures.html')
shutil.copyfile(ROOT/'src/modules/historical-study.html',dist/'assets/modules/historical-study.html')
shutil.copyfile(ROOT/'src/modules/historical-check.html',dist/'assets/modules/historical-check.html')
shutil.copyfile(ROOT/'src/modules/delphi-introduction.html',dist/'assets/modules/delphi-introduction.html')
shutil.copyfile(ROOT/'src/modules/delphi-procedures.html',dist/'assets/modules/delphi-procedures.html')
shutil.copyfile(ROOT/'src/modules/delphi-study.html',dist/'assets/modules/delphi-study.html')
shutil.copyfile(ROOT/'src/modules/delphi-check.html',dist/'assets/modules/delphi-check.html')
shutil.copyfile(ROOT/'src/modules/systematic-review-introduction.html',dist/'assets/modules/systematic-review-introduction.html')
shutil.copyfile(ROOT/'src/modules/systematic-review-procedures.html',dist/'assets/modules/systematic-review-procedures.html')
shutil.copyfile(ROOT/'src/modules/systematic-review-study.html',dist/'assets/modules/systematic-review-study.html')
manifest={'name':'بوصلة الباحث','build':build_id,'preserved_tools':['compass','challenge','compare','toolkit','descriptive','quasi-experimental'],'new_library_entries':['quantitative','qualitative','mixed-methods','other-methods'],'modules':{'naturalistic':['introduction','procedures','study','check'],'ethnographic':['introduction','procedures','study','check'],'survey':['introduction','procedures','study','check'],'experimental':['introduction','procedures','study','check'],'longitudinal':['introduction','procedures','study','check'],'historical':['introduction','procedures','study','check'],'delphi':['introduction','procedures','study','check']},'partial_modules':{'systematic-review':['introduction','procedures','study']}}
(dist/'release.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
print(json.dumps(manifest,ensure_ascii=False))
