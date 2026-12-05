# 홈페이지 수정 방법

사이트 전체 내용은 `_src/site.html` 한 파일에 있습니다. 아래 페이지는 이 파일에서 **자동으로 생성**되므로 직접 고치지 마세요.

| 주소 | 생성 파일 | 담는 섹션 (`data-page`) |
|---|---|---|
| `/` | `index.html` | `home`, `news` (소식·문의) |
| `/regenerative-medicine/` | `regenerative-medicine/index.html` | `regeneration` |
| `/precision-oncology/` | `precision-oncology/index.html` | `oncology` |
| `/cell-banking/` | `cell-banking/index.html` | `cellbank` |
| `/research/` | `research/index.html` | `rnd` |

수정 순서:

1. `_src/site.html`을 고칩니다. 링크는 지금처럼 `#io-response` 같은 섹션 id로 적으면, 빌드할 때 다른 페이지의 섹션이면 `../precision-oncology/#io-response`처럼 실제 주소로 바뀝니다.
2. `python3 _src/build.py`를 실행합니다. 5개 페이지와 `sitemap.xml`이 다시 만들어집니다.
3. 생성된 파일까지 함께 커밋하고 push합니다.

페이지별 검색 제목·설명은 `_src/build.py`의 `PAGES`에서 바꿉니다. `_`로 시작하는 폴더는 GitHub Pages가 공개하지 않습니다.
