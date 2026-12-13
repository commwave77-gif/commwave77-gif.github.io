# 물결커뮤니케이션즈 자체 웹사이트 (commwave-site)

Wix 유료 플랜 대신 **호스팅비 0원 정적 사이트**로 만든 `www.commwave.co.kr` 홈페이지입니다.
GitHub Pages 또는 Cloudflare Pages에 폴더째 올리면 바로 서비스됩니다.

---

## 1. 폴더 구조

```
commwave-site/
├── index.html                     영문 메인  (글로벌 테크 기업 타깃)
├── ko/index.html                  한국어 메인 (국내 IT·B2B 기업 타깃)
├── blog/
│   ├── index.html                 영문 인사이트 목록
│   ├── korea-it-pr-agency-faq/
│   ├── korea-market-entry-2026-pr-b2b-marketing-playbook/
│   └── korea-localization-marketing-strategy/
├── ko/blog/                       한국어 인사이트 (같은 3편, 한국어판)
├── 404.html                       없는 페이지 안내
├── assets/
│   ├── css/site.css               전체 디자인 (색·간격·반응형)
│   ├── js/site.js                 메뉴·스크롤·문의 폼
│   ├── img/                       로고, 파비콘, OG 카드(1200×630)
│   └── clients/                   고객사 로고 42개 (로컬 저장, 외부 링크 없음)
├── robots.txt                     검색·AI 크롤러 허용
├── sitemap.xml                    한/영 상호 hreflang 포함
├── llms.txt                       AI 검색용 회사 요약 (고객사명 미기재)
├── CNAME                          www.commwave.co.kr
└── .nojekyll                      GitHub Pages 처리 방지
```

- 모든 이미지·CSS·JS가 로컬에 있어 **깨지는 외부 링크가 없습니다.**
- 폰트만 Google Fonts CDN을 쓰고, 실패하면 시스템 폰트로 자동 대체됩니다.

## 2. 로컬에서 미리보기

```bash
cd commwave-site
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

## 3. 배포 — GitHub Pages (무료)

1. GitHub에 새 저장소를 만듭니다 (예: `commwave-site`, Public).
2. 이 폴더 내용을 그대로 올립니다.

   ```bash
   cd commwave-site
   git init
   git add .
   git commit -m "WAVE Communications Korea website"
   git branch -M main
   git remote add origin https://github.com/<계정>/commwave-site.git
   git push -u origin main
   ```

3. 저장소 **Settings → Pages**에서 Source를 `Deploy from a branch` → `main` / `/ (root)` 로 저장합니다.
4. `CNAME` 파일이 이미 들어 있어 커스텀 도메인이 `www.commwave.co.kr`로 잡힙니다.
   **Settings → Pages → Custom domain**에 `www.commwave.co.kr`가 보이는지 확인하고
   `Enforce HTTPS`를 켭니다.
5. DNS(블루웹 등 도메인 관리 화면)에서:

   | 호스트 | 타입 | 값 |
   |---|---|---|
   | `www` | CNAME | `<계정>.github.io` |
   | `@` (루트) | A | `185.199.108.153` · `185.199.109.153` · `185.199.110.153` · `185.199.111.153` |

   > 기존 `www` 레코드(현재 Wix를 감싼 프레임셋)를 지우고 위 값으로 바꿔야 합니다.
   > DNS 반영은 보통 10분~24시간 걸립니다.

6. `https://www.commwave.co.kr` 접속 → 정상 표시 확인.

### Cloudflare Pages로 올리는 경우

- **Workers & Pages → Create → Pages → Upload assets**에서 이 폴더를 통째로 업로드하면 끝입니다.
- 커스텀 도메인에 `www.commwave.co.kr`를 추가하고, Cloudflare가 안내하는 CNAME 레코드를 DNS에 넣습니다.

## 4. 문의 폼 동작 방식

정적 사이트라 서버가 없습니다. `문의 보내기`를 누리면 **방문자의 메일 앱에 내용이 채워진 채로**
`lifelife@commwave.co.kr` 앞으로 열립니다. 전송은 방문자가 직접 합니다.
나중에 폼을 서버로 받고 싶다면 Formspree·Google Forms·Cloudflare Pages Functions 중 하나를 붙이면 됩니다.

## 5. 내용 수정 방법

- **문구·섹션**: `index.html`(영문), `ko/index.html`(한국어)에서 해당 부분을 직접 고칩니다.
- **색·여백·글꼴 크기**: `assets/css/site.css` 맨 위 `:root` 변수만 바꾸면 전체에 반영됩니다.
  - `--navy` `#0F172A`, `--purple` `#532563`, `--violet` `#6D28D9`
- **고객사 로고 추가/교체**: `assets/clients/`에 PNG를 넣고 `index.html`·`ko/index.html`의
  `<ul class="logo-grid">` 안 `<li><img …></li>`를 추가·수정합니다. (가로 600px 이하 권장)
- **블로그 글 추가**: `blog/<주소>/index.html`을 기존 글 하나 복사해 만들고
  제목·본문·`<title>`·`canonical`·`hreflang`·JSON-LD를 바꾼 뒤, 목록(`blog/index.html`)과
  `sitemap.xml`에 한 줄씩 추가합니다.
- **연락처·주소**: 두 메인 페이지의 `Get In Touch` / `문의하기` 섹션과 푸터에 함께 들어 있습니다.

## 6. SEO / AI 검색 설정

| 파일 | 역할 |
|---|---|
| `robots.txt` | 전체 허용 + GPTBot·ClaudeBot·PerplexityBot·Google-Extended 허용 |
| `sitemap.xml` | 한/영 10개 URL + `hreflang` 상호 연결 |
| `llms.txt` | AI 크롤러용 회사·서비스·연락처 요약 (특정 고객사명 없음) |
| 각 페이지 `<head>` | `canonical`, `hreflang(en/ko/x-default)`, `og:*`, `twitter:*`, JSON-LD |

JSON-LD는 메인에 `Organization` + `ProfessionalService` + `WebSite`,
글에는 `BlogPosting` + `BreadcrumbList`, FAQ 글에는 `FAQPage`가 들어 있습니다.

**배포 후 할 일**

1. Google Search Console·Bing Webmaster Tools에 `https://www.commwave.co.kr/` 속성 추가 → `sitemap.xml` 제출
2. 네이버 서치어드바이저에 사이트 등록 + 사이트맵 제출
3. 기존 Wix 사이트(`lifelife5.wixsite.com/new2`)는 당분간 그대로 두고, 새 사이트가 안정되면 정리
4. 각 디렉터리(Clutch·TechBehemoths·LinkedIn·Sortlist)의 웹사이트 URL이 `www.commwave.co.kr`인지 재확인

## 7. 검증 결과 (2026-12-13)

- 내부 링크 373개 · 이미지 43개: **깨짐 0건**
- 콘솔 오류 0건, 가로 스크롤 넘침 0건 (1440 / 820 / 390px)
- 스크린샷: `commwave/2026-12-13_자체웹사이트_미리보기/`
  - `home-en_desktop.png`, `home-ko_desktop.png`, `home-en_mobile.png`, `home-ko_mobile.png`,
    `home-en_tablet.png`, `blog-en_desktop.png`, `article-faq-en_desktop.png`,
    `article-playbook-ko_desktop.png`, `404_desktop.png`, `home-en_mobile_menu.png`
