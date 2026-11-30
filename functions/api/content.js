import { json, isAdmin, keepPrevious } from "./_lib.js";

// Full-site content document (KV key "content"). Public pages render their baked-in
// static seed first (SEO / no-JS), then site.js overrides from this document. The
// admin (TOTP) edits and writes it. DEFAULT mirrors the static seed content so an
// empty site and a fresh admin start identical. The site is English-only.
const KEY = "content";
const MAXSTR = 4000;   // per string field
const MAXARR = 60;     // per collection
const HANGUL = /[가-힣]/;

// ── helpers to keep DEFAULT compact ─────────────────────────────────────────
const link = (label, href) => ({ label, href });

const DEFAULT = {
  "version": 48,
  "global": {
    "brand": {
      "name": "Jimmy Park",
      "roleline": "Communications & Marketing · Content Strategy & Production · Practical AI"
    },
    "footer": {
      "tagline": "PURPOSE FIRST. THE RIGHT MEDIUM. BUILT FOR USE.",
      "copyright": "© 2026 Jimmy Park"
    },
    "contact": {
      "email": "hello@jimmypark.net",
      "phone": "+82 10.2646.1635",
      "linkedin": "https://www.linkedin.com/in/jimmy1420",
      "instagram": "https://www.instagram.com/jimmypark.0206/",
      "orcid": "https://orcid.org/0009-0000-5227-620X",
      "location": "Korea · Korean / English"
    },
    "seo": {
      "title": "Jimmy Park | Communications, Content Strategy and Production",
      "desc": "Jimmy Park is a Korea-based communications and marketing professional connecting content strategy with video, photography and live broadcasts. He also builds websites and workflow tools with AI and works across international teams."
    }
  },
  "pages": {
    "home": {
      "meta": {
        "title": "Jimmy Park | Communications, Content Strategy and Production",
        "desc": "Jimmy Park is a Korea-based communications professional: films, photography, live broadcasts, AI-built websites, lectures and international Scouting."
      },
      "order": [
        "hero",
        "selected",
        "activities",
        "snapshot",
        "projects",
        "approach",
        "cta"
      ],
      "hidden": [],
      "sections": {
        "hero": {
          "eyebrow": "Communications & Marketing",
          "title": "Clear content for complex subjects.",
          "lead": "I turn complex subjects into clear content, from strategy to video, photography and live broadcasts.",
          "ctaPrimary": {
            "label": "View media work",
            "href": "/work"
          },
          "ctaGhost": {
            "label": "Start a project",
            "href": "/contact?subject=Project"
          },
          "image": "/assets/img/jimmy-park-portrait-960.jpg",
          "badge": "Jimmy Park",
          "caption": "Content strategy · Production · Practical AI",
          "captionRight": "Based in Korea",
          "proof": "Work for and with Samsung Tech Conference · KB Life · Daekyo Newif · Seocho Cultural Foundation · Good Neighbors International · Korea Scout Association.",
          "proofPress": { "label": "Photographs published in SBS News, ETNews and 6 more outlets", "href": "/press" },
          "scope": [
            { "label": "Films", "href": "/work" },
            { "label": "Photography", "href": "/press" },
            { "label": "Websites & AI tools", "href": "/dev" },
            { "label": "Lectures", "href": "/lecture" },
            { "label": "Global Scouting", "href": "/scouting" }
          ]
        },
        "snapshot": {
          "rows": [
            {
              "label": "Content & media",
              "value": "BP Media · Founder, 2026–"
            },
            {
              "label": "Education",
              "value": "Korea Dream Path · Technical Lead, AI & Learning Platforms, 2026.05–"
            },
            {
              "label": "Teaching",
              "value": "Halla University co-instructor, 2020–2021 · Author, 2021"
            },
            {
              "label": "Asia-Pacific",
              "value": "APR Communication & Partnership Sub-committee · 2nd Vice-Chair, 2025–2028"
            },
            {
              "label": "International fieldwork",
              "value": "25th World Scout Jamboree · Deputy Head of Media Dept., 2022–2023"
            },
            {
              "label": "Creative tech",
              "value": "Adobe Korea · Premiere Pro Prerelease Advisor, 2021–"
            },
            {
              "label": "Global network",
              "value": "DCN Global · Member, 2025.06–"
            },
            {
              "label": "Based in",
              "value": "Korea · Korean / English"
            }
          ],
          "eyebrow": "About Jimmy Park",
          "title": "Who is Jimmy Park?",
          "body": "I’m Jimmy Park (박지민, Park Jimin), a Korea-based communications and marketing professional working across content strategy, video, photography and live broadcasts. At THE MIM, I managed filming and delivery for 385 closed schools. At Knowhow Media, I shaped channel formats around audience feedback and led production and publishing; the SoulWorker channel our team ran grew from 2,500 to 4,400 subscribers (+76%) in its first six months.",
          "detail": "I also build websites, publishing systems and workflow tools with AI-assisted development. My international Scouting roles add regional communications, volunteer leadership and collaboration across languages and organizational cultures. I work in Korean and English, and every project credit and dated role on this site is documented."
        },
        "activities": {
          "eyebrow": "Why work with me",
          "title": "One person who can connect the brief, the medium, and the finish.",
          "items": [
            {
              "kicker": "01 / Judgment",
              "title": "Purpose before format",
              "desc": "I start with who the work is for and what should change, then choose the form that serves that goal.",
              "tags": [
                "Audience",
                "Purpose",
                "Right medium"
              ],
              "href": "#approach",
              "accent": "burgundy"
            },
            {
              "kicker": "02 / Ownership",
              "title": "From first brief to working result",
              "desc": "I can stay with the work through planning, production or development, testing, and handover—so the original purpose does not get lost between specialists.",
              "tags": [
                "Planning",
                "Making",
                "Handover"
              ],
              "href": "/dev",
              "accent": "burgundy"
            },
            {
              "kicker": "03 / Range",
              "title": "Media craft meets working systems",
              "desc": "Film direction, learning design, web development, and practical AI are not separate labels here. They are a connected toolkit for moving an idea into use.",
              "tags": [
                "Film",
                "Platforms",
                "AI workflows"
              ],
              "href": "/lecture",
              "accent": "burgundy"
            },
            {
              "kicker": "04 / Context",
              "title": "Work across languages and communities",
              "desc": "Korean and English work, international Scouting roles, and field experience help me listen across professional, cultural, and generational contexts.",
              "tags": [
                "Korean / English",
                "Asia-Pacific",
                "Field experience"
              ],
              "href": "/scouting#roles",
              "accent": "green"
            }
          ]
        },
        "approach": {
          "eyebrow": "How I work",
          "title": "Start with purpose. Choose the medium. Stay through delivery.",
          "steps": [
            {
              "num": "01",
              "title": "Listen",
              "desc": "Clarify who it is for, what should change, and what \"done\" looks like."
            },
            {
              "num": "02",
              "title": "Choose",
              "desc": "Pick the form that fits — a film, a learning experience, an AI workflow or a partnership."
            },
            {
              "num": "03",
              "title": "Build with AI",
              "desc": "Produce and prototype with AI-assisted creation, then test with the people who will use it."
            },
            {
              "num": "04",
              "title": "Hand over",
              "desc": "Deliver the film, platform or workflow with the guidance your team needs to keep going."
            }
          ]
        },
        "projects": {
          "eyebrow": "Ideas and perspective",
          "title": "The thinking and communities behind the work.",
          "feature": {
            "badge": "Content strategy · Global Scouting",
            "sub": "Founder · Scouting media",
            "title": "BP Media",
            "desc": "A Scouting media platform bringing stories, events, and people into a shared editorial space. My work connects field documentation with content planning and international perspectives.",
            "href": "https://bpmedia.net",
            "image": "/assets/img/bp-media-card.jpg"
          },
          "items": [
            {
              "tag": "Professional network",
              "title": "Connect on LinkedIn",
              "desc": "For professional introductions, shared interests and future collaboration.",
              "href": "https://www.linkedin.com/in/jimmy1420",
              "cta": "View LinkedIn profile",
              "image": ""
            },
            {
              "tag": "International collaboration",
              "title": "Global & Scouting",
              "desc": "My dated roles, international experience and Scouting media work.",
              "href": "/scouting",
              "cta": "See Scouting roles",
              "image": ""
            },
            {
              "tag": "Writing & perspective",
              "title": "Read my articles",
              "desc": "Notes on AI responsibility, media, and the choices behind practical work.",
              "href": "/insights",
              "cta": "Read the articles",
              "image": ""
            }
          ]
        },
        "cta": {
          "title": "Have a project, platform, or workflow to consider?",
          "body": "Share the purpose, people involved, and timing. I will suggest a practical next step.",
          "button": {
            "label": "Start a conversation",
            "href": "/contact?subject=Project"
          }
        },
        "selected": {
          "eyebrow": "Selected work",
          "title": "Content, films and tools put into practice.",
          "sitesTitle": "Websites",
          "sites": [
            {
              "id": "korea-dream-path",
              "title": "Korea Dream Path",
              "format": "Own platform · Global education",
              "year": "2026",
              "role": "Technical Lead, AI & Learning Platforms",
              "summary": "I designed and built a platform where students can explore Korean higher education programs and scholarships and apply online.",
              "need": "One place where young people around the world can discover programs and scholarships and apply online.",
              "built": "Program and scholarship pages, an online application flow, member sign-up, news and stories, and an admin console for the team.",
              "stack": "Cloudflare Workers · KV · D1 · R2",
              "backend": "Edit every page of the site without code, with a live preview\nMove applicants through admission stages, with every change logged\nHandle company email, including attachments, inside the admin\nManage members, groups and role-based permissions, with two-factor sign-in for sensitive sections\nAnswer student inquiries and send notification campaigns\nFollow visitor journeys and catch errors on a monitoring dashboard",
              "stats": "50 admin tabs · 95 API routes · Encrypted personal data · Automatic data-retention clean-up",
              "href": "https://koreadreampath.com",
              "linkLabel": "Visit koreadreampath.com",
              "image": "/assets/img/dev/korea-dream-path.jpg",
              "images": [
                "/assets/img/dev/korea-dream-path-about.png",
                "/assets/img/dev/korea-dream-path-scholarships.png",
                "/assets/img/dev/korea-dream-path-stories.png"
              ],
              "mobileImage": "/assets/img/dev/korea-dream-path-mobile.jpg",
              "adminImage": "",
              "adminCaption": ""
            },
            {
              "id": "bp-media",
              "title": "BP Media",
              "format": "Own platform · Scouting media",
              "year": "2026",
              "role": "Founder · Planning & Development",
              "summary": "Scouting media platform I founded — Korean-language storytelling covering Korea, the Asia-Pacific Region and world Scouting.",
              "need": "An independent home for Scouting news in Korean, with reference material that stays useful beyond the news cycle.",
              "built": "News boards with article pages and sharing, search, a Scout calendar, a glossary with a keyword chatbot, a memorabilia encyclopedia, card news, RSS and sitemaps.",
              "stack": "Cloudflare Pages Functions · D1 · Scheduled Workers",
              "backend": "Write articles in a block editor, keep drafts and schedule publishing\nControl the homepage, with the main story picked automatically each night from the month’s most-read articles\nManage the calendar, glossary, memorabilia, events and a card-news builder\nScore article quality with AI and keep a score history\nSee visits, tag insights and where readers come from\nGive team members menu-level permissions, with two-factor sign-in and a settings audit trail",
              "stats": "111 API routes · 76 database migrations · 3 scheduled jobs · 892 recorded releases",
              "href": "https://bpmedia.net",
              "linkLabel": "Visit bpmedia.net",
              "image": "/assets/img/dev/bp-media.jpg",
              "images": [
                "/assets/img/dev/bp-media-latest.png",
                "/assets/img/dev/bp-media-calendar.png",
                "/assets/img/dev/bp-media-glossary.png"
              ],
              "mobileImage": "/assets/img/dev/bp-media-mobile.jpg",
              "adminImage": "",
              "adminCaption": ""
            },
            {
              "id": "charmjt",
              "title": "Authentic Korean Traditional Fermented Foods Cooperative",
              "format": "Food cooperative · Official website",
              "year": "2026",
              "role": "Planning & Development",
              "summary": "Official site for a traditional fermented-foods cooperative, including product pages built with AI-assisted creation.",
              "need": "One site where visitors can learn about fermentation education, apply for the instructor course and order the cooperative’s products.",
              "built": "Education and course-application pages, a product shop whose detail pages and product images were created with AI, guest order lookup, member accounts, a news board and an admin console.",
              "stack": "Cloudflare Pages Functions · D1 · R2",
              "backend": "Manage products, stock and orders from payment to shipping with tracking numbers\nHandle cancellations, returns and exchanges, with sales reports and CSV export\nRun course intakes, applicants and inquiries from one dashboard\nEdit page text and photos in place, with PC and mobile previews\nGive staff accounts role-based permissions\nKeep automatic daily backups and ask a help chatbot that answers from the manual",
              "stats": "AI-made product detail pages · Server-checked order totals · Guest order lookup · AI help chatbot",
              "href": "https://charmjt.org",
              "linkLabel": "Visit charmjt.org",
              "image": "/assets/img/dev/charmjt.jpg",
              "images": [
                "/assets/img/dev/charmjt-about.png",
                "/assets/img/dev/charmjt-instructor.png",
                "/assets/img/dev/charmjt-products.png"
              ],
              "mobileImage": "/assets/img/dev/charmjt-mobile.jpg",
              "adminImage": "/assets/img/dev/charmjt-admin.jpg",
              "adminCaption": "Admin dashboard in local demo mode, with no customer data."
            }
          ],
          "casesTitle": "Films",
          "cases": [
            {
              "id": "samsung-keynote",
              "title": "Samsung Tech Conference 2025",
              "year": "2025",
              "role": "Planning, Direction, Filming & Editing",
              "desc": "Keynote films that blend presenter footage, chroma key and presentation graphics into clear tech storytelling.",
              "href": "https://drive.google.com/drive/folders/1IwaEHy3QLIeYCXLcSPlfMnP-hgoZ9s6g",
              "image": "/assets/img/video/samsung-keynote.jpg",
              "images": [
                "/assets/img/video/samsung-keynote-02.jpg",
                "/assets/img/video/samsung-keynote-03.jpg",
                "/assets/img/video/samsung-keynote-04.jpg"
              ],
              "format": "Technology · Keynote videos",
              "linkLabel": "View video collection"
            },
            {
              "id": "ai2re",
              "title": "AI2RE by SPAID",
              "year": "2025",
              "role": "Planning & Direction Lead",
              "desc": "Promotional film for AI2RE’s CES Innovation Award — tight storytelling for a technology brand moment.",
              "href": "https://www.youtube.com/watch?v=OmnvbFs-6Ws",
              "image": "/assets/img/video/ai2re.jpg",
              "images": [
                "/assets/img/video/ai2re-02.jpg",
                "/assets/img/video/ai2re-03.jpg",
                "/assets/img/video/ai2re-04.jpg"
              ],
              "format": "Technology · Promotional film",
              "linkLabel": "Watch film"
            },
            {
              "id": "daekyo",
              "title": "Daekyo Newif · Jangsuhae",
              "year": "2024",
              "role": "Direction, Production & Editing Lead",
              "desc": "Branded TV commercial for Daekyo Newif’s Jangsuhae deep-sea water.",
              "href": "https://www.youtube.com/watch?v=DJcwT3V79B0",
              "image": "/assets/img/video/daekyo-newif.jpg",
              "images": [
                "/assets/img/video/daekyo-newif-02.jpg",
                "/assets/img/video/daekyo-newif-03.jpg",
                "/assets/img/video/daekyo-newif-04.jpg"
              ],
              "format": "Brand · TV commercial",
              "linkLabel": "Watch film"
            }
          ]
        }
      }
    },
    "work": {
      "meta": {
        "title": "Media Work: Video Production & Photography | Jimmy Park",
        "desc": "Explore Jimmy Park’s media work: keynote videos, promotional films, branded series and event films with credited roles, plus press-ready field photography."
      },
      "order": [
        "intro",
        "video",
        "photography",
        "cta"
      ],
      "hidden": [],
      "sections": {
        "intro": {
          "eyebrow": "Media work",
          "title": "Video production\nand field photography.",
          "lead": "From the initial brief through filming, editing, and practical delivery."
        },
        "photography": {
          "kicker": "02 / Field production",
          "title": "Photography & Field Media",
          "sub": "Field documentation for immediate use",
          "desc": "I focus on event sketches, field documentation, and press-ready photography, preparing images so teams can use them clearly and promptly.",
          "deliverables": [
            {
              "text": "Event sketch · speaker & participant photos"
            },
            {
              "text": "Press-ready selections · atmosphere shots"
            },
            {
              "text": "Same-day basic edits · purpose-based sorting"
            }
          ],
          "usefulFor": [
            {
              "text": "Press"
            },
            {
              "text": "SNS"
            },
            {
              "text": "Card news"
            },
            {
              "text": "Report"
            },
            {
              "text": "Archive"
            }
          ],
          "caption": "Event documentation · press-ready selection · same-day delivery",
          "image": "",
          "portfolio": {
            "label": "Explore my photography portfolio",
            "href": "https://drive.google.com/drive/folders/1XE1JhGKa6l0uvWVANd-9_h2QIQwmrkY0"
          },
          "portfolioNote": "An ongoing collection of my photography, updated with new work.",
          "projects": [
            {
              "name": "2026 KSoP Philanthropy Forum",
              "date": "2026-11-05",
              "endDate": "",
              "role": "Event photography",
              "articles": [
                {
                  "title": "Philanthropy in the age of AI: empathy and sincerity at its heart",
                  "outlet": "Social Impact News",
                  "kind": "press",
                  "date": "2026-11-09",
                  "href": "https://www.socialimpactnews.net/news/articleView.html?idxno=7827"
                }
              ]
            },
            {
              "name": "Walking Through Korea’s Independence Movement: Tour 10 in Muju",
              "date": "2026-10-30",
              "endDate": "",
              "role": "Photographed only the Muju events on the Sinjisik Scholarship Foundation’s tenth tour.",
              "articles": [
                {
                  "title": "Sinjisik Scholarship Foundation visits Muju and Jeonju on its tenth independence movement tour",
                  "outlet": "Jeonbuk Domin Ilbo",
                  "kind": "press",
                  "date": "2026-11-04",
                  "href": "https://www.domin.co.kr/news/articleView.html?idxno=1574253"
                }
              ]
            },
            {
              "name": "Walking Through Korea’s Independence Movement: Tour 7 at Hyochang Park",
              "date": "2026-10-02",
              "endDate": "",
              "role": "Photographed the Sinjisik Scholarship Foundation’s visit to Hyochang Park in Seoul.",
              "articles": [
                {
                  "title": "Sinjisik Scholarship Foundation holds seventh tour in its Walking Through Korea’s Independence Movement series",
                  "outlet": "Jeonbuk Domin Ilbo",
                  "kind": "press",
                  "date": "2026-10-05",
                  "href": "https://www.domin.co.kr/news/articleView.html?idxno=1570849"
                }
              ]
            },
            {
              "name": "Nepal Flood Response: Field Media",
              "date": "2026-08-29",
              "endDate": "2026-09-05",
              "role": "Photographed flood damage and relief work in Nepal for Good Neighbors International. Filmed interviews with the local team for fundraising campaigns.",
              "articles": []
            },
            {
              "name": "16th Korea National Jamboree",
              "date": "2026-08-04",
              "endDate": "2026-08-09",
              "role": "Head of PR Team for the 16th Korea National Jamboree, Korea Scout Association. Photographed the event and wrote press releases.",
              "articles": [
                {
                  "title": "16th Korea Jamboree opens as Scouts from 16 countries gather in Goseong to build friendships",
                  "outlet": "Law Leader",
                  "kind": "press",
                  "date": "2026-08-05",
                  "href": "https://www.lawleader.co.kr/news/articleView.html?idxno=19649"
                },
                {
                  "title": "“We forgot about borders and languages”: Scouts run and laugh together at the 16th Korea Jamboree",
                  "outlet": "Korea NGO News",
                  "kind": "press",
                  "date": "2026-08-08",
                  "href": "https://www.ngonews.kr/news/articleView.html?idxno=234966"
                },
                {
                  "title": "In photos: The reception and opening ceremony of the 16th Korea Jamboree",
                  "outlet": "The Kangwon Ilbo",
                  "kind": "press",
                  "date": "2026-08-06",
                  "href": "https://www.kwnews.co.kr/article/20260806500334"
                }
              ]
            },
            {
              "name": "Move to the Rhythm of Colombia",
              "date": "2026-07-11",
              "endDate": "",
              "role": "Photographed the event at the request of the Korean Culture Diplomatic Mission. Organized by ProColombia.",
              "articles": [
                {
                  "title": "Korean Culture Diplomatic Mission: 2026 Colombian cultural exchange event",
                  "outlet": "whitelight_-",
                  "kind": "blog",
                  "date": "2026-07-31",
                  "href": "https://blog.naver.com/whitelight_-/224364047111"
                },
                {
                  "title": "Korean Culture Diplomatic Mission: Colombia’s 2026 National Day celebration",
                  "outlet": "ynii_3311’s blog",
                  "kind": "blog",
                  "date": "2026-07-16",
                  "href": "https://blog.naver.com/ynii_3311/224348606876"
                },
                {
                  "title": "Korean Culture Diplomatic Mission, 32nd cohort: Colombian cultural exchange event",
                  "outlet": "sparks",
                  "kind": "blog",
                  "date": "2026-07-15",
                  "href": "https://blog.naver.com/going_joyride/224347360167"
                }
              ]
            },
            {
              "name": "Climate Action Center of Korea: June Roundtable",
              "date": "2026-06-25",
              "endDate": "",
              "role": "Event photography",
              "articles": [
                {
                  "title": "7th Climate Action Roundtable: The life cycle of cities in a changing climate (June 25, 2026)",
                  "outlet": "Climate Action Center of Korea",
                  "kind": "organization",
                  "date": "2026-06-30",
                  "href": "https://www.cackorea.org/post/기후대응센터-6월-라운드테이블에서-미래도시-생존전략-제시"
                }
              ]
            },
            {
              "name": "28th Asia-Pacific Scout Conference",
              "date": "2025-10-12",
              "endDate": "2025-10-17",
              "role": "Official photographer for the Korean delegation at the conference, held 12–17 October in Kaohsiung, Taiwan.",
              "articles": [
                {
                  "title": "Korea Scout Association President Lee Chan-hee Receives Taiwan Scouts’ Highest Honor",
                  "outlet": "Electronic Times (ETNews)",
                  "kind": "press",
                  "date": "2025-10-14",
                  "href": "https://www.etnews.com/20251014000143"
                },
                {
                  "title": "Korea Scout Association President Lee Chan-hee Receives the Green Jade Great Wall Award from Taiwan Scouts",
                  "outlet": "SBS News",
                  "kind": "press",
                  "date": "2025-10-14",
                  "href": "https://news.sbs.co.kr/news/endPage.do?news_id=N1008291322"
                },
                {
                  "title": "Lee Chan-hee, President of the Korea Scout Association, Receives Taiwan's Highest International Exchange Medal, the Green Jade Great Wall Award",
                  "outlet": "Break News",
                  "kind": "press",
                  "date": "2025-10-14",
                  "href": "https://www.breaknews.com/1153501"
                }
              ]
            },
            {
              "name": "2015 Seoul International Fireworks Festival with Hanwha",
              "date": "2015-10-03",
              "endDate": "",
              "role": "Brand concept photography for KELTY",
              "articles": [
                {
                  "title": "2015 Seoul International Fireworks Festival: A view from a kayak worth more than a golden ticket",
                  "outlet": "KELTY KOREA OFFICIAL BLOG",
                  "kind": "brand",
                  "date": "2015-10-08",
                  "href": "https://blog.naver.com/keltykorea/220503003632"
                }
              ]
            }
          ]
        },
        "video": {
          "kicker": "01 / Content strategy",
          "title": "Content Strategy & Video Production",
          "sub": "From the brief to the finished film",
          "desc": "I support communication work from the brief to the finished film: concept, script, direction, filming, and editing. The credits below state my role on each project.",
          "formats": [
            {
              "name": "Promotion",
              "desc": "For institutions, brands, projects"
            },
            {
              "name": "Event Film",
              "desc": "For records and highlights"
            },
            {
              "name": "Interview",
              "desc": "For people-centered stories"
            },
            {
              "name": "IR / PR",
              "desc": "For institutional communication"
            },
            {
              "name": "Campaign",
              "desc": "For message-driven content"
            },
            {
              "name": "Short-form",
              "desc": "For social media distribution"
            }
          ],
          "caption": "Content planning · Production · Distribution",
          "casesTitle": "Selected video work",
          "cases": [
            {
              "id": "samsung-keynote",
              "title": "Samsung Tech Conference 2025",
              "year": "2025",
              "role": "Planning, Direction, Filming & Editing",
              "desc": "Keynote films that blend presenter footage, chroma key and presentation graphics into clear tech storytelling.",
              "href": "https://drive.google.com/drive/folders/1IwaEHy3QLIeYCXLcSPlfMnP-hgoZ9s6g",
              "image": "/assets/img/video/samsung-keynote.jpg",
              "images": [
                "/assets/img/video/samsung-keynote-02.jpg",
                "/assets/img/video/samsung-keynote-03.jpg",
                "/assets/img/video/samsung-keynote-04.jpg"
              ],
              "format": "Technology · Keynote videos",
              "linkLabel": "View video collection"
            },
            {
              "id": "ai2re",
              "title": "AI2RE by SPAID",
              "year": "2025",
              "role": "Planning & Direction Lead",
              "desc": "Promotional film for AI2RE’s CES Innovation Award — tight storytelling for a technology brand moment.",
              "href": "https://www.youtube.com/watch?v=OmnvbFs-6Ws",
              "image": "/assets/img/video/ai2re.jpg",
              "images": [
                "/assets/img/video/ai2re-02.jpg",
                "/assets/img/video/ai2re-03.jpg",
                "/assets/img/video/ai2re-04.jpg"
              ],
              "format": "Technology · Promotional film",
              "linkLabel": "Watch film"
            },
            {
              "id": "manas",
              "title": "MANAS — Intelligent Navigation Support System",
              "year": "2024",
              "role": "Planning & Direction Lead",
              "desc": "A promotional film created for use at SMM in Hamburg, Germany.",
              "href": "https://www.youtube.com/watch?v=As1BN53BpFY",
              "image": "/assets/img/video/manas.jpg",
              "images": [],
              "format": "Maritime technology · Exhibition",
              "linkLabel": "Watch film"
            },
            {
              "id": "daekyo",
              "title": "Daekyo Newif · Jangsuhae",
              "year": "2024",
              "role": "Direction, Production & Editing Lead",
              "desc": "Branded TV commercial for Daekyo Newif’s Jangsuhae deep-sea water.",
              "href": "https://www.youtube.com/watch?v=DJcwT3V79B0",
              "image": "/assets/img/video/daekyo-newif.jpg",
              "images": [
                "/assets/img/video/daekyo-newif-02.jpg",
                "/assets/img/video/daekyo-newif-03.jpg",
                "/assets/img/video/daekyo-newif-04.jpg"
              ],
              "format": "Brand · TV commercial",
              "linkLabel": "Watch film"
            },
            {
              "id": "d-hack",
              "title": "D-Hack × Sisa Japanese",
              "year": "2021",
              "role": "Planning & Direction",
              "desc": "A Japanese-learning web entertainment series featuring D-Hack.",
              "href": "https://drive.google.com/drive/folders/1oss4rQepxf1_Bi1ryEBJyThOrAzhZeIh",
              "image": "/assets/img/video/d-hack.jpg",
              "images": [],
              "format": "Education · Web series",
              "linkLabel": "View series"
            },
            {
              "id": "siheung",
              "title": "Siheung Policy EZ",
              "year": "2021",
              "role": "Planning, Direction, Filming & Editing",
              "desc": "A policy information series using presenter footage, chroma key and motion graphics.",
              "href": "https://drive.google.com/drive/folders/14K3KOWnmX50TZKDFmjr4isRzpRZs6SmO",
              "image": "/assets/img/video/siheung.jpg",
              "images": [],
              "format": "Public communication · Video series",
              "linkLabel": "View series"
            },
            {
              "id": "kb-life",
              "title": "KB Life · Hashtag Interviews",
              "year": "",
              "role": "Filming & Editing Lead",
              "desc": "A branded interview series sharing people’s stories and perspectives on life.",
              "href": "https://www.youtube.com/playlist?list=PL7K0gdyN-9BQjyWAFqmtk9vfBv8qwmyuE",
              "image": "/assets/img/video/kb-life.jpg",
              "images": [],
              "format": "Brand · Interview series",
              "linkLabel": "View playlist"
            },
            {
              "id": "korean-jamboree-opening",
              "title": "16th Korea National Jamboree · Opening Ceremony",
              "year": "2026",
              "role": "AI, Planning & Editing",
              "desc": "Opening-ceremony video work combining AI, planning and editing.",
              "href": "https://drive.google.com/file/d/16a40q_FxOuc2uRkgvGlNhAWhrSeogo-W/view",
              "image": "/assets/img/video/korean-jamboree-opening.jpg",
              "images": [],
              "format": "Scouting · Opening film",
              "linkLabel": "Watch film"
            },
            {
              "id": "military-concert",
              "title": "12th Infantry Division · 69th Anniversary Concert",
              "year": "2021",
              "role": "Video Direction, Filming & Editing Lead",
              "desc": "Military band concert film for the division’s 69th anniversary.",
              "href": "https://youtu.be/36-q294zBtQ",
              "image": "/assets/img/video/concert.jpg",
              "images": [],
              "format": "Live event · Concert",
              "linkLabel": "Watch film"
            },
            {
              "id": "inha-mun",
              "title": "Inha Model United Nations",
              "year": "2019",
              "role": "Filming & Editing Lead",
              "desc": "Event sketch and closing film for the first Inha University Model UN.",
              "href": "https://youtu.be/HCb285yis9M",
              "image": "https://i.ytimg.com/vi/HCb285yis9M/hqdefault.jpg",
              "images": [],
              "format": "University · Event film",
              "linkLabel": "Watch film"
            },
            {
              "id": "yugadang-heungbu",
              "title": "YUGADANG — Swallow and Goblin",
              "year": "",
              "role": "On-set Assistant Director & Audio Director",
              "desc": "On-set assistant direction and audio direction for YUGADANG’s fashion art film inspired by the Korean folk tale Heungbujeon.",
              "href": "https://www.youtube.com/watch?v=LGLSqTFWIRk",
              "image": "/assets/img/video/yugadang-heungbu.jpg",
              "images": [
                "/assets/img/video/yugadang-heungbu-02.jpg",
                "/assets/img/video/yugadang-heungbu-03.jpg",
                "/assets/img/video/yugadang-heungbu-04.jpg"
              ],
              "format": "Fashion · Art film",
              "linkLabel": "Watch film"
            },
            {
              "id": "yugadang-sugungga",
              "title": "YUGADANG — Sugungga",
              "year": "",
              "role": "On-set Assistant Director & Editor",
              "desc": "On-set assistant direction and editing for YUGADANG’s fashion art film inspired by the Korean folk tale Sugungga.",
              "href": "https://www.youtube.com/watch?v=VPvDYQCul9M",
              "image": "/assets/img/video/yugadang-sugungga.jpg",
              "images": [
                "/assets/img/video/yugadang-sugungga-02.jpg",
                "/assets/img/video/yugadang-sugungga-03.jpg",
                "/assets/img/video/yugadang-sugungga-04.jpg"
              ],
              "format": "Fashion · Art film",
              "linkLabel": "Watch film"
            },
            {
              "id": "seocho-culture-2020",
              "title": "Seocho Cultural Foundation — 2020 Promotional Film",
              "year": "2020",
              "role": "Planning & Editing Lead",
              "desc": "Led planning and editing for the foundation’s 2020 promotional film, restructuring existing source footage into a new film for the updated edition.",
              "href": "https://www.youtube.com/watch?v=ZwaZT02tZnQ",
              "image": "/assets/img/video/seocho-culture-2020.jpg",
              "images": [
                "/assets/img/video/seocho-culture-2020-02.jpg",
                "/assets/img/video/seocho-culture-2020-03.jpg",
                "/assets/img/video/seocho-culture-2020-04.jpg"
              ],
              "format": "Culture · Promotional film",
              "linkLabel": "Watch film"
            }
          ],
          "portfolio": {
            "label": "Explore the full video portfolio",
            "href": "https://drive.google.com/drive/folders/1502bMKOCZIbR0aUb8_AbHQPPLeg4ySJf"
          },
          "portfolioNote": "Keynotes, branded series, interviews, performance films and AI-assisted video."
        },
        "cta": {
          "title": "Have a film, an event or a campaign in mind?",
          "body": "Share the purpose, audience, and deliverables. We can shape a video or photography approach that fits the work.",
          "button": {
            "label": "Discuss a project",
            "href": "/contact?subject=Project"
          }
        }
      }
    },
    "dev": {
      "meta": {
        "title": "Dev Work: Practical Websites & Applied AI | Jimmy Park",
        "desc": "Practical websites and web tools shaped around user needs, with applied AI supporting planning, development, and ongoing operations."
      },
      "order": [
        "intro",
        "sites",
        "vibecoding",
        "lecture",
        "cta"
      ],
      "hidden": ["vibecoding"],
      "sections": {
        "intro": {
          "eyebrow": "Dev work",
          "title": "Understand the need clearly.\nBuild a practical path with AI.",
          "lead": "Useful development begins with the people who will use and maintain the work. I use AI throughout planning, design, development, and operations while keeping the project focused on its purpose.",
          "principles": [
            {
              "num": "01",
              "title": "Needs before technique",
              "desc": "Start from what users and the team must be able to do, not from features that only look impressive."
            },
            {
              "num": "02",
              "title": "Thoughtful scope",
              "desc": "Turn an early conversation into a shared scope and a practical first version."
            },
            {
              "num": "03",
              "title": "AI at every step",
              "desc": "Use AI across planning, design, code, content, and operations while keeping people accountable for the work."
            }
          ]
        },
        "sites": {
          "kicker": "01 / Websites",
          "title": "Live Websites",
          "sub": "Built around each organization’s need",
          "desc": "Each site begins with a clear need for its users and team. The examples below include the supporting administration and technical foundations required for ongoing use.",
          "items": [
            {
              "id": "korea-dream-path",
              "title": "Korea Dream Path",
              "format": "Own platform · Global education",
              "year": "2026",
              "role": "Technical Lead, AI & Learning Platforms",
              "summary": "I designed and built the education website, including its program search, application flow and admin tools.",
              "need": "One place where young people around the world can discover programs and scholarships and apply online.",
              "built": "Program and scholarship pages, an online application flow, member sign-up, news and stories, and an admin console for the team.",
              "stack": "Cloudflare Workers · KV · D1 · R2",
              "backend": "Edit every page of the site without code, with a live preview\nMove applicants through admission stages, with every change logged\nHandle company email, including attachments, inside the admin\nManage members, groups and role-based permissions, with two-factor sign-in for sensitive sections\nAnswer student inquiries and send notification campaigns\nFollow visitor journeys and catch errors on a monitoring dashboard",
              "stats": "50 admin tabs · 95 API routes · Encrypted personal data · Automatic data-retention clean-up",
              "href": "https://koreadreampath.com",
              "linkLabel": "Visit koreadreampath.com",
              "image": "/assets/img/dev/korea-dream-path.jpg",
              "images": [
                "/assets/img/dev/korea-dream-path-about.png",
                "/assets/img/dev/korea-dream-path-scholarships.png",
                "/assets/img/dev/korea-dream-path-stories.png"
              ],
              "mobileImage": "/assets/img/dev/korea-dream-path-mobile.jpg",
              "adminImage": "",
              "adminCaption": ""
            },
            {
              "id": "bp-media",
              "title": "BP Media",
              "format": "Own platform · Scouting media",
              "year": "2026",
              "role": "Founder · Planning & Development",
              "summary": "The Korean-language Scouting news platform I founded, covering Korea, the Asia-Pacific Region and world Scouting.",
              "need": "An independent home for Scouting news in Korean, with reference material that stays useful beyond the news cycle.",
              "built": "News boards with article pages and sharing, search, a Scout calendar, a glossary with a keyword chatbot, a memorabilia encyclopedia, card news, RSS and sitemaps.",
              "stack": "Cloudflare Pages Functions · D1 · Scheduled Workers",
              "backend": "Write articles in a block editor, keep drafts and schedule publishing\nControl the homepage, with the main story picked automatically each night from the month’s most-read articles\nManage the calendar, glossary, memorabilia, events and a card-news builder\nScore article quality with AI and keep a score history\nSee visits, tag insights and where readers come from\nGive team members menu-level permissions, with two-factor sign-in and a settings audit trail",
              "stats": "111 API routes · 76 database migrations · 3 scheduled jobs · 892 recorded releases",
              "href": "https://bpmedia.net",
              "linkLabel": "Visit bpmedia.net",
              "image": "/assets/img/dev/bp-media.jpg",
              "images": [
                "/assets/img/dev/bp-media-latest.png",
                "/assets/img/dev/bp-media-calendar.png",
                "/assets/img/dev/bp-media-glossary.png"
              ],
              "mobileImage": "/assets/img/dev/bp-media-mobile.jpg",
              "adminImage": "",
              "adminCaption": ""
            },
            {
              "id": "charmjt",
              "title": "Authentic Korean Traditional Fermented Foods Cooperative",
              "format": "Food cooperative · Official website",
              "year": "2026",
              "role": "Planning & Development",
              "summary": "The official website of a traditional fermented-foods cooperative, with product detail pages made with AI.",
              "need": "One site where visitors can learn about fermentation education, apply for the instructor course and order the cooperative’s products.",
              "built": "Education and course-application pages, a product shop whose detail pages and product images were created with AI, guest order lookup, member accounts, a news board and an admin console.",
              "stack": "Cloudflare Pages Functions · D1 · R2",
              "backend": "Manage products, stock and orders from payment to shipping with tracking numbers\nHandle cancellations, returns and exchanges, with sales reports and CSV export\nRun course intakes, applicants and inquiries from one dashboard\nEdit page text and photos in place, with PC and mobile previews\nGive staff accounts role-based permissions\nKeep automatic daily backups and ask a help chatbot that answers from the manual",
              "stats": "AI-made product detail pages · Server-checked order totals · Guest order lookup · AI help chatbot",
              "href": "https://charmjt.org",
              "linkLabel": "Visit charmjt.org",
              "image": "/assets/img/dev/charmjt.jpg",
              "images": [
                "/assets/img/dev/charmjt-about.png",
                "/assets/img/dev/charmjt-instructor.png",
                "/assets/img/dev/charmjt-products.png"
              ],
              "mobileImage": "/assets/img/dev/charmjt-mobile.jpg",
              "adminImage": "/assets/img/dev/charmjt-admin.jpg",
              "adminCaption": "Admin dashboard in local demo mode, with no customer data."
            },
            {
              "id": "nfee",
              "title": "nfee",
              "format": "Education administration · Web service",
              "year": "2026",
              "role": "Planning & Development",
              "summary": "A reporting service for after-school program instructors.",
              "need": "Instructors who are not used to computers had to file program reports and fee claims in fixed A4 formats, and administrators had to review them.",
              "built": "A step-by-step writing flow, print-ready A4 forms, school confirmation links with signatures and an administrator review console.",
              "stack": "Cloudflare Pages Functions · D1",
              "backend": "Review submitted reports in their original A4 form and request fixes one by one or in bulk\nApprove monthly fee claims\nDownload the month’s results as CSV or print every submission to PDF in one click\nApprove sign-ups and search members with masked contact details\nReview access logs and handle personal-data requests\nRestore from a full change history, see yearly statistics and read anonymous feedback",
              "stats": "One security gate for every request · Tamper-proof, encrypted access logs · 300+ automated tests",
              "href": "https://nfee.app",
              "linkLabel": "Visit nfee.app",
              "image": "/assets/img/dev/nfee.jpg",
              "images": [],
              "mobileImage": "/assets/img/dev/nfee-mobile.jpg",
              "adminImage": "/assets/img/dev/nfee-admin.jpg",
              "adminCaption": "Admin console in the demo build, with sample data only."
            },
            {
              "id": "banginoja",
              "title": "BANGINOJA",
              "format": "Travel community · Korean history & culture",
              "year": "2026",
              "role": "Planning & Development",
              "summary": "A travel community for exploring Korea’s history, culture and nature.",
              "need": "A home for a travel community’s tours, lectures and history writing, where members can join in and talk.",
              "built": "Tour and lecture pages, history columns, a members’ community board and an admin console.",
              "stack": "React · Cloudflare Workers · D1 · R2",
              "backend": "Publish history columns as drafts, scheduled or live posts\nRun lectures and tours with sign-ups, payment checks and reviews\nSell books with order, shipping and refund handling\nManage a guesthouse booking system: rooms, rates, availability and coupons\nModerate the community with a report queue and automatic member grades\nWatch analytics, audit and error logs, and manage search-engine settings",
              "stats": "143 API handlers · About 40 database tables · 368 recorded releases",
              "href": "https://bgnj.net",
              "linkLabel": "Visit bgnj.net",
              "image": "/assets/img/dev/banginoja.jpg",
              "images": [],
              "mobileImage": "/assets/img/dev/banginoja-mobile.jpg",
              "adminImage": "",
              "adminCaption": ""
            },
            {
              "id": "soulland",
              "title": "Soulter Sheltered Workshop",
              "format": "Social contribution · Disability services",
              "year": "2023",
              "role": "Website Development · Social Contribution Project",
              "summary": "The website of a sheltered workshop in Geumcheon-gu, Seoul, where adults with disabilities work and train together.",
              "need": "One place for the workshop to explain its work, share news and photos with families, take volunteer and student-placement applications and sell the products its members make.",
              "built": "Introduction and operations pages, work-program pages, news, gallery and press boards, volunteer and social-work placement applications, and an online shop for its toilet paper and rice snacks.",
              "stack": "imweb",
              "backend": "",
              "stats": "",
              "href": "https://soulland4567.com",
              "linkLabel": "Visit soulland4567.com",
              "image": "/assets/img/dev/soulland.jpg",
              "images": [
                "/assets/img/dev/soulland-about.png",
                "/assets/img/dev/soulland-programs.png",
                "/assets/img/dev/soulland-market.png"
              ],
              "mobileImage": "/assets/img/dev/soulland-mobile.jpg",
              "adminImage": "",
              "adminCaption": ""
            }
          ]
        },
        "vibecoding": {
          "kicker": "02 / AI practice",
          "title": "Applied AI & Web Prototyping",
          "sub": "Practical tools, built around a clear need",
          "desc": "I use AI-assisted development to turn practical ideas into working web tools. These projects demonstrate how I organize information, design user flows and test useful digital services.",
          "items": [
            {
              "slug": "scout-tour-assistant",
              "title": "Scout Tour Assistant",
              "desc": "A map for finding Scout units, national offices and heritage sites near a chosen location.",
              "status": "Live",
              "accent": "green",
              "image": "",
              "href": "https://scoutingapp.net/tour/"
            },
            {
              "slug": "k-trainradar24",
              "status": "Live",
              "accent": "burgundy",
              "title": "K-TrainRadar24",
              "desc": "A map that estimates train positions across South Korea using published timetables and public rail data.",
              "href": "https://scoutingapp.net/ktrainrader24/",
              "image": ""
            }
          ]
        },
        "lecture": {
          "kicker": "02 / AI transformation",
          "title": "AI Workflow Consulting & Workshops",
          "sub": "Focused pilots and hands-on practice",
          "desc": "AX means AI transformation: applying AI to everyday work. I offer workflow reviews, focused pilot planning and hands-on workshops built around content production and web prototyping.",
          "topics": [
            {
              "name": "Workflow review",
              "desc": "Map recurring tasks, handoffs, and opportunities where AI could help."
            },
            {
              "name": "Pilot planning",
              "desc": "Choose one use case, define a useful output, and agree how to review it."
            },
            {
              "name": "AI workshops",
              "desc": "Practice turning a real content or web idea into a working prototype."
            },
            {
              "name": "Field & youth media",
              "desc": "Workshops on documentation, photography, Scouting, and international communication."
            }
          ]
        },
        "cta": {
          "title": "Have a website, a tool or a workflow in mind?",
          "body": "Share the purpose, the people who will use it, and what it needs to do. We can define a practical website, prototype, or workshop together.",
          "button": {
            "label": "Discuss a project",
            "href": "/contact?subject=Project"
          }
        }
      }
    },
    "lecture": {
      "meta": {
        "title": "Lectures & Workshops | Jimmy Park",
        "desc": "Korean-language lectures and workshops by Jimmy Park on branded film, youth media, applied AI and Scouting — plus 1:1 and small-group sessions. English available on request."
      },
      "order": [
        "intro",
        "talks",
        "topics",
        "cta"
      ],
      "hidden": [],
      "sections": {
        "intro": {
          "eyebrow": "Lecture",
          "title": "Lectures and workshops\nfor shared learning.",
          "lead": "I facilitate sessions on branded film, youth media, applied AI, and Scouting communication for classrooms, centers, conferences, and small groups. Each session is shaped around the people in the room.\n\nLectures to date have been delivered in Korean. English-language sessions can be arranged with advance notice."
        },
        "talks": {
          "kicker": "01 / History",
          "title": "Lecture history",
          "sub": "Selected public and institutional engagements",
          "desc": "A selection of institutional lectures and workshops. Beyond these, I have also run many 1:1 tutorials and small-group sessions for individuals and teams.",
          "items": [
            {
              "year": "2026.09",
              "category": "Youth media",
              "title": "Media Career One-Day: Film Director Experience",
              "org": "Mapo Youth Center (시립마포청소년센터)",
              "role": "Instructor",
              "summary": "23 Sep 2026 · Hands-on media career session for upper-elementary students, focused on the role of a film director.",
              "href": ""
            },
            {
              "year": "2025.11",
              "category": "Youth media",
              "title": "Dream Collaboration — Video Production Project with Media Professionals",
              "org": "Mapo Youth Center (시립마포청소년센터)",
              "role": "Instructor / Project lead",
              "summary": "27 Nov – 18 Dec 2025 · Multi-week video production project for middle and high school students.",
              "href": ""
            },
            {
              "year": "2025.11",
              "category": "Youth media",
              "title": "Media Career One-Day: Film Director Experience",
              "org": "Mapo Youth Center (시립마포청소년센터)",
              "role": "Instructor",
              "summary": "4 Nov 2025 · One-day media career workshop for middle school students.",
              "href": ""
            },
            {
              "year": "2025.10",
              "category": "Youth media",
              "title": "Media Career One-Day: Film Director Experience",
              "org": "Mapo Youth Center (시립마포청소년센터)",
              "role": "Instructor",
              "summary": "28 Oct 2025 · One-day media career workshop for middle school students.",
              "href": ""
            },
            {
              "year": "2025.08",
              "category": "Scouting × AI",
              "title": "From Analog to AI Native: The Scout Path Built Across Generations",
              "org": "Korea Scout Association (한국스카우트연맹) — National Training Leaders Conference",
              "role": "Session lead",
              "summary": "30 Aug 2025 · Session lead at the National Training Leaders Conference (전국훈육지도자대회).",
              "href": ""
            },
            {
              "year": "2025.07",
              "category": "Youth media",
              "title": "Media Career One-Day: Film Director Experience",
              "org": "Mapo Youth Center (시립마포청소년센터)",
              "role": "Instructor",
              "summary": "2 Jul 2025 · One-day media career workshop for middle school students.",
              "href": ""
            },
            {
              "year": "2022.08",
              "category": "Scout media",
              "title": "Video Content Planning",
              "org": "Korea Scout Association (한국스카우트연맹) — 15th Scout Journalism School",
              "role": "Instructor",
              "summary": "20 Aug 2022 · Lecture on planning video content for middle and high school Scout journalists.",
              "href": ""
            },
            {
              "year": "2021.03",
              "category": "University",
              "title": "Virtual Company — University Course (Co-taught)",
              "org": "Halla University (한라대학교) — Department of Media Advertising Content",
              "role": "University co-instructor (Hello Peace Lab)",
              "summary": "Spring semester 2021 · Semester-long university course for Halla University students (course name: Virtual Company; formerly Dept. of Advertising & Visual Media).",
              "href": ""
            },
            {
              "year": "2021",
              "category": "Publication",
              "title": "인플루언서, 시대의 트렌드가 되다 (1)강의편 (Influencer, Becoming the Trend of the Era (1): Lecture Edition)",
              "org": "Publication",
              "role": "Author",
              "summary": "2021 · Authored the lecture edition of the book on influencers and contemporary media trends.",
              "href": ""
            },
            {
              "year": "2020.09",
              "category": "University",
              "title": "Virtual Company — University Course (Co-taught)",
              "org": "Halla University (한라대학교) — Department of Media Advertising Content",
              "role": "University co-instructor (Hello Peace Lab)",
              "summary": "Fall semester 2020 · Semester-long university course for Halla University students (course name: Virtual Company; formerly Dept. of Advertising & Visual Media).",
              "href": ""
            },
            {
              "year": "2020.11",
              "category": "Small business",
              "title": "Mobile Video Editing for Small Business Owners",
              "org": "Jungnang Dongbu Market (중랑동부시장), Seoul",
              "role": "Instructor",
              "summary": "3–12 Nov 2020 · Mobile video editing training for market merchants and small business owners.",
              "href": ""
            },
            {
              "year": "2018.12",
              "category": "Staff training",
              "title": "Photoshop for Educational Materials Development",
              "org": "Bucheon Children's & Social Welfare Foodservice Management Support Center (부천시어린이·사회복지급식관리지원센터)",
              "role": "Instructor",
              "summary": "20 Dec 2018 · Internal staff training on Photoshop for producing and developing educational materials (adult learners). Historical reference: Bucheon 2nd Children's Meal Support Center.",
              "href": ""
            }
          ]
        },
        "topics": {
          "kicker": "02 / Topics",
          "title": "Topics I can cover",
          "sub": "Formats from keynotes to hands-on labs",
          "desc": "Choose a theme below, or share what your audience needs. Talks, workshops, university courses, and small-group sessions can be planned with care.",
          "items": [
            {
              "name": "Branded film & directing",
              "desc": "Story, craft and production for films and director-led sessions."
            },
            {
              "name": "Youth media careers",
              "desc": "One-day and project-based programs for students exploring film and media work."
            },
            {
              "name": "Applied AI / AI Native",
              "desc": "Practical AI for teams and organizations — including Scouting leadership contexts."
            },
            {
              "name": "Scout media & communication",
              "desc": "Journalism school sessions and content planning for Scout communicators."
            },
            {
              "name": "University media courses",
              "desc": "Semester teaching in advertising, media and content programs."
            },
            {
              "name": "1:1 & small-group coaching",
              "desc": "Private and small-group sessions tailored to a brief, skill gap or project."
            },
            {
              "name": "Creative tools for work",
              "desc": "Photoshop, mobile editing and production tools for educators and small business."
            }
          ]
        },
        "cta": {
          "title": "Considering a lecture or workshop?",
          "body": "You are welcome to share the audience, date, language, and format. I will suggest a clear session shape, and we can refine it together.",
          "button": {
            "label": "Ask about a lecture",
            "href": "/contact?subject=Lecture"
          }
        }
      }
    },
    "scouting": {
      "meta": {
        "title": "Global Scouting & International Collaboration | Jimmy Park",
        "desc": "Explore Jimmy Park’s documented Scouting roles, Asia-Pacific Region service, World Scout Jamboree media work and international experience."
      },
      "order": [
        "hero",
        "roles",
        "offer",
        "international",
        "travel",
        "why",
        "stats",
        "mediaprojects",
        "timeline",
        "gallery",
        "cta"
      ],
      "hidden": ["travel"],
      "sections": {
        "hero": {
          "eyebrow": "Scouting record · International work",
          "title": "Scouting, media and\ninternational collaboration.",
          "lead": "Scouting involvement since 2003, 19 countries and regions visited, and dated roles in Korea Scout Association, Asia-Pacific Scouting, Jamboree media, and international contingents.",
          "image": "/assets/img/scouting-main.jpg?v=0.10.0",
          "badge": "Scouting",
          "caption": "Scouting, communication and international connections."
        },
        "why": {
          "eyebrow": "Scope of experience",
          "body": "The record covers leadership, media, training, photography, international delegation, and youth communication. Each entry below identifies its year, organization or event, and role."
        },
        "stats": {
          "items": [
            {
              "value": "2003–",
              "label": "Scouting involvement"
            },
            {
              "value": "19",
              "label": "Countries & regions visited"
            },
            {
              "value": "2025–2028",
              "label": "APR Communication & Partnership Sub-committee 2nd Vice-Chair"
            },
            {
              "value": "2022–2023",
              "label": "25th World Scout Jamboree, Deputy Head of Media Dept."
            }
          ]
        },
        "offer": {
          "eyebrow": "For associations and NGOs",
          "title": "How I can support your association or NGO",
          "items": [
            { "title": "Event media and PR", "desc": "Lead the media and PR team for a jamboree or national event, as Head of PR Team for the 16th Korea National Jamboree." },
            { "title": "Delegation photography", "desc": "Official photography for a delegation abroad, as for the Korean delegation at the 28th Asia-Pacific Scout Conference." },
            { "title": "Communication training", "desc": "Scout journalism school sessions and content planning for youth reporters and Scout communicators." },
            { "title": "Korean–English coordination", "desc": "Work between Korean and international teams across regional roles, contingents and partner events." }
          ],
          "button": { "label": "Plan your event media", "href": "/contact?subject=Scouting" }
        },
        "roles": {
          "title": "Roles behind the relationships",
          "items": [
            {
              "title": "Unit Leader · Baek-ryong Unit",
              "org": "Gyeonggi Southern Federation, Korea Scout Association",
              "period": "2024.01–",
              "accent": "green"
            },
            {
              "title": "2nd Vice-Chair",
              "org": "APR Communication & Partnership Sub-committee",
              "period": "2025–2028",
              "accent": "neutral"
            },
            {
              "title": "National Commissioner for Public Relations II",
              "org": "Korea Scout Association",
              "period": "2022–2024",
              "accent": "neutral"
            },
            {
              "title": "Future Value Committee — subcommittee chair",
              "org": "Korea Scout Association · Vision 2032",
              "period": "2024–2025",
              "accent": "neutral"
            },
            {
              "title": "Head of Contingent",
              "org": "WE@FUTURE Jamboree (Hong Kong)",
              "period": "2024",
              "accent": "neutral"
            },
            {
              "title": "Deputy Head of Media Dept.",
              "org": "25th World Scout Jamboree",
              "period": "2022–2023",
              "accent": "neutral"
            },
            {
              "title": "Head of PR Team",
              "org": "16th Korea National Jamboree",
              "period": "5–9 Aug 2026",
              "accent": "neutral"
            },
            {
              "title": "BP Media",
              "org": "Founder",
              "period": "2026–",
              "accent": "green"
            }
          ]
        },
        "international": {
          "title": "International record",
          "body": "Recorded roles include Deputy Head of Media Dept. at the 25th World Scout Jamboree from 2022 to 2023, Head of Contingent at the 2024 WE@FUTURE Jamboree in Hong Kong, and 2nd Vice-Chair of the APR Communication & Partnership Sub-committee from 2025 to 2028.",
          "tags": [
            {
              "text": "World Scout Jamboree"
            },
            {
              "text": "APR Scouting"
            },
            {
              "text": "International Exchange"
            },
            {
              "text": "Media Operation"
            },
            {
              "text": "Youth Communication"
            }
          ]
        },
        "mediaprojects": {
          "title": "Scouting Media Projects",
          "feature": {
            "badge": "Flagship",
            "title": "BP Media",
            "desc": "A Scouting-specialized media platform documenting stories, events, people, and international movement.",
            "image": "/assets/img/bp-media-card.jpg"
          },
          "items": [
            {
              "title": "Jamboree Media Work",
              "desc": "Field media, documentation, and communication for large-scale Scouting events."
            }
          ]
        },
        "timeline": {
          "title": "A life in Scouting. A practice in communication.",
          "note": "From joining in 2003 through jamboree media, international contingents, and Asia-Pacific leadership. Expand a year to see the full list.",
          "items": [
            {
              "year": "2003",
              "title": "Joined Scouting as a Scout",
              "context": "I started Scouting as a Scout, experiencing people and activities first-hand in the field.",
              "track": "Scout",
              "accent": "neutral",
              "href": "",
              "kind": "participation"
            },
            {
              "year": "2012",
              "title": "13th Korea Jamboree — Scout journalist",
              "context": "Participated as a Scout journalist (대원기자) at the 13th Korea Jamboree.",
              "track": "Scout",
              "accent": "neutral",
              "href": "",
              "kind": "participation"
            },
            {
              "year": "2012.01",
              "title": "Bear Scout advancement No. 1420",
              "context": "Authorized as Bear Scout (범스카우트) No. 1420 on 20 January 2012 — Korea’s top Scout rank.",
              "track": "Scout",
              "accent": "neutral",
              "href": "",
              "kind": "participation"
            },
            {
              "year": "2014",
              "title": "1st CJK-B — Korean Contingent journalist",
              "context": "Attended the 1st China–Japan–Korea Scouting Friendship (CJK-B) as a journalist with the Korean Contingent.",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "participation"
            },
            {
              "year": "2014",
              "title": "4th International Patrol Jamboree — newspaper design lead",
              "context": "Planning & Coordination HQ Media Center: lead for newspaper design.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "media"
            },
            {
              "year": "2014",
              "title": "6th Scout Journalism School — instructor",
              "context": "Instructor for the “I Am Also a Journalist” (나도저널리스트) program at the 6th Scout Journalism School.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "instructor"
            },
            {
              "year": "2014",
              "title": "Became a Scout Leader",
              "context": "I became a Scout Leader, moving into a role that guides and supports youth activities — built on my years as a Scout.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "leadership"
            },
            {
              "year": "2014",
              "title": "Intermediate Scout training completed",
              "context": "Completed Korea Scout Association intermediate training (중급훈련).",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "training"
            },
            {
              "year": "2014–",
              "title": "National-level event photography for Korea Scout Association",
              "context": "From 2014 to the present, a core ongoing role: lead and dedicated photography for many national-level Korea Scout Association events.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "photography"
            },
            {
              "year": "2015",
              "title": "25th Asia-Pacific Scout Conference — PRESS video lead",
              "context": "Joined the PRESS media team and led the video unit.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "media"
            },
            {
              "year": "2015",
              "title": "ATAS membership No. 3226",
              "context": "Joined the Association of Top Achiever Scouts (ATAS) in 2015 (membership No. 3226).",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "participation"
            },
            {
              "year": "2015",
              "title": "Advanced Scout course completed",
              "context": "Completed Korea Scout Association advanced course (상급과정).",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "training"
            },
            {
              "year": "2016",
              "title": "14th Korea Jamboree — video team leader",
              "context": "Planning & Coordination HQ Media Center: video team leader.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "media"
            },
            {
              "year": "2016",
              "title": "20th National Orienteering Competition — photography lead",
              "context": "Lead photographer for the 20th National Orienteering Competition (전국오리엔티어링대회).",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "photography"
            },
            {
              "year": "2016–2017",
              "title": "25th World Scout Jamboree bid — Brush Team deputy leader",
              "context": "Deputy team leader of the Brush Team during the bid campaign.",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "bid"
            },
            {
              "year": "2016–2017",
              "title": "25th World Scout Jamboree bid — supporters team leader",
              "context": "Team leader of the Jamboree bid supporters group.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "bid"
            },
            {
              "year": "2016–2017",
              "title": "25th World Scout Jamboree bid — working committee",
              "context": "Practical promotion committee member for the bid; youth lead covering the Arab region.",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "bid"
            },
            {
              "year": "2016",
              "title": "3rd Arab Scout Youth Forum & 28th Arab Regional Conference — observer",
              "context": "Joined the Korean observer delegation to the 3rd Arab Scout Youth Forum and the 28th Arab Scout Regional Conference to promote Korea’s bid for the World Scout Jamboree.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "bid"
            },
            {
              "year": "2016",
              "title": "3rd CJK-B — Head of Korean Contingent",
              "context": "Attended the 3rd China–Japan–Korea Scouting Friendship (CJK-B) as Head of the Korean Contingent.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "participation"
            },
            {
              "year": "2016",
              "title": "6th WSPU youth exchange — photography",
              "context": "Photography for the youth exchange and the National Assembly invitation roundtable.",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "photography"
            },
            {
              "year": "2016",
              "title": "Daejeon Federation Cub Scout joint investiture — photography lead",
              "context": "Lead photographer for the Korea Scout Association Daejeon Federation Cub Scout joint investiture ceremony (컵스카우트 연합선서식).",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "photography"
            },
            {
              "year": "2016",
              "title": "Jeonnam Federation 25th Bear Scout advancement camp — photography lead",
              "context": "Lead photographer for the 25th Bear Scout (범스카우트) advancement camp of the Jeonnam Federation.",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "photography"
            },
            {
              "year": "2016.08",
              "title": "8th Scout Journalism School — instructor",
              "context": "Instructor at the 8th Scout Journalism School (August 2016).",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "instructor"
            },
            {
              "year": "2017",
              "title": "APR Scout Foundation — Associate Member",
              "context": "Joined the Asia-Pacific Regional Scout Foundation (APR Scout Foundation) as an Associate Member.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "leadership"
            },
            {
              "year": "2017",
              "title": "International Service Award",
              "context": "Received the Korea Scout Association International Service Award.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "award"
            },
            {
              "year": "2017",
              "title": "Korea Scout Association Citation Badge",
              "context": "Received the Korea Scout Association commendation badge (표창 기장).",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "award"
            },
            {
              "year": "2017",
              "title": "National Rover Scout Conference — Korean observer",
              "context": "Joined the Korean observer delegation to the National Rover Scout Conference hosted by The General Association of the Scouts of China (Taiwan).",
              "track": "Leader",
              "accent": "neutral",
              "href": "https://en.scout.org.tw/",
              "kind": "participation"
            },
            {
              "year": "2017.03",
              "title": "1st Scout Youth Mock National Assembly — mentor",
              "context": "Mentored at the 1st Scout Youth Mock National Assembly (스카우트 청소년모의국회).",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "mentoring"
            },
            {
              "year": "2017.08–2019.01",
              "title": "Uniform & Equipment Committee member",
              "context": "Member of the Korea Scout Association Uniform and Equipment Committee (제복장구위원회).",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "leadership"
            },
            {
              "year": "2018",
              "title": "5th International Patrol Jamboree — design & archive lead",
              "context": "Planning & Coordination HQ Media Center: newspaper design and media archive lead.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "media"
            },
            {
              "year": "2018",
              "title": "President’s Citation, Korea Scout Association",
              "context": "Received the Korea Scout Association President’s Citation (총재 표창).",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "award"
            },
            {
              "year": "2018.03",
              "title": "2nd Scout Youth Mock National Assembly — mentor",
              "context": "Mentored at the 2nd Scout Youth Mock National Assembly.",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "mentoring"
            },
            {
              "year": "2019.08",
              "title": "12th Scout Journalism School — photography instructor",
              "context": "Photography practical instructor at the 12th Scout Journalism School.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "photography"
            },
            {
              "year": "2020",
              "title": "Mugunghwa Bronze Medal",
              "context": "Awarded the Korea Scout Association Mugunghwa Bronze Medal (무궁화 동장).",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "award"
            },
            {
              "year": "2022",
              "title": "2nd World Digital Camporee — Marketing Director",
              "context": "Served as Marketing Headquarters Director for the 2nd World Digital Camporee (세계디지털야영대회).",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "leadership"
            },
            {
              "year": "2022",
              "title": "Commissioner Course completed",
              "context": "Completed the Korea Scout Association Commissioner Course (커미셔너과정).",
              "track": "Leader",
              "accent": "neutral",
              "href": "",
              "kind": "training"
            },
            {
              "year": "2022–2024",
              "title": "National Commissioner for Public Relations II",
              "context": "Korea Scout Association central commissioner appointment, 2022–2024.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "leadership"
            },
            {
              "year": "2022",
              "title": "Wood Badge completed",
              "context": "Completed Wood Badge qualification.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "training"
            },
            {
              "year": "2022–2023",
              "title": "25th World Scout Jamboree — Deputy Head of Media Dept.",
              "context": "Deputy Head of Media Dept. appointment for the 25th World Scout Jamboree.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "media"
            },
            {
              "year": "2024–2025",
              "title": "Future Value Committee — subcommittee chair",
              "context": "Served as a subcommittee chair of the Korea Scout Association Future Value Committee (미래가치위원회) and helped shape Vision 2032.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "leadership"
            },
            {
              "year": "2024",
              "title": "WE@FUTURE Jamboree — Head of Contingent",
              "context": "Head of Contingent at WE@FUTURE Jamboree, hosted by the Scout Association of Hong Kong.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "leadership"
            },
            {
              "year": "2024.01–",
              "title": "Unit Leader, Baek-ryong Unit",
              "context": "Unit Leader (단대장) of Baek-ryong Unit, Gyeonggi Southern Federation, Korea Scout Association — ongoing since January 2024.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "leadership"
            },
            {
              "year": "2025",
              "title": "28th Asia-Pacific Scout Conference — Korea Delegate",
              "context": "Korea Delegate to the 28th Asia-Pacific Scout Conference.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "participation"
            },
            {
              "year": "2025–2028",
              "title": "APR Communication & Partnership Sub-committee — 2nd Vice-Chair",
              "context": "2nd Vice-Chair of the APR Communication & Partnership Sub-committee.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "leadership"
            },
            {
              "year": "2025",
              "title": "Mugunghwa Silver Medal",
              "context": "Awarded the Korea Scout Association Mugunghwa Silver Medal (무궁화 은장).",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "award"
            },
            {
              "year": "2026",
              "title": "16th Korea National Jamboree, Head of PR Team",
              "context": "Head of PR Team for the 16th Korea National Jamboree, held 5–9 August 2026.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "leadership"
            },
            {
              "year": "2026–",
              "title": "BP Media",
              "context": "Founder of a Scouting-specialized media platform, established in 2026.",
              "track": "Leader",
              "accent": "green",
              "href": "",
              "kind": "media"
            }
          ]
        },
        "gallery": {
          "title": "Field Gallery",
          "figs": [
            {
              "label": "International Meeting",
              "category": "Scouting field",
              "image": ""
            },
            {
              "label": "Jamboree",
              "category": "Scouting field",
              "image": ""
            },
            {
              "label": "Media Operation",
              "category": "Scouting field",
              "image": ""
            },
            {
              "label": "Scout Field",
              "category": "Scouting field",
              "image": ""
            },
            {
              "label": "Youth Activity",
              "category": "Scouting field",
              "image": ""
            }
          ]
        },
        "cta": {
          "title": "Working on a Scouting, youth, or international project?",
          "body": "Share the purpose and context. I will be glad to suggest a practical next step.",
          "button": {
            "label": "Plan your event media",
            "href": "/contact?subject=Scouting"
          }
        },
        "travel": {
          "eyebrow": "Global perspective",
          "title": "Places I’ve visited",
          "body": "Travel across Asia, the Middle East, Africa, and North America has given me first-hand experience of different places, people, and ways of life.",
          "countLabel": "countries & regions visited",
          "listLabel": "Explore countries & destinations",
          "items": [
            {
              "name": "Japan",
              "cities": "Osaka, Kyoto, Kobe, Nara"
            },
            {
              "name": "United States",
              "cities": "Los Angeles"
            },
            {
              "name": "China",
              "cities": "Beijing, Tianjin, Zhuhai"
            },
            {
              "name": "Taiwan",
              "cities": "Taipei, Taichung, Kaohsiung"
            },
            {
              "name": "Hong Kong",
              "cities": ""
            },
            {
              "name": "Macau",
              "cities": ""
            },
            {
              "name": "Vietnam",
              "cities": "Hanoi, Hai Phong"
            },
            {
              "name": "Thailand",
              "cities": "Bangkok"
            },
            {
              "name": "Malaysia",
              "cities": "Kuala Lumpur"
            },
            {
              "name": "Bangladesh",
              "cities": "Jamalpur, Jajira"
            },
            {
              "name": "India",
              "cities": "Mumbai"
            },
            {
              "name": "Nepal",
              "cities": "Kathmandu, Bidur, Trishuli"
            },
            {
              "name": "Oman",
              "cities": "Muscat"
            },
            {
              "name": "Qatar",
              "cities": "Doha"
            },
            {
              "name": "Bahrain",
              "cities": ""
            },
            {
              "name": "United Arab Emirates",
              "cities": "Dubai"
            },
            {
              "name": "Kuwait",
              "cities": "Kuwait City"
            },
            {
              "name": "South Africa",
              "cities": "Cape Town, Gqeberha (Port Elizabeth)"
            },
            {
              "name": "Mongolia",
              "cities": "Ulaanbaatar"
            }
          ]
        }
      }
    },
    "contact": {
      "meta": {
        "title": "Contact Jimmy Park | Communications and Content Production",
        "desc": "Contact Jimmy Park about communications, content strategy and production, including films, photography, live broadcasts and practical AI workflow tools."
      },
      "order": [
        "intro"
      ],
      "hidden": [],
      "sections": {
        "intro": {
          "eyebrow": "Contact",
          "title": "Share what you hope to achieve.",
          "lead": "Share your audience, goal and timeline. I welcome communications, content strategy and production inquiries from businesses, public institutions and nonprofits, including international teams. Email or LinkedIn is a good place to start."
        }
      }
    }
  },
  "updatedAt": 0
};

// ── generic validator: use DEFAULT as the schema, clamp strings/arrays ────────
const LECTURE_TALK_SHAPE = { year: "", title: "", org: "", role: "", summary: "", href: "" };

// An article is optional. Use an explicit row shape even when the first seeded
// project contains no articles, and never fill an owner's record with seed text.
const PHOTO_PROJECT_SHAPE = {
  name: '', date: '', endDate: '', role: '',
  articles: [{ title: '', outlet: '', kind: '', date: '', href: '' }],
};
function collectionTemplate(def) {
  return def === DEFAULT.pages.work.sections.photography.projects ? PHOTO_PROJECT_SHAPE : def[0];
}
// inRow: inside a collection row, a missing array field starts empty instead of
// copying the template row's (another item's) gallery.
function sanitize(def, val, inRow = false) {
  if (typeof def === "string") return val == null ? def : String(val).slice(0, MAXSTR);
  if (typeof def === "number") { const n = Number(val); return Number.isFinite(n) ? n : def; }
  if (Array.isArray(def)) {
    if (!Array.isArray(val)) return inRow ? [] : JSON.parse(JSON.stringify(def));
    const tmpl = collectionTemplate(def);
    if (tmpl && typeof tmpl === "object" && tmpl !== null && !Array.isArray(tmpl)) {
      return val.slice(0, MAXARR).map((item) => sanitize(tmpl, item, true));
    }
    if (typeof tmpl === "string") {
      return val.slice(0, MAXARR).map((item) => String(item == null ? "" : item).slice(0, MAXSTR));
    }
    // Empty DEFAULT collections (e.g. lecture talks): keep object rows so admin can grow the list.
    return val.slice(0, MAXARR).map((item) => {
      if (item && typeof item === "object" && !Array.isArray(item)) {
        // Prefer the known lecture-talk shape when keys align; otherwise keep stringish fields.
        const keys = Object.keys(item);
        if (keys.length && keys.every((k) => k in LECTURE_TALK_SHAPE)) return sanitize(LECTURE_TALK_SHAPE, item);
        const out = {};
        for (const k of keys) {
          const v = item[k];
          if (typeof v === "string") out[k] = v.slice(0, MAXSTR);
          else if (typeof v === "number" && Number.isFinite(v)) out[k] = v;
          else if (v == null) out[k] = "";
          else out[k] = String(v).slice(0, MAXSTR);
        }
        return out;
      }
      return String(item == null ? "" : item).slice(0, MAXSTR);
    });
  }
  if (def && typeof def === "object") {
    const out = {};
    for (const k of Object.keys(def)) out[k] = sanitize(def[k], val ? val[k] : undefined, inRow);
    return out;
  }
  return def;
}

// Map a v1 doc ({seo, contact, hero}) onto the defaults so old data survives.
function fromV1(doc) {
  const out = JSON.parse(JSON.stringify(DEFAULT));
  if (doc.seo) { out.global.seo = { ...out.global.seo, ...doc.seo }; out.pages.home.meta = { ...out.pages.home.meta, ...doc.seo }; }
  if (doc.contact) out.global.contact = { ...out.global.contact, ...doc.contact };
  if (doc.hero && doc.hero.image) out.pages.home.sections.hero.image = String(doc.hero.image).slice(0, MAXSTR);
  return out;
}

// Merge any section ids that exist in DEFAULT but are missing from a saved order,
// inserting each right after its DEFAULT predecessor (so a new section lands in its
// intended slot, e.g. "lecture" before "cta", instead of being appended at the end).
function mergeOrder(defOrder, saved) {
  const seen = {};
  const out = (Array.isArray(saved) ? saved : [])
    .filter((x) => defOrder.indexOf(x) >= 0 && !seen[x] && (seen[x] = 1));
  defOrder.forEach((id, i) => {
    if (out.indexOf(id) >= 0) return;
    let pos = 0;
    for (let j = i - 1; j >= 0; j--) { const p = out.indexOf(defOrder[j]); if (p >= 0) { pos = p + 1; break; } }
    out.splice(pos, 0, id);
  });
  return out;
}

// v2 → v3: scouting timeline reworked into Scout / Leader tracks and moved up in the
// page order. Re-seed only if the saved timeline is still the old track-less shape.
function migrateTo3(doc) {
  try {
    const sc = doc.pages && doc.pages.scouting;
    if (sc && sc.sections) {
      const tl = sc.sections.timeline;
      const stale = !tl || !Array.isArray(tl.items) || !tl.items.some((it) => it && it.track);
      if (stale) {
        sc.sections.timeline = JSON.parse(JSON.stringify(DEFAULT.pages.scouting.sections.timeline));
        // Keep a saved custom order; normalizeOrders inserts any new sections.
      }
    }
  } catch (_) {}
  doc.version = 3;
  return doc;
}

// v3 → v4: the site is now English-only. Removed *Ko fields are dropped automatically by
// sanitize() (it only keeps keys present in DEFAULT). For any string still containing
// Hangul, swap in the English DEFAULT value at the same path (arrays matched by index),
// or strip the Korean if there's no English default. This preserves non-Korean edits
// (e.g. uploaded images) while guaranteeing no Korean text reaches the live site.
function dekoreanize(def, val) {
  if (Array.isArray(def) && Array.isArray(val)) {
    val.forEach((item, i) => {
      const d = def[i] != null ? def[i] : def[0];
      if (item && typeof item === "object" && d && typeof d === "object") dekoreanize(d, item);
      else if (typeof item === "string" && HANGUL.test(item)) val[i] = typeof d === "string" ? d : item.replace(/[가-힣]/g, "").trim();
    });
    return;
  }
  if (def && typeof def === "object" && val && typeof val === "object") {
    for (const k of Object.keys(val)) {
      const dv = def[k];
      if (typeof val[k] === "string") {
        if (HANGUL.test(val[k])) val[k] = typeof dv === "string" ? dv : val[k].replace(/[가-힣]/g, "").replace(/\s*·\s*$/, "").replace(/^\s*·\s*/, "").trim();
      } else if (val[k] && typeof val[k] === "object" && dv && typeof dv === "object") {
        dekoreanize(dv, val[k]);
      }
    }
  }
}
function migrateTo4(doc) {
  try { dekoreanize(DEFAULT, doc); } catch (_) {}
  doc.version = 4;
  return doc;
}

// v4 → v5: update only unchanged legacy seed values. Uploaded images, custom
// copy, contact details, visibility and custom section orders remain intact.
// Rows whose purpose changes migrate atomically, avoiding mixed old/new meanings.
// This runs in memory on read; KV is written only by an explicit admin save.
const V5_LEGACY = [
  [["global","brand","roleline"],"Photographer · Videographer · Scout · Builder"],
  [["global","contact","linkedin"],""],
  [["global","contact","location"],"Korea"],
  [["global","seo","title"],"Jimmy Park"],
  [["global","seo","desc"],"Jimmy Park is a photographer, videographer, Scout, and builder working across field documentation, purpose-based video production, Scouting communication, and AI-assisted web prototypes."],
  [["pages","home","meta","title"],"Jimmy Park"],
  [["pages","home","meta","desc"],"Jimmy Park is a photographer, videographer, Scout, and builder working across field documentation, purpose-based video production, Scouting communication, and AI-assisted web prototypes."],
  [["pages","home","order"],["hero","snapshot","activities","approach","projects","cta"]],
  [["pages","home","sections","hero","eyebrow"],"Photographer · Videographer · Scout · Builder"],
  [["pages","home","sections","hero","title"],"Jimmy Park"],
  [["pages","home","sections","hero","lead"],"I help turn a clear purpose into the right content, field execution, and working systems."],
  [["pages","home","sections","hero","ctaPrimary","label"],"View Work"],
  [["pages","home","sections","hero","ctaGhost","label"],"Contact"],
  [["pages","home","sections","hero","image"],""],
  [["pages","home","sections","hero","badge"],"On location"],
  [["pages","home","sections","hero","caption"],"Field documentation · Event media · Scouting"],
  [["pages","home","sections","hero","captionRight"],"Korea"],
  [["pages","home","sections","activities","eyebrow"],"What I Actually Do"],
  [["pages","home","sections","activities","title"],"Document → Produce → Connect → Build"],
  [["pages","home","sections","approach","eyebrow"],"How I Approach a Project"],
  [["pages","home","sections","approach","title"],"Tell me the purpose. I'll suggest the direction, then execute."],
  [["pages","home","sections","projects","title"],"A few things I've built"],
  [["pages","home","sections","projects","feature","badge"],"Scouting · Media · Content"],
  [["pages","home","sections","projects","feature","sub"],"BP Media platform"],
  [["pages","home","sections","projects","feature","desc"],"A Scouting-specialized media platform documenting stories, events, people, and international movement."],
  [["pages","home","sections","projects","feature","href"],"/scouting"],
  [["pages","home","sections","projects","items",0,"tag"],"Education · Strategy · Video"],
  [["pages","home","sections","projects","items",0,"desc"],"A Life Learning Initiative for education, youth growth, and global collaboration."],
  [["pages","home","sections","projects","items",0,"href"],"/work"],
  [["pages","home","sections","projects","items",1,"tag"],"Scouting · Web Prototype"],
  [["pages","home","sections","projects","items",1,"desc"],"A map-based prototype for meaningful Scouting places worldwide."],
  [["pages","home","sections","projects","items",1,"href"],"/scouting"],
  [["pages","home","sections","projects","items",2,"tag"],"Campaign · Scouting"],
  [["pages","home","sections","projects","items",2,"desc"],"A participation campaign page for the 16th Korea Jamboree countdown."],
  [["pages","home","sections","projects","items",2,"href"],"/scouting"],
  [["pages","home","sections","cta","title"],"Let's start with the purpose."],
  [["pages","home","sections","cta","body"],"For collaboration, documentation, video, Scouting projects, or web prototypes — feel free to reach out."],
  [["pages","home","sections","cta","button","label"],"Contact"],
  [["pages","work","meta","title"],"Work · Jimmy Park"],
  [["pages","work","meta","desc"],"Field documentation, purpose-based video, lectures, and small web prototypes — Jimmy Park combines photography, video, teaching, and digital tools depending on what the project needs."],
  [["pages","work","order"],["intro","photography","video","vibecoding","lecture","cta"]],
  [["pages","work","sections","intro","eyebrow"],"Work"],
  [["pages","work","sections","intro","title"],"Made for use, based on purpose."],
  [["pages","work","sections","intro","lead"],"I work across field documentation, purpose-based video, and small digital tools — depending on what the project needs."],
  [["pages","work","sections","photography","kicker"],"Document"],
  [["pages","work","sections","photography","title"],"Photography"],
  [["pages","work","sections","video","kicker"],"Produce"],
  [["pages","work","sections","video","title"],"Video"],
  [["pages","work","sections","video","sub"],"Formats shaped by purpose"],
  [["pages","work","sections","video","desc"],"Video should change depending on its purpose. I organize the format, rhythm, and message according to the audience and use case."],
  [["pages","work","sections","video","caption"],"Video type · purpose · availability"],
  [["pages","work","sections","vibecoding","kicker"],"Build"],
  [["pages","work","sections","vibecoding","title"],"Vibe Coding"],
  [["pages","work","sections","vibecoding","sub"],"Small systems that make ideas work"],
  [["pages","work","sections","vibecoding","desc"],"I'm not presenting myself as a traditional developer. I use AI and web tools to quickly test ideas, build campaign pages, organize content flows, and create small tools that support real projects."],
  [["pages","work","sections","vibecoding","items",0,"desc"],"Map-based Scouting place archive"],
  [["pages","work","sections","vibecoding","items",1,"desc"],"Campaign participation page"],
  [["pages","work","sections","vibecoding","items",2,"desc"],"Content production tool"],
  [["pages","work","sections","vibecoding","items",3,"desc"],"Media operation support"],
  [["pages","work","sections","lecture","kicker"],"Teach"],
  [["pages","work","sections","lecture","title"],"Lecture"],
  [["pages","work","sections","lecture","sub"],"Talks & workshops from the field"],
  [["pages","work","sections","lecture","desc"],"I share field experience through lectures and workshops — on Scouting and youth communication, field media and documentation, and AI-assisted prototyping. Each session is shaped around the audience and the purpose."],
  [["pages","work","sections","cta","title"],"Need field documentation, video, or a small web prototype? Tell me the purpose first."],
  [["pages","work","sections","cta","body"],"If the purpose and use case are clear, we can plan the structure, execution, and delivery together."],
  [["pages","work","sections","cta","button","label"],"Contact"],
  [["pages","scouting","meta","title"],"Scouting · Jimmy Park"],
  [["pages","scouting","meta","desc"],"Scouting has been Jimmy Park's long-term base for communication, field experience, and international connection — National Commissioner, APR C&P, World Scout Jamboree media, and BP Media."],
  [["pages","scouting","order"],["hero","why","stats","timeline","roles","international","mediaprojects","gallery","cta"]],
  [["pages","scouting","order"],["hero","why","stats","roles","international","mediaprojects","timeline","gallery","cta"]],
  [["pages","scouting","sections","hero","eyebrow"],"Scouting"],
  [["pages","scouting","sections","hero","title"],"Scouting has been my long-term base for communication, field experience, and international connection."],
  [["pages","scouting","sections","hero","lead"],"From Scout to Scout Leader, it taught me how people gather, move, and build trust across borders."],
  [["pages","scouting","sections","why","eyebrow"],"Why Scouting Matters"],
  [["pages","scouting","sections","why","body"],"Scouting is where I learned how people gather, move, communicate, and build trust across different backgrounds. It shaped the way I document fields, design messages, and connect projects."],
  [["pages","scouting","sections","roles","title"],"Key Roles"],
  [["pages","scouting","sections","roles","items",0,"title"],"National Commissioner"],
  [["pages","scouting","sections","roles","items",2,"title"],"25th World Scout Jamboree"],
  [["pages","scouting","sections","roles","items",2,"org"],"Korea Contingent Media"],
  [["pages","scouting","sections","international","title"],"International Experience"],
  [["pages","scouting","sections","international","body"],"Through World Scout Jamboree, Asia-Pacific regional activities, international Scout networks, and field media operations, I work with Scouting as a language of global communication."],
  [["pages","contact","meta","title"],"Contact · Jimmy Park"],
  [["pages","contact","meta","desc"],"Contact Jimmy Park for collaboration, event documentation, video production, Scouting projects, or small web prototypes. Email and phone."],
  [["pages","contact","sections","intro","eyebrow"],"Contact"],
  [["pages","contact","sections","intro","title"],"Let's get in touch."],
  [["pages","contact","sections","intro","lead"],"For collaboration, event documentation, video production, Scouting projects, or small web prototypes, feel free to get in touch."],
  [["pages","home","sections","activities","items",0],{"kicker":"Document","title":"Field Documentation","desc":"I capture events, people, and key moments so they can be used immediately for press, social media, reports, and archives.","tags":["Press","SNS","Report","Archive"],"href":"/work","accent":"burgundy"}],
  [["pages","home","sections","activities","items",1],{"kicker":"Produce","title":"Purpose-based Production","desc":"I design video formats according to the purpose — promotion, event film, interview, campaign, IR/PR, or short-form.","tags":["Promotion","Interview","Event Film","Short-form"],"href":"/work","accent":"burgundy"}],
  [["pages","home","sections","activities","items",2],{"kicker":"Connect","title":"Scouting Communication","desc":"I connect youth movement, international exchange, media, and field experience through Scouting.","tags":["Youth","International","Media"],"href":"/scouting","accent":"green"}],
  [["pages","home","sections","activities","items",3],{"kicker":"Build","title":"Working Prototypes","desc":"I use AI and web tools to quickly shape ideas into campaign pages, maps, content tools, and small systems.","tags":["Campaign Page","Map","Content Tool"],"href":"/work","accent":"burgundy"}],
  [["pages","home","sections","snapshot","rows",0],{"label":"Current Roles","value":"BP Media · Korea Dream Path · APR C&P"}],
  [["pages","home","sections","snapshot","rows",1],{"label":"Main Fields","value":"Photography · Video · Scouting · Vibe Coding"}],
  [["pages","home","sections","snapshot","rows",2],{"label":"Collaboration","value":"Event media · Video production · Scouting projects · Web prototypes"}],
  [["pages","home","sections","snapshot","rows",3],{"label":"Base","value":"Korea"}],
  [["pages","home","sections","approach","steps",0],{"num":"01","title":"Understand the Purpose","desc":"Clarify why the project exists, who it is for, and where the output will be used."}],
  [["pages","home","sections","approach","steps",1],{"num":"02","title":"Suggest the Direction","desc":"Propose the most suitable format, workflow, and communication approach."}],
  [["pages","home","sections","approach","steps",2],{"num":"03","title":"Execute in the Field","desc":"Document, film, produce, coordinate, or build according to the project's needs."}],
  [["pages","home","sections","approach","steps",3],{"num":"04","title":"Deliver for Use","desc":"Prepare outputs ready for press, social media, reports, websites, or campaigns."}],
  [["pages","work","sections","lecture","topics",0],{"name":"Scouting & Youth","desc":"Communication, international exchange, youth movement"}],
  [["pages","work","sections","lecture","topics",1],{"name":"Field Media","desc":"Documentation, event media, content workflows"}],
  [["pages","work","sections","lecture","topics",2],{"name":"Photography for Purpose","desc":"Shooting for press, SNS, and reports"}],
  [["pages","work","sections","lecture","topics",3],{"name":"AI · Vibe Coding","desc":"Turning ideas into working web prototypes"}]
];
function matchesLegacy(value, legacy) {
  if (Array.isArray(legacy)) {
    return Array.isArray(value) && value.length === legacy.length &&
      legacy.every((item, i) => matchesLegacy(value[i], item));
  }
  if (legacy && typeof legacy === "object") {
    // KV objects can have a different key order from the public sanitized doc.
    // Compare schema fields by value; removed fields are discarded by sanitize.
    return !!value && typeof value === "object" && !Array.isArray(value) &&
      Object.keys(legacy).every((key) => matchesLegacy(value[key], legacy[key]));
  }
  return value === legacy;
}

// Freeze the historic destinations: later designs must not mix old titles with new links.
const V5_TARGETS = {
  "[\"global\",\"brand\",\"roleline\"]": "Content Strategist · AI Practitioner · AX Consultant · Global Collaborator",
  "[\"global\",\"contact\",\"linkedin\"]": "https://www.linkedin.com/in/jimmy1420",
  "[\"global\",\"contact\",\"location\"]": "Korea · Korean / English",
  "[\"global\",\"seo\",\"title\"]": "Jimmy Park | Content Strategy, AI & AX Consulting",
  "[\"global\",\"seo\",\"desc\"]": "Jimmy Park connects content strategy, hands-on AI work, and practical AI transformation consulting with a global network built through Scouting and Asia-Pacific collaboration.",
  "[\"pages\",\"home\",\"meta\",\"title\"]": "Jimmy Park | Content Strategy, AI & AX Consulting",
  "[\"pages\",\"home\",\"meta\",\"desc\"]": "Jimmy Park connects content strategy, hands-on AI work, and practical AI transformation consulting with a global network built through Scouting and Asia-Pacific collaboration.",
  "[\"pages\",\"home\",\"order\"]": [
    "hero",
    "activities",
    "snapshot",
    "projects",
    "approach",
    "cta"
  ],
  "[\"pages\",\"home\",\"sections\",\"hero\",\"eyebrow\"]": "Content Strategist · AI Practitioner · AX Consultant · Global Collaborator",
  "[\"pages\",\"home\",\"sections\",\"hero\",\"title\"]": "Content with purpose.\nAI put to work.",
  "[\"pages\",\"home\",\"sections\",\"hero\",\"lead\"]": "I plan content, build with AI, and help teams explore better ways of working — with a global network rooted in Scouting and Asia-Pacific collaboration.",
  "[\"pages\",\"home\",\"sections\",\"hero\",\"ctaPrimary\",\"label\"]": "Explore my work",
  "[\"pages\",\"home\",\"sections\",\"hero\",\"ctaGhost\",\"label\"]": "Discuss a project",
  "[\"pages\",\"home\",\"sections\",\"hero\",\"image\"]": "/assets/img/jimmy-park-portrait.jpg?v=0.5.1",
  "[\"pages\",\"home\",\"sections\",\"hero\",\"badge\"]": "Jimmy Park",
  "[\"pages\",\"home\",\"sections\",\"hero\",\"caption\"]": "Content, technology, and people.",
  "[\"pages\",\"home\",\"sections\",\"hero\",\"captionRight\"]": "Based in Korea",
  "[\"pages\",\"home\",\"sections\",\"activities\",\"eyebrow\"]": "Four ways I contribute",
  "[\"pages\",\"home\",\"sections\",\"activities\",\"title\"]": "From the first idea to work people can use.",
  "[\"pages\",\"home\",\"sections\",\"approach\",\"eyebrow\"]": "How we can work together",
  "[\"pages\",\"home\",\"sections\",\"approach\",\"title\"]": "Start with the work. Build a useful next step.",
  "[\"pages\",\"home\",\"sections\",\"projects\",\"title\"]": "Where the work takes shape.",
  "[\"pages\",\"home\",\"sections\",\"projects\",\"feature\",\"badge\"]": "Content strategy · Global Scouting",
  "[\"pages\",\"home\",\"sections\",\"projects\",\"feature\",\"sub\"]": "Founder · Scouting media",
  "[\"pages\",\"home\",\"sections\",\"projects\",\"feature\",\"desc\"]": "A Scouting media platform bringing stories, events, and people into a shared editorial space. My work connects field documentation with content planning and international perspectives.",
  "[\"pages\",\"home\",\"sections\",\"projects\",\"feature\",\"href\"]": "/scouting#mediaprojects",
  "[\"pages\",\"home\",\"sections\",\"projects\",\"items\",0,\"tag\"]": "Content · Education",
  "[\"pages\",\"home\",\"sections\",\"projects\",\"items\",0,\"desc\"]": "An education and youth-growth initiative connecting content, learning, and global collaboration.",
  "[\"pages\",\"home\",\"sections\",\"projects\",\"items\",0,\"href\"]": "/work#video",
  "[\"pages\",\"home\",\"sections\",\"projects\",\"items\",1,\"tag\"]": "AI practice · Prototype",
  "[\"pages\",\"home\",\"sections\",\"projects\",\"items\",1,\"desc\"]": "A map-based prototype that organizes meaningful Scouting places into an explorable resource.",
  "[\"pages\",\"home\",\"sections\",\"projects\",\"items\",1,\"href\"]": "/work#vibecoding",
  "[\"pages\",\"home\",\"sections\",\"projects\",\"items\",2,\"tag\"]": "Web · Transport data",
  "[\"pages\",\"home\",\"sections\",\"projects\",\"items\",2,\"desc\"]": "A map that estimates train positions across South Korea using published timetables and public rail data.",
  "[\"pages\",\"home\",\"sections\",\"projects\",\"items\",2,\"href\"]": "https://scoutingapp.net/ktrainrader24/",
  "[\"pages\",\"home\",\"sections\",\"cta\",\"title\"]": "What are you working on?",
  "[\"pages\",\"home\",\"sections\",\"cta\",\"body\"]": "A content challenge, an AI idea, a team workflow, or an international project — let’s work out a useful next step.",
  "[\"pages\",\"home\",\"sections\",\"cta\",\"button\",\"label\"]": "Discuss a project",
  "[\"pages\",\"work\",\"meta\",\"title\"]": "Content, AI & AX Consulting | Jimmy Park",
  "[\"pages\",\"work\",\"meta\",\"desc\"]": "Explore Jimmy Park’s content planning, AI-assisted prototypes, AX consulting and workshops, and field media production.",
  "[\"pages\",\"work\",\"order\"]": [
    "intro",
    "video",
    "vibecoding",
    "lecture",
    "photography",
    "cta"
  ],
  "[\"pages\",\"work\",\"sections\",\"intro\",\"eyebrow\"]": "Work & collaboration",
  "[\"pages\",\"work\",\"sections\",\"intro\",\"title\"]": "Strategy that moves into practice.",
  "[\"pages\",\"work\",\"sections\",\"intro\",\"lead\"]": "Content planning, hands-on AI work, and practical AI adoption — connected by the same question: what will help people do their work better?",
  "[\"pages\",\"work\",\"sections\",\"photography\",\"kicker\"]": "04 / Field production",
  "[\"pages\",\"work\",\"sections\",\"photography\",\"title\"]": "Photography & Field Media",
  "[\"pages\",\"work\",\"sections\",\"video\",\"kicker\"]": "01 / Content strategy",
  "[\"pages\",\"work\",\"sections\",\"video\",\"title\"]": "Plan the story. Shape the content.",
  "[\"pages\",\"work\",\"sections\",\"video\",\"sub\"]": "From communication goals to production and distribution",
  "[\"pages\",\"work\",\"sections\",\"video\",\"desc\"]": "I translate a project’s purpose into an audience, a message, and a format. From campaign concepts to interviews and short-form video, I plan how the content will be made and where it will be used.",
  "[\"pages\",\"work\",\"sections\",\"video\",\"caption\"]": "Content planning · Production · Distribution",
  "[\"pages\",\"work\",\"sections\",\"vibecoding\",\"kicker\"]": "02 / AI practice",
  "[\"pages\",\"work\",\"sections\",\"vibecoding\",\"title\"]": "AI in Practice",
  "[\"pages\",\"work\",\"sections\",\"vibecoding\",\"sub\"]": "Ideas turned into usable tools and prototypes",
  "[\"pages\",\"work\",\"sections\",\"vibecoding\",\"desc\"]": "I use AI and web tools to build campaign pages, organize content flows, and test small systems. These projects show how I move from a practical need to a working prototype.",
  "[\"pages\",\"work\",\"sections\",\"vibecoding\",\"items\",0,\"desc\"]": "A map-based prototype for discovering and organizing meaningful Scouting places.",
  "[\"pages\",\"work\",\"sections\",\"vibecoding\",\"items\",1,\"desc\"]": "A map that estimates train positions across South Korea using published timetables and public rail data.",
  "[\"pages\",\"work\",\"sections\",\"vibecoding\",\"items\",2,\"desc\"]": "A beta tool for turning content into card-news formats.",
  "[\"pages\",\"work\",\"sections\",\"vibecoding\",\"items\",3,\"desc\"]": "Tools in development to support everyday media operations.",
  "[\"pages\",\"work\",\"sections\",\"lecture\",\"kicker\"]": "03 / AI transformation",
  "[\"pages\",\"work\",\"sections\",\"lecture\",\"title\"]": "AX Consulting & Workshops",
  "[\"pages\",\"work\",\"sections\",\"lecture\",\"sub\"]": "Practical AI adoption, shaped around your team",
  "[\"pages\",\"work\",\"sections\",\"lecture\",\"desc\"]": "AX means AI transformation: applying AI to the way a team works. We can review a content workflow, choose a focused pilot, and plan how people will use it. My workshops draw on field media, content workflows, and AI-assisted prototyping.",
  "[\"pages\",\"work\",\"sections\",\"cta\",\"title\"]": "Have a brief, a workflow, or an idea to explore?",
  "[\"pages\",\"work\",\"sections\",\"cta\",\"body\"]": "Share the goal, the people involved, and what you need to deliver. We can define the content, prototype, or workshop that fits.",
  "[\"pages\",\"work\",\"sections\",\"cta\",\"button\",\"label\"]": "Discuss a project",
  "[\"pages\",\"scouting\",\"meta\",\"title\"]": "Global Network & Scouting | Jimmy Park",
  "[\"pages\",\"scouting\",\"meta\",\"desc\"]": "Jimmy Park’s international network is rooted in Scouting, Asia-Pacific communications and partnerships, and World Scout Jamboree media work.",
  "[\"pages\",\"scouting\",\"order\"]": [
    "hero",
    "roles",
    "international",
    "travel",
    "why",
    "stats",
    "mediaprojects",
    "timeline",
    "gallery",
    "cta"
  ],
  "[\"pages\",\"scouting\",\"sections\",\"hero\",\"eyebrow\"]": "Global network · Scouting",
  "[\"pages\",\"scouting\",\"sections\",\"hero\",\"title\"]": "Connections built through shared work.",
  "[\"pages\",\"scouting\",\"sections\",\"hero\",\"lead\"]": "My international network grows through Scouting, Asia-Pacific communication and partnerships, and media work at global events.",
  "[\"pages\",\"scouting\",\"sections\",\"why\",\"eyebrow\"]": "The foundation of my network",
  "[\"pages\",\"scouting\",\"sections\",\"why\",\"body\"]": "Scouting is where I learned to work across cultures, understand different audiences, and build trust through shared projects. I bring that experience to content planning, international communication, and collaboration.",
  "[\"pages\",\"scouting\",\"sections\",\"roles\",\"title\"]": "Roles behind the relationships",
  "[\"pages\",\"scouting\",\"sections\",\"roles\",\"items\",0,\"title\"]": "National Commissioner on PR II",
  "[\"pages\",\"scouting\",\"sections\",\"roles\",\"items\",2,\"title\"]": "Deputy Head of Media Dept.",
  "[\"pages\",\"scouting\",\"sections\",\"roles\",\"items\",2,\"org\"]": "25th World Scout Jamboree",
  "[\"pages\",\"scouting\",\"sections\",\"international\",\"title\"]": "A network with a working context",
  "[\"pages\",\"scouting\",\"sections\",\"international\",\"body\"]": "World Scout Jamborees, Asia-Pacific regional activities, and international Scout networks connect me with people working in youth engagement, media, and partnerships. These relationships inform how I approach cross-cultural projects and communication.",
  "[\"pages\",\"contact\",\"meta\",\"title\"]": "Discuss a Project | Jimmy Park",
  "[\"pages\",\"contact\",\"meta\",\"desc\"]": "Contact Jimmy Park about content strategy, AI prototypes, AX consulting and workshops, or international collaboration.",
  "[\"pages\",\"contact\",\"sections\",\"intro\",\"eyebrow\"]": "Let’s collaborate",
  "[\"pages\",\"contact\",\"sections\",\"intro\",\"title\"]": "Tell me what you want to make possible.",
  "[\"pages\",\"contact\",\"sections\",\"intro\",\"lead\"]": "Content strategy, an AI prototype, a team workshop, or an international project — share the challenge and the people it needs to work for.",
  "[\"pages\",\"home\",\"sections\",\"activities\",\"items\",0]": {
    "kicker": "01 / Content",
    "title": "Content Strategy",
    "desc": "Turn a communication goal into a clear message, the right format, and a plan for production and distribution.",
    "tags": [
      "Editorial planning",
      "Campaigns",
      "Video & media"
    ],
    "href": "/work#video",
    "accent": "burgundy"
  },
  "[\"pages\",\"home\",\"sections\",\"activities\",\"items\",1]": {
    "kicker": "02 / AI",
    "title": "AI in Practice",
    "desc": "Use AI to turn ideas into campaign pages, content tools, and working prototypes built around real project needs.",
    "tags": [
      "Prototyping",
      "Content tools",
      "AI workflows"
    ],
    "href": "/work#vibecoding",
    "accent": "burgundy"
  },
  "[\"pages\",\"home\",\"sections\",\"activities\",\"items\",2]": {
    "kicker": "03 / AX",
    "title": "AX Consulting",
    "desc": "Explore AI transformation from the work itself: identify useful opportunities, test a focused workflow, and help a team take its next step.",
    "tags": [
      "Workflow review",
      "Pilot design",
      "Workshops"
    ],
    "href": "/work#lecture",
    "accent": "burgundy"
  },
  "[\"pages\",\"home\",\"sections\",\"activities\",\"items\",3]": {
    "kicker": "04 / Global",
    "title": "Global Collaboration",
    "desc": "Bring Scouting experience, Asia-Pacific relationships, and international event media work to projects that connect people across borders.",
    "tags": [
      "Asia-Pacific",
      "Scouting",
      "Partnerships"
    ],
    "href": "/scouting#roles",
    "accent": "green"
  },
  "[\"pages\",\"home\",\"sections\",\"snapshot\",\"rows\",0]": {
    "label": "Content & media",
    "value": "BP Media · Founder, 2026–"
  },
  "[\"pages\",\"home\",\"sections\",\"snapshot\",\"rows\",1]": {
    "label": "Asia-Pacific",
    "value": "Communications & Partnerships · 2nd Vice Chair, 2025–2028"
  },
  "[\"pages\",\"home\",\"sections\",\"snapshot\",\"rows\",2]": {
    "label": "International fieldwork",
    "value": "25th World Scout Jamboree · Korean Contingent Media, 2023"
  },
  "[\"pages\",\"home\",\"sections\",\"snapshot\",\"rows\",3]": {
    "label": "Based in",
    "value": "Korea · Korean / English"
  },
  "[\"pages\",\"home\",\"sections\",\"approach\",\"steps\",0]": {
    "num": "01",
    "title": "Understand",
    "desc": "Clarify the audience, the goal, and the way work happens today."
  },
  "[\"pages\",\"home\",\"sections\",\"approach\",\"steps\",1]": {
    "num": "02",
    "title": "Design",
    "desc": "Choose the message, format, or AI use case that fits the need."
  },
  "[\"pages\",\"home\",\"sections\",\"approach\",\"steps\",2]": {
    "num": "03",
    "title": "Make & test",
    "desc": "Produce the content or build a small pilot, then review it with the people who will use it."
  },
  "[\"pages\",\"home\",\"sections\",\"approach\",\"steps\",3]": {
    "num": "04",
    "title": "Put it to use",
    "desc": "Prepare the output, guidance, and next steps for the team."
  },
  "[\"pages\",\"work\",\"sections\",\"lecture\",\"topics\",0]": {
    "name": "Workflow review",
    "desc": "Map recurring tasks, handoffs, and opportunities where AI could help."
  },
  "[\"pages\",\"work\",\"sections\",\"lecture\",\"topics\",1]": {
    "name": "Pilot planning",
    "desc": "Choose one use case, define a useful output, and agree how to review it."
  },
  "[\"pages\",\"work\",\"sections\",\"lecture\",\"topics\",2]": {
    "name": "AI workshops",
    "desc": "Practice turning a real content or web idea into a working prototype."
  },
  "[\"pages\",\"work\",\"sections\",\"lecture\",\"topics\",3]": {
    "name": "Field & youth media",
    "desc": "Workshops on documentation, photography, Scouting, and international communication."
  }
};

function migrateTo5(doc) {
  const hero = doc.pages && doc.pages.home && doc.pages.home.sections && doc.pages.home.sections.hero;
  if (hero) {
    for (const [key, oldLabel, oldHref, nextLabel] of [
      ['ctaPrimary', 'View Work', '/work', 'Explore my work'],
      ['ctaGhost', 'Contact', '/contact', 'Discuss a project']
    ]) {
      if (matchesLegacy(hero[key], { label: oldLabel, href: oldHref })) hero[key] = { label: nextLabel, href: oldHref };
    }
  }
  for (const [path, legacy] of V5_LEGACY) {
    if (path[3] === "hero" && ["ctaPrimary", "ctaGhost"].includes(path[4])) continue;
    let target = doc;
    const historic = V5_TARGETS[JSON.stringify(path)];
    for (let i = 0; i < path.length - 1; i++) {
      target = target && target[path[i]];
    }
    const key = path[path.length - 1];
    // Older stored docs may predate sections such as workshops. Normalize with
    // the legacy order before comparing, while retaining genuinely custom order.
    const saved = target && key === "order" && Array.isArray(legacy)
      ? mergeOrder(legacy, target[key]) : target && target[key];
    if (target && historic !== undefined && matchesLegacy(saved, legacy)) {
      target[key] = JSON.parse(JSON.stringify(historic));
    }
  }
  doc.version = 5;
  return doc;
}

// v5 → v6: the owner replaced the countdown project and supplied travel/media work.
// Keep the v5 indexed project slots stable until this identity-based replacement runs.
// New fields are additive via sanitize; customized unrelated rows remain untouched.
const V6_TRAIN_PROJECT = {"slug": "k-trainradar24", "status": "Live", "accent": "burgundy", "title": "K-TrainRadar24", "desc": "A map that estimates train positions across South Korea using published timetables and public rail data.", "href": "https://scoutingapp.net/ktrainrader24/", "image": ""};
function migrateTo6(doc) {
  const copy = value => JSON.parse(JSON.stringify(value));
  const isCountdown = item => item && (/^(?:jamboree[ -]d[ -]?count|d[ _-]?day(?: count)?(?: project)?)$/i.test(item.title || "") || item.slug === "jamboree-dcount");
  const replaceProject = (section, replacement) => {
    if (!section || !Array.isArray(section.items)) return;
    const index = section.items.findIndex(isCountdown);
    section.items = section.items.filter(item => !isCountdown(item));
    if (!section.items.some(item => item.title === replacement.title || (item.href && item.href === replacement.href))) {
      section.items.splice(index < 0 ? section.items.length : index, 0, copy(replacement));
    }
  };
  const pages = doc.pages || {};
  const home = pages.home && pages.home.sections;
  const work = pages.work && pages.work.sections;
  const scouting = pages.scouting && pages.scouting.sections;
  replaceProject(home && home.projects, {"tag": "Web · Transport data", "title": "K-TrainRadar24", "desc": "A map that estimates train positions across South Korea using published timetables and public rail data.", "href": "https://scoutingapp.net/ktrainrader24/", "image": ""});
  replaceProject(work && work.vibecoding, V6_TRAIN_PROJECT);
  if (scouting && scouting.mediaprojects && Array.isArray(scouting.mediaprojects.items)) {
    scouting.mediaprojects.items = scouting.mediaprojects.items.filter(item => !isCountdown(item));
  }
  if (scouting && scouting.timeline && Array.isArray(scouting.timeline.items)) {
    scouting.timeline.items = scouting.timeline.items.map(item => {
      if (!/Jamboree D-count/i.test((item.title || "") + " " + (item.context || ""))) return item;
      return { ...item, title: "Scouting web experiments", context: "I experiment with web projects such as Scout Tour Assistant to make Scouting places and information easier to explore." };
    });
  }
  doc.version = 6;
  return doc;
}

// v6 → v7: resume the owner’s project, identity and network goals.
// No KV writes during reads; replace only unchanged seed values and video rows.
const V7_SEEDS = [
  [
    [
      "global",
      "seo",
      "title"
    ],
    "Jimmy Park | Content Strategy, AI & AX Consulting"
  ],
  [
    [
      "global",
      "seo",
      "desc"
    ],
    "Jimmy Park connects content strategy, hands-on AI work, and practical AI transformation consulting with a global network built through Scouting and Asia-Pacific collaboration."
  ],
  [
    [
      "pages",
      "home",
      "meta",
      "title"
    ],
    "Jimmy Park | Content Strategy, AI & AX Consulting"
  ],
  [
    [
      "pages",
      "home",
      "meta",
      "desc"
    ],
    "Jimmy Park connects content strategy, hands-on AI work, and practical AI transformation consulting with a global network built through Scouting and Asia-Pacific collaboration."
  ],
  [
    [
      "pages",
      "home",
      "order"
    ],
    [
      "hero",
      "activities",
      "snapshot",
      "projects",
      "approach",
      "cta"
    ]
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "hero",
      "lead"
    ],
    "I plan content, build with AI, and help teams explore better ways of working — with a global network rooted in Scouting and Asia-Pacific collaboration."
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "hero",
      "title"
    ],
    "Content with purpose.\nAI put to work."
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "hero",
      "eyebrow"
    ],
    "Content Strategist · AI Practitioner · AX Consultant · Global Collaborator"
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "activities",
      "title"
    ],
    "From the first idea to work people can use."
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "activities",
      "eyebrow"
    ],
    "Four ways I contribute"
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "activities",
      "items"
    ],
    [
      {
        "kicker": "01 / Content",
        "title": "Content Strategy",
        "desc": "Turn a communication goal into a clear message, the right format, and a plan for production and distribution.",
        "tags": [
          "Editorial planning",
          "Campaigns",
          "Video & media"
        ],
        "href": "/work#video",
        "accent": "burgundy"
      },
      {
        "kicker": "02 / AI",
        "title": "AI in Practice",
        "desc": "Use AI to turn ideas into campaign pages, content tools, and working prototypes built around real project needs.",
        "tags": [
          "Prototyping",
          "Content tools",
          "AI workflows"
        ],
        "href": "/work#vibecoding",
        "accent": "burgundy"
      },
      {
        "kicker": "03 / AX",
        "title": "AX Consulting",
        "desc": "Explore AI transformation from the work itself: identify useful opportunities, test a focused workflow, and help a team take its next step.",
        "tags": [
          "Workflow review",
          "Pilot design",
          "Workshops"
        ],
        "href": "/work#lecture",
        "accent": "burgundy"
      },
      {
        "kicker": "04 / Global",
        "title": "Global Collaboration",
        "desc": "Bring Scouting experience, Asia-Pacific relationships, and international event media work to projects that connect people across borders.",
        "tags": [
          "Asia-Pacific",
          "Scouting",
          "Partnerships"
        ],
        "href": "/scouting#roles",
        "accent": "green"
      }
    ]
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "projects",
      "title"
    ],
    "Where the work takes shape."
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "projects",
      "eyebrow"
    ],
    "Selected Projects"
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "projects",
      "items"
    ],
    [
      {
        "tag": "Content · Education",
        "title": "Korea Dream Path",
        "desc": "An education and youth-growth initiative connecting content, learning, and global collaboration.",
        "href": "/work#video",
        "image": ""
      },
      {
        "tag": "AI practice · Prototype",
        "title": "Scout Tour Assistant",
        "desc": "A map-based prototype that organizes meaningful Scouting places into an explorable resource.",
        "href": "/work#vibecoding",
        "image": ""
      },
      {
        "tag": "Web · Transport data",
        "title": "K-TrainRadar24",
        "desc": "A map that estimates train positions across South Korea using published timetables and public rail data.",
        "href": "https://scoutingapp.net/ktrainrader24/",
        "image": ""
      }
    ]
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "cta",
      "button",
      "label"
    ],
    "Discuss a project"
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "cta",
      "title"
    ],
    "What are you working on?"
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "cta",
      "body"
    ],
    "A content challenge, an AI idea, a team workflow, or an international project — let’s work out a useful next step."
  ],
  [
    [
      "pages",
      "work",
      "sections",
      "video",
      "desc"
    ],
    "I translate a project’s purpose into an audience, a message, and a format. From campaign concepts to interviews and short-form video, I plan how the content will be made and where it will be used."
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "hero",
      "ctaPrimary"
    ],
    {
      "label": "Explore my work",
      "href": "/work"
    }
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "hero",
      "ctaGhost"
    ],
    {
      "label": "Discuss a project",
      "href": "/contact"
    }
  ]
];
const V6_VIDEO_CASES = [
  {
    "id": "ai2re",
    "title": "AI2RE by SPAID",
    "year": "2025",
    "role": "Planning & Direction Lead",
    "desc": "CES Innovation Award promotional film for AI2RE.",
    "href": "https://www.youtube.com/watch?v=OmnvbFs-6Ws",
    "image": "https://i.ytimg.com/vi/OmnvbFs-6Ws/hqdefault.jpg",
    "format": "Technology · Promotional film",
    "linkLabel": "Watch film"
  },
  {
    "id": "manas",
    "title": "MANAS — Intelligent Navigation Support System",
    "year": "2024",
    "role": "Planning & Direction Lead",
    "desc": "A promotional film created for use at SMM in Hamburg, Germany.",
    "href": "https://www.youtube.com/watch?v=As1BN53BpFY",
    "image": "https://i.ytimg.com/vi/As1BN53BpFY/hqdefault.jpg",
    "format": "Maritime technology · Exhibition",
    "linkLabel": "Watch film"
  },
  {
    "id": "daekyo",
    "title": "Daekyo Newif · Jangsuhae",
    "year": "2024",
    "role": "Direction, Production & Editing Lead",
    "desc": "TV commercial for Daekyo Newif’s Jangsuhae deep-sea water.",
    "href": "https://www.youtube.com/watch?v=DJcwT3V79B0",
    "image": "https://i.ytimg.com/vi/DJcwT3V79B0/hqdefault.jpg",
    "format": "Brand · TV commercial",
    "linkLabel": "Watch film"
  },
  {
    "id": "kb-life",
    "title": "KB Life · Hashtag Interviews",
    "year": "",
    "role": "Lead Filming & Editing",
    "desc": "A branded interview series sharing people’s stories and perspectives on life.",
    "href": "https://www.youtube.com/playlist?list=PL7K0gdyN-9BQjyWAFqmtk9vfBv8qwmyuE",
    "image": "",
    "format": "Brand · Interview series",
    "linkLabel": "View playlist"
  },
  {
    "id": "military-concert",
    "title": "12th Infantry Division · 69th Anniversary Concert",
    "year": "2021",
    "role": "Video Direction, Filming & Editing Lead",
    "desc": "Military band concert film for the division’s 69th anniversary.",
    "href": "https://youtu.be/36-q294zBtQ",
    "image": "https://i.ytimg.com/vi/36-q294zBtQ/hqdefault.jpg",
    "format": "Live event · Concert",
    "linkLabel": "Watch film"
  },
  {
    "id": "inha-mun",
    "title": "Inha Model United Nations",
    "year": "2019",
    "role": "Lead Filming & Editing",
    "desc": "Event sketch and closing film for the first Inha University Model UN.",
    "href": "https://youtu.be/HCb285yis9M",
    "image": "https://i.ytimg.com/vi/HCb285yis9M/hqdefault.jpg",
    "format": "University · Event film",
    "linkLabel": "Watch film"
  }
];
// Seeds written before v9 address Work sections that now live on Dev Work.
const V9_MOVED = ['vibecoding', 'lecture'];
function currentDefault(path) {
  const moved = path[0] === 'pages' && path[1] === 'work' && path[2] === 'sections' && V9_MOVED.includes(path[3]);
  return (moved ? ['pages', 'dev', ...path.slice(2)] : path).reduce((value, key) => value == null ? undefined : value[key], DEFAULT);
}
function migrateTo7(doc) {
  const clone = value => JSON.parse(JSON.stringify(value));
  for (const [path, previous] of V7_SEEDS) {
    let target = doc;
    for (const key of path.slice(0, -1)) target = target && target[key];
    const key = path[path.length - 1], next = currentDefault(path);
    const saved = target && key === 'order' ? mergeOrder(previous, target[key]) : target && target[key];
    if (target && next !== undefined && matchesLegacy(saved, previous)) target[key] = clone(next);
  }
  const video = doc.pages && doc.pages.work && doc.pages.work.sections && doc.pages.work.sections.video;
  if (video && matchesLegacy(video.cases, V6_VIDEO_CASES)) video.cases = clone(DEFAULT.pages.work.sections.video.cases);
  doc.version = 7;
  return doc;
}

// v8: owner-requested removals, actual tour URL and professional positioning.
const V8_SEEDS = [
  [
    [
      "global",
      "brand",
      "roleline"
    ],
    "Content Strategist · AI Practitioner · AX Consultant · Global Collaborator"
  ],
  [
    [
      "global",
      "seo",
      "title"
    ],
    "Jimmy Park (박지민) | Content, Video & AI"
  ],
  [
    [
      "global",
      "seo",
      "desc"
    ],
    "Jimmy Park (박지민, Park Jimin) is a Korea-based content strategist, video producer and AI practitioner. Explore credited projects, Scouting roles and ways to collaborate."
  ],
  [
    [
      "pages",
      "contact",
      "sections",
      "intro",
      "lead"
    ],
    "Content strategy, an AI prototype, a team workshop, or an international project — share the challenge and the people it needs to work for."
  ],
  [
    [
      "pages",
      "contact",
      "sections",
      "intro",
      "title"
    ],
    "Tell me what you want to make possible."
  ],
  [
    [
      "pages",
      "contact",
      "meta",
      "title"
    ],
    "Discuss a Project | Jimmy Park"
  ],
  [
    [
      "pages",
      "contact",
      "meta",
      "desc"
    ],
    "Contact Jimmy Park about content strategy, AI prototypes, AX consulting and workshops, or international collaboration."
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "hero",
      "eyebrow"
    ],
    "Content strategy · Video production · AI & AX"
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "hero",
      "title"
    ],
    "From a clear brief\nto content that works."
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "hero",
      "lead"
    ],
    "I’m Jimmy Park, a Korea-based content strategist and video producer. I plan, direct, film and edit — and build practical AI tools for content teams."
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "activities",
      "items"
    ],
    [
      {
        "kicker": "01 / Content",
        "title": "Content & Video Production",
        "desc": "Commission a campaign concept, keynote video, interview series or event film — with a clear brief and defined production responsibilities.",
        "tags": [
          "Concept & script",
          "Direction & production",
          "Editing & delivery"
        ],
        "href": "/work#video",
        "accent": "burgundy"
      },
      {
        "kicker": "02 / AI",
        "title": "AI in Practice",
        "desc": "Build and test a focused content tool, campaign page or AI-assisted prototype around one practical need.",
        "tags": [
          "Prototyping",
          "Content tools",
          "AI workflows"
        ],
        "href": "/work#vibecoding",
        "accent": "burgundy"
      },
      {
        "kicker": "03 / AX",
        "title": "AX Consulting",
        "desc": "Review a content workflow, plan a small AI pilot or arrange a hands-on team workshop with a clear starting point.",
        "tags": [
          "Workflow review",
          "Pilot design",
          "Workshops"
        ],
        "href": "/work#lecture",
        "accent": "burgundy"
      },
      {
        "kicker": "04 / Global",
        "title": "Global Collaboration",
        "desc": "Discuss Scouting media, international events and cross-cultural projects, grounded in my documented Asia-Pacific roles.",
        "tags": [
          "Asia-Pacific",
          "Scouting",
          "Partnerships"
        ],
        "href": "/scouting#roles",
        "accent": "green"
      }
    ]
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "activities",
      "title"
    ],
    "A defined scope. A useful deliverable."
  ],
  [
    [
      "pages",
      "home",
      "sections",
      "projects",
      "title"
    ],
    "A place to start. A reason to stay in touch."
  ],
  [
    [
      "pages",
      "home",
      "meta",
      "title"
    ],
    "Jimmy Park (박지민) | Content, Video & AI"
  ],
  [
    [
      "pages",
      "home",
      "meta",
      "desc"
    ],
    "Jimmy Park (박지민, Park Jimin) is a Korea-based content strategist, video producer and AI practitioner. Explore credited projects, Scouting roles and ways to collaborate."
  ],
  [
    [
      "pages",
      "work",
      "sections",
      "intro",
      "lead"
    ],
    "Content planning, hands-on AI work, and practical AI adoption — connected by the same question: what will help people do their work better?"
  ],
  [
    [
      "pages",
      "work",
      "sections",
      "intro",
      "title"
    ],
    "Strategy that moves into practice."
  ],
  [
    [
      "pages",
      "work",
      "sections",
      "lecture",
      "desc"
    ],
    "AX means AI transformation: applying AI to the way a team works. We can review a content workflow, choose a focused pilot, and plan how people will use it. My workshops draw on field media, content workflows, and AI-assisted prototyping."
  ],
  [
    [
      "pages",
      "work",
      "sections",
      "lecture",
      "title"
    ],
    "AX Consulting & Workshops"
  ],
  [
    [
      "pages",
      "work",
      "sections",
      "lecture",
      "sub"
    ],
    "Practical AI adoption, shaped around your team"
  ],
  [
    [
      "pages",
      "work",
      "sections",
      "vibecoding",
      "desc"
    ],
    "I use AI and web tools to build campaign pages, organize content flows, and test small systems. These projects show how I move from a practical need to a working prototype."
  ],
  [
    [
      "pages",
      "work",
      "sections",
      "vibecoding",
      "title"
    ],
    "AI in Practice"
  ],
  [
    [
      "pages",
      "work",
      "sections",
      "vibecoding",
      "sub"
    ],
    "Ideas turned into usable tools and prototypes"
  ],
  [
    [
      "pages",
      "work",
      "sections",
      "video",
      "title"
    ],
    "Plan the story. Shape the content."
  ],
  [
    [
      "pages",
      "work",
      "sections",
      "video",
      "sub"
    ],
    "From communication goals to production and distribution"
  ],
  [
    [
      "pages",
      "work",
      "meta",
      "title"
    ],
    "Content, AI & AX Consulting | Jimmy Park"
  ],
  [
    [
      "pages",
      "work",
      "meta",
      "desc"
    ],
    "Explore Jimmy Park’s content planning, AI-assisted prototypes, AX consulting and workshops, and field media production."
  ],
  [
    [
      "pages",
      "scouting",
      "sections",
      "timeline",
      "note"
    ],
    "From Scout (2003) to Scout Leader (2014) — tap any item to expand."
  ],
  [
    [
      "pages",
      "scouting",
      "sections",
      "timeline",
      "title"
    ],
    "Scouting History"
  ],
  [
    [
      "pages",
      "scouting",
      "sections",
      "hero",
      "title"
    ],
    "Connections built through shared work."
  ],
  [
    [
      "pages",
      "scouting",
      "sections",
      "roles",
      "items"
    ],
    [
      {
        "title": "National Commissioner on PR II",
        "org": "Korea Scout Association",
        "period": "2022–2024",
        "accent": "neutral"
      },
      {
        "title": "APR Communication & Partnerships",
        "org": "2nd Vice Chair",
        "period": "2025–2028",
        "accent": "neutral"
      },
      {
        "title": "Deputy Head of Media Dept.",
        "org": "25th World Scout Jamboree",
        "period": "2023",
        "accent": "neutral"
      },
      {
        "title": "BP Media",
        "org": "Founder",
        "period": "2026–",
        "accent": "green"
      }
    ]
  ],
  [
    [
      "pages",
      "scouting",
      "meta",
      "title"
    ],
    "Global Network & Scouting | Jimmy Park"
  ],
  [
    [
      "pages",
      "scouting",
      "meta",
      "desc"
    ],
    "Jimmy Park’s international network is rooted in Scouting, Asia-Pacific communications and partnerships, and World Scout Jamboree media work."
  ]
];
function migrateTo8(doc) {
  const hero = doc.pages && doc.pages.scouting && doc.pages.scouting.sections && doc.pages.scouting.sections.hero;
  if (hero) { hero.image = DEFAULT.pages.scouting.sections.hero.image; hero.badge = DEFAULT.pages.scouting.sections.hero.badge; hero.caption = DEFAULT.pages.scouting.sections.hero.caption; }
  for (const [path, previous] of V8_SEEDS) {
    let target = doc;
    for (const key of path.slice(0, -1)) target = target && target[key];
    const key = path[path.length - 1], next = currentDefault(path);
    if (target && next !== undefined && matchesLegacy(target[key], previous)) target[key] = JSON.parse(JSON.stringify(next));
  }
  const work = doc.pages && doc.pages.work && doc.pages.work.sections;
  if (work && work.vibecoding && Array.isArray(work.vibecoding.items)) {
    work.vibecoding.items = work.vibecoding.items.filter(item => !['card-news','bp-media-tools'].includes(item.slug) && !['Card News Generator','BP Media Tools'].includes(item.title));
    for (const item of work.vibecoding.items) {
      if (item.slug === 'scout-tour-assistant' || item.title === 'Scout Tour Assistant') {
        item.href = 'https://scoutingapp.net/tour/'; item.status = 'Live';
        if (item.desc === 'A map-based prototype for discovering and organizing meaningful Scouting places.') item.desc = 'A map for finding Scout units, national offices and heritage sites near a chosen location.';
      }
    }
  }
  doc.version = 8;
  return doc;
}

// v9: Work splits into Media Work (/work) and Dev Work (/dev). The AI practice and AX
// workshop sections move intact with their visibility and relative order; custom copy is
// kept. Only unchanged v8 seed values change, and links to the moved anchors follow them.
const V9_SEEDS = [
  [["pages","home","sections","activities","items"],[{"kicker":"01 / Content","title":"Content Strategy & Video Production","desc":"Turn a communication brief into a clear concept, script and production plan. My project work spans branded films, keynote videos, interviews and event media.","tags":["Concept & script","Direction & production","Editing & delivery"],"href":"/work#video","accent":"burgundy"},{"kicker":"02 / AI","title":"Applied AI & Web Prototyping","desc":"Use AI-assisted development to build focused web tools and test workflows around a practical need. Explore the available projects.","tags":["Prototyping","Content tools","AI workflows"],"href":"/work#vibecoding","accent":"burgundy"},{"kicker":"03 / AX","title":"AI Workflow Consulting & Workshops","desc":"Review recurring content tasks, define a focused AI pilot and give your team hands-on practice with a real workflow.","tags":["Workflow review","Pilot design","Workshops"],"href":"/work#lecture","accent":"burgundy"},{"kicker":"04 / Global","title":"Global Scouting & Collaboration","desc":"Connect content and field media with international Scouting experience, Asia-Pacific communications and cross-cultural collaboration.","tags":["Asia-Pacific","Scouting","Partnerships"],"href":"/scouting#roles","accent":"green"}]],
  [["pages","work","meta","title"],"Video Production, Applied AI & AX Workshops | Jimmy Park"],
  [["pages","work","meta","desc"],"Explore Jimmy Park’s video production credits, AI-assisted web projects, practical AX workshops and event photography. View films and discuss a project."],
  [["pages","work","sections","intro","eyebrow"],"Work & collaboration"],
  [["pages","work","sections","intro","title"],"Video production, applied AI\nand practical workshops."],
  [["pages","work","sections","intro","lead"],"Explore video production credits, web tools built with AI-assisted development, and collaboration opportunities in content strategy and AI adoption."],
  [["pages","work","sections","photography","kicker"],"04 / Field production"],
  [["pages","work","sections","cta","title"],"Have a brief, a workflow, or an idea to explore?"],
  [["pages","work","sections","cta","body"],"Share the goal, the people involved, and what you need to deliver. We can define the content, prototype, or workshop that fits."]
];
const V9_LINKS = { "/work#vibecoding": "/dev#vibecoding", "/work#lecture": "/dev#lecture" };
function retargetMovedLinks(value) {
  if (!value || typeof value !== 'object') return;
  for (const key of Object.keys(value)) {
    if (key === 'href' && typeof value[key] === 'string' && V9_LINKS[value[key].trim()]) value[key] = V9_LINKS[value[key].trim()];
    else retargetMovedLinks(value[key]);
  }
}
function migrateTo9(doc) {
  const object = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const pages = object(doc.pages) ? doc.pages : (doc.pages = {});
  const work = object(pages.work) ? pages.work : null;
  const dev = object(pages.dev) ? pages.dev : (pages.dev = {});
  if (!object(dev.sections)) dev.sections = {};
  if (work && object(work.sections)) {
    for (const id of V9_MOVED) {
      if (work.sections[id] !== undefined && dev.sections[id] === undefined) dev.sections[id] = work.sections[id];
      delete work.sections[id];
    }
  }
  if (work && Array.isArray(work.hidden)) {
    const moved = work.hidden.filter(id => V9_MOVED.includes(id));
    work.hidden = work.hidden.filter(id => !V9_MOVED.includes(id));
    if (moved.length) dev.hidden = [...new Set([...(Array.isArray(dev.hidden) ? dev.hidden : []), ...moved])];
  }
  if (work && Array.isArray(work.order) && !Array.isArray(dev.order)) {
    const movedOrder = work.order.filter((id, i) => V9_MOVED.includes(id) && work.order.indexOf(id) === i);
    if (movedOrder.length === V9_MOVED.length) dev.order = ['intro', 'sites', ...movedOrder, 'cta'];
  }
  for (const [path, previous] of V9_SEEDS) {
    let target = doc;
    for (const key of path.slice(0, -1)) target = target && target[key];
    const key = path[path.length - 1];
    if (target && matchesLegacy(target[key], previous)) target[key] = JSON.parse(JSON.stringify(currentDefault(path)));
  }
  retargetMovedLinks(pages);
  doc.version = 9;
  return doc;
}

// v10: solution-maker positioning, need-first Dev Work showcase and a clearer Contact page.
// Only unchanged v9 seed values move; website rows gain summary/need/built/mobileImage.
const V10_SEEDS = [
  [["global","brand","roleline"],"Content strategy · Video production · Applied AI · Global Scouting"],
  [["global","seo","title"],"Jimmy Park (박지민) | Content Strategy, Video & AI"],
  [["global","seo","desc"],"Jimmy Park (박지민) is a Korea-based content strategist and video producer working across branded content, applied AI, AX workshops and global Scouting."],
  [["global","contact","phone"],"010.5418.6124"],
  [["pages","home","meta","title"],"Jimmy Park (박지민) | Content Strategy, Video & AI"],
  [["pages","home","meta","desc"],"Jimmy Park (박지민) is a Korea-based content strategist and video producer working across branded content, applied AI, AX workshops and global Scouting."],
  [["pages","home","sections","hero","eyebrow"],"Content strategy · Video production · Applied AI"],
  [["pages","home","sections","hero","title"],"Content strategy.\nVideo production.\nApplied AI."],
  [["pages","home","sections","hero","lead"],"I’m Jimmy Park, a Korea-based content strategist and video producer. I develop content from brief to delivery, build AI-assisted web tools, and help teams explore practical AI workflows."],
  [["pages","home","sections","hero","ctaPrimary"],{"label":"Start a project","href":"/contact"}],
  [["pages","home","sections","hero","caption"],"Content, technology, and people."],
  [["pages","home","sections","selected","eyebrow"],"Selected production work"],
  [["pages","home","sections","selected","title"],"The brief. The role. The work."],
  [["pages","home","sections","activities","eyebrow"],"What you can bring me in for"],
  [["pages","home","sections","activities","title"],"Expertise for your next project."],
  [["pages","home","sections","activities","items"],[{"kicker":"01 / Content","title":"Content Strategy & Video Production","desc":"Turn a communication brief into a clear concept, script and production plan. My project work spans branded films, keynote videos, interviews and event media.","tags":["Concept & script","Direction & production","Editing & delivery"],"href":"/work#video","accent":"burgundy"},{"kicker":"02 / AI","title":"Web Development & Applied AI","desc":"Build websites and focused web tools with AI-assisted development, from public pages to the forms and admin consoles behind them. Explore the live sites.","tags":["Websites","Web tools","AI workflows"],"href":"/dev","accent":"burgundy"},{"kicker":"03 / AX","title":"AI Workflow Consulting & Workshops","desc":"Review recurring content tasks, define a focused AI pilot and give your team hands-on practice with a real workflow.","tags":["Workflow review","Pilot design","Workshops"],"href":"/dev#lecture","accent":"burgundy"},{"kicker":"04 / Global","title":"Global Scouting & Collaboration","desc":"Connect content and field media with international Scouting experience, Asia-Pacific communications and cross-cultural collaboration.","tags":["Asia-Pacific","Scouting","Partnerships"],"href":"/scouting#roles","accent":"green"}]],
  [["pages","home","sections","snapshot","body"],"Jimmy Park (박지민, Park Jimin) is a Korea-based content strategist, video producer and AI practitioner. He founded BP Media and works across content production, practical AI tools and international Scouting collaboration."],
  [["pages","home","sections","snapshot","detail"],"His portfolio includes technology films, educational web series, institutional communication and event media. He works in Korean and English; project credits and dated Scouting roles are listed on this site."],
  [["pages","home","sections","approach","eyebrow"],"How we can work together"],
  [["pages","home","sections","approach","title"],"Start with the work. Build a useful next step."],
  [["pages","home","sections","approach","steps"],[{"num":"01","title":"Understand","desc":"Clarify the audience, the goal, and the way work happens today."},{"num":"02","title":"Design","desc":"Choose the message, format, or AI use case that fits the need."},{"num":"03","title":"Make & test","desc":"Produce the content or build a small pilot, then review it with the people who will use it."},{"num":"04","title":"Put it to use","desc":"Prepare the output, guidance, and next steps for the team."}]],
  [["pages","home","sections","cta","title"],"Have a brief in mind?"],
  [["pages","home","sections","cta","body"],"Tell me the audience, deliverables and timing. For introductions or Scouting collaboration, a short hello is welcome too."],
  [["pages","home","sections","cta","button"],{"label":"Start a conversation","href":"/contact"}],
  [["pages","dev","meta","title"],"Dev Work: Websites & Applied AI | Jimmy Park"],
  [["pages","dev","meta","desc"],"Live websites developed by Jimmy Park, including Korea Dream Path, a fermented-foods cooperative, the nfee reporting service and the BANGINOJA travel community, plus applied AI tools and AX workshops."],
  [["pages","dev","sections","intro","title"],"Websites and web tools,\nbuilt for real use."],
  [["pages","dev","sections","intro","lead"],"Live websites I have developed for education, a food cooperative, after-school program administration and a travel community, alongside applied AI tools and practical AI workflow workshops."],
  [["pages","dev","sections","sites","sub"],"Developed, launched and in use"],
  [["pages","dev","sections","sites","desc"],"Websites I have developed and launched, from public pages to the forms, member accounts and admin consoles behind them. Each link opens the live site."],
  [["pages","contact","meta","title"],"Contact Jimmy Park | Video, AI & Project Collaboration"],
  [["pages","contact","meta","desc"],"Contact Jimmy Park for content strategy, video production, AI-assisted web projects, practical workshops and international Scouting collaboration."],
  [["pages","contact","sections","intro","eyebrow"],"Let’s collaborate"],
  [["pages","contact","sections","intro","title"],"Discuss a video, AI\nor collaboration project."],
  [["pages","contact","sections","intro","lead"],"Share your goal, audience, timeline and expected deliverables. Contact me about content strategy and video production, AI prototypes, practical workshops or Scouting collaboration."]
];
const V10_SITE_ROWS = [{"id":"korea-dream-path","title":"Korea Dream Path","year":"2026","role":"Web development","desc":"A global learning platform connecting young people worldwide with Korean higher education, with program, scholarship and online application pages.","stack":"Cloudflare Workers · KV · D1 · R2","format":"Education · Global learning platform","href":"https://koreadreampath.com","linkLabel":"Visit koreadreampath.com","image":"/assets/img/dev/korea-dream-path.jpg"},{"id":"charmjt","title":"Authentic Korean Traditional Fermented Foods Cooperative","year":"2026","role":"Web development","desc":"The cooperative’s official website for fermentation education, instructor-course applications, a product shop with order lookup, news and an admin console.","stack":"Cloudflare Pages Functions · D1 · R2","format":"Food cooperative · Official website","href":"https://charmjt.org","linkLabel":"Visit charmjt.org","image":"/assets/img/dev/charmjt.jpg"},{"id":"nfee","title":"nfee","year":"2026","role":"Web development","desc":"A web service for after-school program instructors to write result reports and fee claims, print them in the original A4 forms and submit them for administrator review.","stack":"Cloudflare Pages Functions · D1","format":"Education administration · Web service","href":"https://nfee.app","linkLabel":"Visit nfee.app","image":"/assets/img/dev/nfee.jpg"},{"id":"banginoja","title":"BANGINOJA","year":"2026","role":"Web development","desc":"A community for exploring Korea’s history, culture and nature through palace and regional tours, lectures, history columns and a members’ community.","stack":"React · Cloudflare Workers · D1 · R2","format":"Travel community · Korean history & culture","href":"https://bgnj.net","linkLabel":"Visit bgnj.net","image":"/assets/img/dev/banginoja.jpg"}];
function migrateTo10(doc) {
  for (const [path, previous] of V10_SEEDS) {
    let target = doc;
    for (const key of path.slice(0, -1)) target = target && target[key];
    const key = path[path.length - 1];
    if (target && matchesLegacy(target[key], previous)) target[key] = JSON.parse(JSON.stringify(currentDefault(path)));
  }
  const sites = doc.pages && doc.pages.dev && doc.pages.dev.sections && doc.pages.dev.sections.sites;
  if (sites && Array.isArray(sites.items)) {
    sites.items = sites.items.map(row => {
      if (!row || typeof row !== 'object' || Array.isArray(row)) return row;
      const seed = V10_SITE_ROWS.find(previous => matchesLegacy(row, previous));
      const next = seed && DEFAULT.pages.dev.sections.sites.items.find(item => item.id === seed.id);
      if (next) return JSON.parse(JSON.stringify(next));
      // Custom rows keep their text; new fields start empty rather than inheriting the first default row.
      return { ...row, summary: row.summary !== undefined ? row.summary : (row.desc || ''), need: row.need || '', built: row.built || '', mobileImage: row.mobileImage || '' };
    });
  }
  doc.version = 10;
  return doc;
}

// v11: each website row shows what runs behind it — admin features, key back-end facts and,
// where a demo without personal data exists, an admin screenshot.
const V11_SEEDS = [
  [["pages","dev","sections","sites","desc"],"Each site began with what its users and team needed to do. Every one is live and in use."]
];
const V11_SITE_ROWS = [{"id":"korea-dream-path","title":"Korea Dream Path","format":"Education · Global learning platform","year":"2026","role":"Planning & development","summary":"A global learning platform connecting young people worldwide with Korean higher education.","need":"One place where young people around the world can discover programs and scholarships and apply online.","built":"Program and scholarship pages, an online application flow, member sign-up, news and stories, and an admin console for the team.","stack":"Cloudflare Workers · KV · D1 · R2","href":"https://koreadreampath.com","linkLabel":"Visit koreadreampath.com","image":"/assets/img/dev/korea-dream-path.jpg","mobileImage":"/assets/img/dev/korea-dream-path-mobile.jpg"},{"id":"charmjt","title":"Authentic Korean Traditional Fermented Foods Cooperative","format":"Food cooperative · Official website","year":"2026","role":"Planning & development","summary":"The official website of a traditional fermented-foods cooperative.","need":"One site where visitors can learn about fermentation education, apply for the instructor course and order the cooperative’s products.","built":"Education and course-application pages, a product shop with guest order lookup, member accounts, a news board and an admin console.","stack":"Cloudflare Pages Functions · D1 · R2","href":"https://charmjt.org","linkLabel":"Visit charmjt.org","image":"/assets/img/dev/charmjt.jpg","mobileImage":"/assets/img/dev/charmjt-mobile.jpg"},{"id":"nfee","title":"nfee","format":"Education administration · Web service","year":"2026","role":"Planning & development","summary":"A reporting service for after-school program instructors.","need":"Instructors who are not used to computers had to file program reports and fee claims in fixed A4 formats, and administrators had to review them.","built":"A step-by-step writing flow, print-ready A4 forms, school confirmation links with signatures and an administrator review console.","stack":"Cloudflare Pages Functions · D1","href":"https://nfee.app","linkLabel":"Visit nfee.app","image":"/assets/img/dev/nfee.jpg","mobileImage":"/assets/img/dev/nfee-mobile.jpg"},{"id":"banginoja","title":"BANGINOJA","format":"Travel community · Korean history & culture","year":"2026","role":"Planning & development","summary":"A travel community for exploring Korea’s history, culture and nature.","need":"A home for a travel community’s tours, lectures and history writing, where members can join in and talk.","built":"Tour and lecture pages, history columns, a members’ community board and an admin console.","stack":"React · Cloudflare Workers · D1 · R2","href":"https://bgnj.net","linkLabel":"Visit bgnj.net","image":"/assets/img/dev/banginoja.jpg","mobileImage":"/assets/img/dev/banginoja-mobile.jpg"}];
function upgradeSiteRows(items, nextRows) {
  if (!Array.isArray(items)) return items;
  return items.map(row => {
    if (!row || typeof row !== 'object' || Array.isArray(row)) return row;
    const seed = V11_SITE_ROWS.find(previous => matchesLegacy(row, previous));
    const next = seed && (nextRows.find(item => item.id === seed.id) || DEFAULT.pages.dev.sections.sites.items.find(item => item.id === seed.id));
    if (next) return JSON.parse(JSON.stringify(next));
    // Custom rows start without back-end details instead of inheriting the first default row.
    return { ...row, backend: row.backend || '', stats: row.stats || '', adminImage: row.adminImage || '', adminCaption: row.adminCaption || '' };
  });
}
function migrateTo11(doc) {
  for (const [path, previous] of V11_SEEDS) {
    let target = doc;
    for (const key of path.slice(0, -1)) target = target && target[key];
    const key = path[path.length - 1];
    if (target && matchesLegacy(target[key], previous)) target[key] = JSON.parse(JSON.stringify(currentDefault(path)));
  }
  const pages = doc.pages || {};
  const sites = pages.dev && pages.dev.sections && pages.dev.sections.sites;
  if (sites) sites.items = upgradeSiteRows(sites.items, DEFAULT.pages.dev.sections.sites.items);
  const selected = pages.home && pages.home.sections && pages.home.sections.selected;
  if (selected) selected.sites = upgradeSiteRows(selected.sites, DEFAULT.pages.home.sections.selected.sites);
  doc.version = 11;
  return doc;
}

// v12: the owner's goal is winning projects. Korea Dream Path is shown as the owner's own
// platform (CEO), home features the strongest recent films, Insights leaves the navigation
// until it has posts, and early seed values that older migrations missed are refreshed.
const V12_SEEDS = [
  [["pages","home","sections","hero","eyebrow"],"Solution maker · Content · Web · AI"],
  [["pages","home","sections","hero","image"],"/assets/img/jimmy-park-portrait.jpg?v=0.5.1"],
  [["pages","home","sections","selected","cases"],[{"id":"ai2re","title":"AI2RE by SPAID","year":"2025","role":"Planning & Direction Lead","desc":"CES Innovation Award promotional film for AI2RE.","href":"https://www.youtube.com/watch?v=OmnvbFs-6Ws","image":"https://i.ytimg.com/vi/OmnvbFs-6Ws/hqdefault.jpg","format":"Technology · Promotional film","linkLabel":"Watch film"},{"id":"d-hack","title":"D-Hack × Sisa Japanese","year":"2021","role":"Planning & Direction","desc":"A Japanese-learning web entertainment series featuring D-Hack.","href":"https://drive.google.com/drive/folders/1oss4rQepxf1_Bi1ryEBJyThOrAzhZeIh","image":"/assets/img/video/d-hack.jpg","format":"Education · Web series","linkLabel":"View series"},{"id":"siheung","title":"Siheung Policy EZ","year":"2021","role":"Planning, Direction, Filming & Editing","desc":"A policy information series using presenter footage, chroma key and motion graphics.","href":"https://drive.google.com/drive/folders/14K3KOWnmX50TZKDFmjr4isRzpRZs6SmO","image":"/assets/img/video/siheung.jpg","format":"Public communication · Video series","linkLabel":"View series"}]],
  [["pages","home","sections","snapshot","body"],"Jimmy Park (박지민, Park Jimin) is a Korea-based solution maker. He starts from what a client needs to achieve, then delivers the most fitting solution: video production, a website built with AI, an AI workflow or international Scouting collaboration. He founded BP Media."],
  [["pages","home","sections","snapshot","rows"],[{"label":"Content & media","value":"BP Media · Founder, 2026–"},{"label":"Asia-Pacific","value":"Communications & Partnerships · 2nd Vice Chair, 2025–2028"},{"label":"International fieldwork","value":"25th World Scout Jamboree · Korean Contingent Media, 2023"},{"label":"Based in","value":"Korea · Korean / English"}]],
  [["pages","home","sections","projects","title"],"Projects, writing and professional connections."],
  [["pages","home","sections","projects","items"],[{"tag":"Professional network","title":"Connect on LinkedIn","desc":"For professional introductions, shared interests and future collaboration.","href":"https://www.linkedin.com/in/jimmy1420","image":""},{"tag":"International collaboration","title":"Global & Scouting","desc":"My dated roles, international experience and Scouting media work.","href":"/scouting","image":""},{"tag":"Writing & ideas","title":"Insights","desc":"A home for notes on content, AI and working across cultures.","href":"/insights","image":""}]],
  [["pages","dev","sections","sites","sub"],"Built around each client’s need"],
  [["pages","home","sections","snapshot","rows"],[{"label":"Content & media","value":"BP Media · Founder, 2026–"},{"label":"Asia-Pacific","value":"Communications & Partnerships · 2nd Vice Chair, 2025–2028"},{"label":"International fieldwork","value":"25th World Scout Jamboree · Korean Contingent Media, 2023"},{"label":"Base","value":"Korea · Korean / English"}]],
  [["pages","work","meta","desc"],"Field documentation, purpose-based video, and small web prototypes — Jimmy Park combines photography, video, and digital tools depending on what the project needs."],
  [["pages","contact","meta","desc"],"Contact Jimmy Park for collaboration, event documentation, video production, Scouting projects, or small web prototypes. Email, phone, Korean / English."],
  [["pages","home","sections","projects","feature","desc"],"A Scouting-specialized media platform documenting stories, events, people, and international movement in Korean."],
  [["pages","scouting","sections","mediaprojects","feature","desc"],"A Scouting-specialized media platform documenting stories, events, people, and international movement in Korean."],
  [["pages","dev","sections","vibecoding","sub"],"Small systems that make ideas work · 아이디어를 작동하게"]
];
const V12_KDP_ROW = {"id":"korea-dream-path","title":"Korea Dream Path","format":"Education · Global learning platform","year":"2026","role":"Planning & development","summary":"A global learning platform connecting young people worldwide with Korean higher education.","need":"One place where young people around the world can discover programs and scholarships and apply online.","built":"Program and scholarship pages, an online application flow, member sign-up, news and stories, and an admin console for the team.","stack":"Cloudflare Workers · KV · D1 · R2","backend":"Edit every page of the site without code, with a live preview\nMove applicants through admission stages, with every change logged\nHandle company email, including attachments, inside the admin\nManage members, groups and role-based permissions, with two-factor sign-in for sensitive sections\nAnswer student inquiries and send notification campaigns\nFollow visitor journeys and catch errors on a monitoring dashboard","stats":"50 admin tabs · 95 API routes · Encrypted personal data · Automatic data-retention clean-up","href":"https://koreadreampath.com","linkLabel":"Visit koreadreampath.com","image":"/assets/img/dev/korea-dream-path.jpg","mobileImage":"/assets/img/dev/korea-dream-path-mobile.jpg","adminImage":"","adminCaption":""};
function migrateTo12(doc) {
  for (const [path, previous] of V12_SEEDS) {
    let target = doc;
    for (const key of path.slice(0, -1)) target = target && target[key];
    const key = path[path.length - 1];
    if (target && matchesLegacy(target[key], previous)) target[key] = JSON.parse(JSON.stringify(currentDefault(path)));
  }
  const pages = doc.pages || {};
  const lists = [
    [pages.dev && pages.dev.sections && pages.dev.sections.sites, 'items', DEFAULT.pages.dev.sections.sites.items],
    [pages.home && pages.home.sections && pages.home.sections.selected, 'sites', DEFAULT.pages.home.sections.selected.sites],
  ];
  for (const [owner, key, next] of lists) {
    if (!owner || !Array.isArray(owner[key])) continue;
    owner[key] = owner[key].map(row => matchesLegacy(row, V12_KDP_ROW) ? JSON.parse(JSON.stringify(next.find(item => item.id === V12_KDP_ROW.id))) : row);
  }
  doc.version = 12;
  return doc;
}

// v13: BP Media joins the website showcase (the owner's own Scouting media platform) and the
// cooperative's row tells how its product detail pages were made with AI.
const V13_SEEDS = [
  [["pages","home","sections","projects","feature","href"],"/scouting#mediaprojects"],
  [["pages","home","sections","snapshot","detail"],"His work includes technology films, educational web series and event media, as well as live websites for global education, a food cooperative, after-school program administration and a travel community. He works in Korean and English; project credits and dated Scouting roles are listed on this site."],
  [["pages","dev","meta","desc"],"Websites and web tools built around what clients actually need and delivered fast with AI, including Korea Dream Path, a fermented-foods cooperative, the nfee reporting service and the BANGINOJA travel community."]
];
const V13_HOME_SITES = [{"id":"korea-dream-path","title":"Korea Dream Path","format":"Own platform · Global education","year":"2026","role":"CEO · Planning & development","summary":"The global learning platform I lead as CEO, connecting young people worldwide with Korean higher education.","need":"One place where young people around the world can discover programs and scholarships and apply online.","built":"Program and scholarship pages, an online application flow, member sign-up, news and stories, and an admin console for the team.","stack":"Cloudflare Workers · KV · D1 · R2","backend":"Edit every page of the site without code, with a live preview\nMove applicants through admission stages, with every change logged\nHandle company email, including attachments, inside the admin\nManage members, groups and role-based permissions, with two-factor sign-in for sensitive sections\nAnswer student inquiries and send notification campaigns\nFollow visitor journeys and catch errors on a monitoring dashboard","stats":"50 admin tabs · 95 API routes · Encrypted personal data · Automatic data-retention clean-up","href":"https://koreadreampath.com","linkLabel":"Visit koreadreampath.com","image":"/assets/img/dev/korea-dream-path.jpg","mobileImage":"/assets/img/dev/korea-dream-path-mobile.jpg","adminImage":"","adminCaption":""},{"id":"charmjt","title":"Authentic Korean Traditional Fermented Foods Cooperative","format":"Food cooperative · Official website","year":"2026","role":"Planning & development","summary":"The official website of a traditional fermented-foods cooperative.","need":"One site where visitors can learn about fermentation education, apply for the instructor course and order the cooperative’s products.","built":"Education and course-application pages, a product shop with guest order lookup, member accounts, a news board and an admin console.","stack":"Cloudflare Pages Functions · D1 · R2","backend":"Manage products, stock and orders from payment to shipping with tracking numbers\nHandle cancellations, returns and exchanges, with sales reports and CSV export\nRun course intakes, applicants and inquiries from one dashboard\nEdit page text and photos in place, with PC and mobile previews\nGive staff accounts role-based permissions\nKeep automatic daily backups and ask a help chatbot that answers from the manual","stats":"Server-checked order totals · Guest order lookup · Locked-down admin sign-in · AI help chatbot","href":"https://charmjt.org","linkLabel":"Visit charmjt.org","image":"/assets/img/dev/charmjt.jpg","mobileImage":"/assets/img/dev/charmjt-mobile.jpg","adminImage":"/assets/img/dev/charmjt-admin.jpg","adminCaption":"Admin dashboard in local demo mode, with no customer data."},{"id":"banginoja","title":"BANGINOJA","format":"Travel community · Korean history & culture","year":"2026","role":"Planning & development","summary":"A travel community for exploring Korea’s history, culture and nature.","need":"A home for a travel community’s tours, lectures and history writing, where members can join in and talk.","built":"Tour and lecture pages, history columns, a members’ community board and an admin console.","stack":"React · Cloudflare Workers · D1 · R2","backend":"Publish history columns as drafts, scheduled or live posts\nRun lectures and tours with sign-ups, payment checks and reviews\nSell books with order, shipping and refund handling\nManage a guesthouse booking system: rooms, rates, availability and coupons\nModerate the community with a report queue and automatic member grades\nWatch analytics, audit and error logs, and manage search-engine settings","stats":"143 API handlers · About 40 database tables · 368 recorded releases","href":"https://bgnj.net","linkLabel":"Visit bgnj.net","image":"/assets/img/dev/banginoja.jpg","mobileImage":"/assets/img/dev/banginoja-mobile.jpg","adminImage":"","adminCaption":""}];
const V13_CHAM_ROW = {"id":"charmjt","title":"Authentic Korean Traditional Fermented Foods Cooperative","format":"Food cooperative · Official website","year":"2026","role":"Planning & development","summary":"The official website of a traditional fermented-foods cooperative.","need":"One site where visitors can learn about fermentation education, apply for the instructor course and order the cooperative’s products.","built":"Education and course-application pages, a product shop with guest order lookup, member accounts, a news board and an admin console.","stack":"Cloudflare Pages Functions · D1 · R2","backend":"Manage products, stock and orders from payment to shipping with tracking numbers\nHandle cancellations, returns and exchanges, with sales reports and CSV export\nRun course intakes, applicants and inquiries from one dashboard\nEdit page text and photos in place, with PC and mobile previews\nGive staff accounts role-based permissions\nKeep automatic daily backups and ask a help chatbot that answers from the manual","stats":"Server-checked order totals · Guest order lookup · Locked-down admin sign-in · AI help chatbot","href":"https://charmjt.org","linkLabel":"Visit charmjt.org","image":"/assets/img/dev/charmjt.jpg","mobileImage":"/assets/img/dev/charmjt-mobile.jpg","adminImage":"/assets/img/dev/charmjt-admin.jpg","adminCaption":"Admin dashboard in local demo mode, with no customer data."};
function migrateTo13(doc) {
  for (const [path, previous] of V13_SEEDS) {
    let target = doc;
    for (const key of path.slice(0, -1)) target = target && target[key];
    const key = path[path.length - 1];
    if (target && matchesLegacy(target[key], previous)) target[key] = JSON.parse(JSON.stringify(currentDefault(path)));
  }
  const pages = doc.pages || {};
  const clone = value => JSON.parse(JSON.stringify(value));
  // Home website cards: replace the untouched earlier trio (rows may already be newer defaults).
  const selected = pages.home && pages.home.sections && pages.home.sections.selected;
  const current = id => DEFAULT.pages.dev.sections.sites.items.find(item => item.id === id);
  if (selected && Array.isArray(selected.sites) && selected.sites.length === V13_HOME_SITES.length &&
      selected.sites.every((row, i) => row && row.id === V13_HOME_SITES[i].id && (matchesLegacy(row, V13_HOME_SITES[i]) || matchesLegacy(row, current(row.id)) || matchesLegacy(row, V13_CHAM_ROW)))) {
    selected.sites = clone(DEFAULT.pages.home.sections.selected.sites);
  }
  const nextCham = DEFAULT.pages.dev.sections.sites.items.find(item => item.id === V13_CHAM_ROW.id);
  const lists = [pages.dev && pages.dev.sections && pages.dev.sections.sites, pages.home && pages.home.sections && pages.home.sections.selected];
  lists.forEach((owner, i) => {
    const key = i === 0 ? 'items' : 'sites';
    if (owner && Array.isArray(owner[key])) owner[key] = owner[key].map(row => matchesLegacy(row, V13_CHAM_ROW) ? clone(nextCham) : row);
  });
  // Add the BP Media row once, right after Korea Dream Path, unless the owner already listed it.
  const sites = lists[0];
  if (sites && Array.isArray(sites.items)) {
    const bp = DEFAULT.pages.dev.sections.sites.items.find(item => item.id === 'bp-media');
    const listed = sites.items.some(row => row && (row.id === bp.id || /(^|\/\/)bpmedia\.net/.test(row.href || '')));
    if (!listed) {
      const kdp = sites.items.findIndex(row => row && row.id === 'korea-dream-path');
      sites.items.splice(kdp < 0 ? 0 : kdp + 1, 0, clone(bp));
    }
  }
  doc.version = 13;
  return doc;
}

// v14: the Samsung keynote card gets a still (owner-approved frames from the keynote videos).
// Only a card whose image is still empty receives it; an uploaded image stays.
function migrateTo14(doc) {
  const pages = doc.pages || {};
  const lists = [pages.work && pages.work.sections && pages.work.sections.video && pages.work.sections.video.cases,
    pages.home && pages.home.sections && pages.home.sections.selected && pages.home.sections.selected.cases];
  for (const rows of lists) {
    if (!Array.isArray(rows)) continue;
    for (const row of rows) if (row && row.id === 'samsung-keynote' && !String(row.image || '').trim()) row.image = "/assets/img/video/samsung-keynote.jpg";
  }
  doc.version = 14;
  return doc;
}

// v15: the remaining video cards without a still (KB Life interviews, Korea Jamboree opening)
// get owner-requested captures. Only cards whose image is still empty receive them.
const V15_STILLS = {"kb-life": "/assets/img/video/kb-life.jpg", "korean-jamboree-opening": "/assets/img/video/korean-jamboree-opening.jpg"};
function migrateTo15(doc) {
  const pages = doc.pages || {};
  const lists = [pages.work && pages.work.sections && pages.work.sections.video && pages.work.sections.video.cases,
    pages.home && pages.home.sections && pages.home.sections.selected && pages.home.sections.selected.cases];
  for (const rows of lists) {
    if (!Array.isArray(rows)) continue;
    for (const row of rows) if (row && V15_STILLS[row.id] && !String(row.image || '').trim()) row.image = V15_STILLS[row.id];
  }
  doc.version = 15;
  return doc;
}

// v16: both BP Media feature cards (Home "Stay connected", Scouting "Media projects") show an
// owner-requested capture of bpmedia.net. Only a card whose image is still empty receives it.
const V16_BP_MEDIA_IMAGE = "/assets/img/bp-media-card.jpg";
function migrateTo16(doc) {
  const pages = doc.pages || {};
  const features = [pages.home && pages.home.sections && pages.home.sections.projects && pages.home.sections.projects.feature,
    pages.scouting && pages.scouting.sections && pages.scouting.sections.mediaprojects && pages.scouting.sections.mediaprojects.feature];
  for (const feature of features) if (feature && typeof feature === 'object' && !String(feature.image || '').trim()) feature.image = V16_BP_MEDIA_IMAGE;
  doc.version = 16;
  return doc;
}


// v17: homepage Video + Education + AI positioning. Only unchanged v16 seed values move.
const V17_SEEDS = [
  [["global","brand","roleline"],"Solutions through content, web & AI · Global Scouting"],
  [["global","footer","tagline"],"SIMPLE. DIRECT. TRUSTED. · BUILT FOR CONNECTION."],
  [["global","seo","title"],"Jimmy Park (박지민) | Solutions Through Content, Web & AI"],
  [["global","seo","desc"],"Jimmy Park (박지민) is a Korea-based solution maker who helps clients reach their goals in the most fitting way: video production, websites built with AI, AI workflows and global Scouting collaboration."],
  [["pages","home","meta","title"],"Jimmy Park (박지민) | Solutions Through Content, Web & AI"],
  [["pages","home","meta","desc"],"Jimmy Park (박지민) is a Korea-based solution maker who helps clients reach their goals in the most fitting way: video production, websites built with AI, AI workflows and global Scouting collaboration."],
  [["pages","home","sections","hero","eyebrow"],"Solution maker · Video producer & web developer"],
  [["pages","home","sections","hero","title"],"Your goal.\nThe right way to reach it."],
  [["pages","home","sections","hero","title"],"I make video.\nBuild learning experiences.\nApply AI."],
  [["pages","home","sections","hero","lead"],"I’m Jimmy Park — a Korea-based video producer, education platform builder, and AI practitioner. From branded films and storytelling to learning platforms, workshops, and AI-assisted creation, I help teams turn ideas into work people can watch, use, and teach from."],

  [["pages","home","sections","hero","lead"],"I’m Jimmy Park, a Korea-based solution maker. I work out what you actually need, then deliver it in the form that fits best: a film, a website, an AI workflow or an international connection. AI helps me move from idea to result quickly."],
  [["pages","home","sections","hero","ctaPrimary"],{"label":"Tell me your goal","href":"/contact"}],
  [["pages","home","sections","hero","caption"],"The need first, then the right tool."],
  [["pages","home","sections","selected","title"],"Different goals. Different solutions."],
  [["pages","home","sections","activities","title"],"What do you need to achieve?"],
  [["pages","home","sections","activities","items"],[{"kicker":"01 / Be understood","title":"Content & Video Production","desc":"When people need to understand, remember or act on your message: concept, script, filming and editing, delivered as a film or series.","tags":["Promotional films","Keynotes","Interviews & series"],"href":"/work","accent":"burgundy"},{"kicker":"02 / Launch online","title":"Websites & Web Tools","desc":"When you need a website or tool people will actually use: public pages, forms, member accounts and admin consoles, built quickly with AI.","tags":["Websites","Admin tools","Built with AI"],"href":"/dev","accent":"burgundy"},{"kicker":"03 / Work smarter","title":"AI Workflows & Workshops","desc":"When your team wants AI in everyday work: review the workflow, pilot one use case and practice it hands-on together.","tags":["Workflow review","Pilot","Workshops"],"href":"/dev#lecture","accent":"burgundy"},{"kicker":"04 / Reach further","title":"Global Scouting & Collaboration","desc":"When your project crosses borders: international Scouting experience, Asia-Pacific communications and cross-cultural partnerships.","tags":["Asia-Pacific","Scouting","Partnerships"],"href":"/scouting#roles","accent":"green"}]],
  [["pages","home","sections","snapshot","body"],"Jimmy Park (박지민, Park Jimin) is a Korea-based solution maker. He starts from what a client needs to achieve, then delivers the most fitting solution: video production, a website built with AI, an AI workflow or international Scouting collaboration. He founded BP Media and leads Korea Dream Path as CEO."],
  [["pages","home","sections","snapshot","detail"],"His work includes technology films, educational web series and event media, as well as live websites for global education, Scouting media, a food cooperative, after-school program administration and a travel community. He works in Korean and English; project credits and dated Scouting roles are listed on this site."],
  [["pages","home","sections","approach","title"],"Understand the need. Choose the fitting way. Deliver it fast."],
  [["pages","home","sections","approach","steps"],[{"num":"01","title":"Listen","desc":"Clarify your goal, the people involved and what a good result looks like."},{"num":"02","title":"Choose","desc":"Pick the most fitting form, whether a film, a website, an AI workflow or a partnership."},{"num":"03","title":"Build with AI","desc":"Make it quickly with AI, then test it with the people who will use it."},{"num":"04","title":"Hand over","desc":"Deliver the result with the guidance your team needs to keep using it."}]],
  [["pages","home","sections","projects","title"],"Network, background and hiring."],
  [["pages","home","sections","cta","title"],"Have a goal in mind?"],
  [["pages","home","sections","cta","body"],"Tell me what you want to achieve, who it is for and when you need it. I’ll suggest the most fitting way to get there."],
  [["pages","home","sections","cta","button"],{"label":"Tell me your goal","href":"/contact"}],
  [["pages","contact","meta","title"],"Contact Jimmy Park | Tell Me Your Goal"],
  [["pages","contact","meta","desc"],"Contact Jimmy Park by email or phone (+82). Share your goal, audience, timing and budget, and get the most fitting approach: video, website, AI workflow or global collaboration."]
];
function migrateTo17(doc) {
  for (const [path, previous] of V17_SEEDS) {
    let target = doc;
    for (const key of path.slice(0, -1)) target = target && target[key];
    const key = path[path.length - 1];
    if (target && matchesLegacy(target[key], previous)) target[key] = JSON.parse(JSON.stringify(currentDefault(path)));
  }
  doc.version = 17;
  return doc;
}

// v18: tighten homepage hero lead only.
const V18_SEEDS = [
  [["pages","home","sections","hero","lead"],"I’m Jimmy Park — a Korea-based video producer, education platform builder, and AI practitioner. From branded films and storytelling to learning platforms, workshops, and AI-assisted creation, I help teams turn ideas into work people can watch, use, and teach from."],
];
function migrateTo18(doc) {
  for (const [path, previous] of V18_SEEDS) {
    let target = doc;
    for (const key of path.slice(0, -1)) target = target && target[key];
    const key = path[path.length - 1];
    if (target && matchesLegacy(target[key], previous)) target[key] = JSON.parse(JSON.stringify(currentDefault(path)));
  }
  doc.version = 18;
  return doc;
}

// v19: more magnetic homepage hero lead.
const V19_SEEDS = [
  [["pages","home","sections","hero","lead"],"I’m Jimmy Park — Korea-based video producer, education builder, and AI practitioner. I make films people remember, learning platforms people use, and AI workflows teams can actually run."],
];
function migrateTo19(doc) {
  for (const [path, previous] of V19_SEEDS) {
    let target = doc;
    for (const key of path.slice(0, -1)) target = target && target[key];
    const key = path[path.length - 1];
    if (target && matchesLegacy(target[key], previous)) target[key] = JSON.parse(JSON.stringify(currentDefault(path)));
  }
  doc.version = 19;
  return doc;
}

// v20: sharper professional homepage hero lead.
const V20_SEEDS = [
  [["pages","home","sections","hero","lead"],"I’m Jimmy Park. I craft video people remember, build learning that travels, and put AI to work in the day-to-day — so ideas become something you can watch, teach, and ship."],
];
function migrateTo20(doc) {
  for (const [path, previous] of V20_SEEDS) {
    let target = doc;
    for (const key of path.slice(0, -1)) target = target && target[key];
    const key = path[path.length - 1];
    if (target && matchesLegacy(target[key], previous)) target[key] = JSON.parse(JSON.stringify(currentDefault(path)));
  }
  doc.version = 20;
  return doc;
}

// v21: add Lecture page (empty talk history) and retarget homepage education card to /lecture.
function migrateTo21(doc) {
  const object = x => !!x && typeof x === 'object' && !Array.isArray(x);
  const pages = object(doc.pages) ? doc.pages : (doc.pages = {});
  if (!object(pages.lecture)) {
    pages.lecture = JSON.parse(JSON.stringify(DEFAULT.pages.lecture));
  }
  const acts = pages.home && pages.home.sections && pages.home.sections.activities && pages.home.sections.activities.items;
  if (Array.isArray(acts)) {
    for (const a of acts) {
      if (!a || typeof a !== 'object') continue;
      if (a.href === '/dev' && typeof a.kicker === 'string' && /education/i.test(a.kicker)) a.href = '/lecture';
    }
  }
  doc.version = 21;
  return doc;
}

// v22: seed lecture history from Jimmy's provided list when talks.items is empty.
const V22_LECTURE_TALKS = [{"year": "2026", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Municipal Youth Center", "role": "Instructor", "summary": "23 Sep 2026 · Hands-on media career session for upper-elementary students, focused on the role of a film director.", "href": ""}, {"year": "2025", "title": "Dream Collaboration — Video Production Project with Media Professionals", "org": "Mapo Municipal Youth Center", "role": "Instructor / Project lead", "summary": "27 Nov – 18 Dec 2025 · Multi-week video production project for middle and high school students.", "href": ""}, {"year": "2025", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Municipal Youth Center", "role": "Instructor", "summary": "4 Nov 2025 · One-day media career workshop for middle school students.", "href": ""}, {"year": "2025", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Municipal Youth Center", "role": "Instructor", "summary": "28 Oct 2025 · One-day media career workshop for middle school students.", "href": ""}, {"year": "2025", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Municipal Youth Center", "role": "Instructor", "summary": "2 Jul 2025 · One-day media career workshop for middle school students.", "href": ""}, {"year": "2022", "title": "Video Content Planning", "org": "15th Scout Journalism School", "role": "Instructor", "summary": "20 Aug 2022 · Lecture on planning video content for middle and high school Scout journalists.", "href": ""}, {"year": "2021", "title": "Virtual Company Co-Teaching (Hello Peace Lab)", "org": "Halla University — Dept. of Advertising & Visual Media (now Media Advertising Content)", "role": "Co-instructor", "summary": "Spring semester 2021 · University course for Halla University students, delivered with Hello Peace Lab.", "href": ""}, {"year": "2021", "title": "Influencer, Becoming the Trend of the Era (1): Lecture Edition", "org": "Publication", "role": "Author", "summary": "2021 · Authored the lecture edition of the book on influencers and contemporary media trends.", "href": ""}, {"year": "2020", "title": "Virtual Company Co-Teaching (Hello Peace Lab)", "org": "Halla University — Dept. of Advertising & Visual Media (now Media Advertising Content)", "role": "Co-instructor", "summary": "Fall semester 2020 · University course for Halla University students, delivered with Hello Peace Lab.", "href": ""}, {"year": "2020", "title": "Mobile Video Editing for Small Business Owners", "org": "Jungnang Dongbu Market, Seoul", "role": "Instructor", "summary": "3–12 Nov 2020 · Mobile video editing training for market merchants and small business owners.", "href": ""}, {"year": "2018", "title": "Photoshop for Educational Materials Development", "org": "Bucheon 2nd Children's Meal Support Center", "role": "Instructor", "summary": "20 Dec 2018 · Internal staff training on Photoshop for producing and developing educational materials (adult learners).", "href": ""}];
function migrateTo22(doc) {
  const talks = doc.pages && doc.pages.lecture && doc.pages.lecture.sections && doc.pages.lecture.sections.talks;
  if (talks && Array.isArray(talks.items) && talks.items.length === 0) {
    talks.items = JSON.parse(JSON.stringify(V22_LECTURE_TALKS));
  }
  doc.version = 22;
  return doc;
}

// v23: refresh lecture history orgs to official names + add KSA session.
const V23_LECTURE_TALKS = [{"year": "2026", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor", "summary": "23 Sep 2026 · Hands-on media career session for upper-elementary students, focused on the role of a film director.", "href": ""}, {"year": "2025", "title": "Dream Collaboration — Video Production Project with Media Professionals", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor / Project lead", "summary": "27 Nov – 18 Dec 2025 · Multi-week video production project for middle and high school students.", "href": ""}, {"year": "2025", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor", "summary": "4 Nov 2025 · One-day media career workshop for middle school students.", "href": ""}, {"year": "2025", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor", "summary": "28 Oct 2025 · One-day media career workshop for middle school students.", "href": ""}, {"year": "2025", "title": "From Analog to AI Native: The Scout Path Built Across Generations", "org": "Korea Scout Association (한국스카우트연맹) — National Training Leaders Conference", "role": "Session lead", "summary": "30 Aug 2025 · Session lead at the National Training Leaders Conference (전국훈육지도자대회).", "href": ""}, {"year": "2025", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor", "summary": "2 Jul 2025 · One-day media career workshop for middle school students.", "href": ""}, {"year": "2022", "title": "Video Content Planning", "org": "Korea Scout Association (한국스카우트연맹) — 15th Scout Journalism School", "role": "Instructor", "summary": "20 Aug 2022 · Lecture on planning video content for middle and high school Scout journalists.", "href": ""}, {"year": "2021", "title": "Virtual Company Co-Teaching (Hello Peace Lab)", "org": "Halla University (한라대학교) — Department of Media Advertising Content", "role": "Co-instructor", "summary": "Spring semester 2021 · University course for Halla University students (formerly Dept. of Advertising & Visual Media), delivered with Hello Peace Lab.", "href": ""}, {"year": "2021", "title": "Influencer, Becoming the Trend of the Era (1): Lecture Edition", "org": "Publication", "role": "Author", "summary": "2021 · Authored the lecture edition of the book on influencers and contemporary media trends.", "href": ""}, {"year": "2020", "title": "Virtual Company Co-Teaching (Hello Peace Lab)", "org": "Halla University (한라대학교) — Department of Media Advertising Content", "role": "Co-instructor", "summary": "Fall semester 2020 · University course for Halla University students (formerly Dept. of Advertising & Visual Media), delivered with Hello Peace Lab.", "href": ""}, {"year": "2020", "title": "Mobile Video Editing for Small Business Owners", "org": "Jungnang Dongbu Market (중랑동부시장), Seoul", "role": "Instructor", "summary": "3–12 Nov 2020 · Mobile video editing training for market merchants and small business owners.", "href": ""}, {"year": "2018", "title": "Photoshop for Educational Materials Development", "org": "Bucheon Children's & Social Welfare Foodservice Management Support Center (부천시어린이·사회복지급식관리지원센터)", "role": "Instructor", "summary": "20 Dec 2018 · Internal staff training on Photoshop for producing and developing educational materials (adult learners). Historical reference: Bucheon 2nd Children's Meal Support Center.", "href": ""}];
function migrateTo23(doc) {
  const talksSec = doc.pages && doc.pages.lecture && doc.pages.lecture.sections && doc.pages.lecture.sections.talks;
  if (talksSec) talksSec.items = JSON.parse(JSON.stringify(V23_LECTURE_TALKS));
  doc.version = 23;
  return doc;
}

// v24: Mapo Youth Center official English name.
const V24_LECTURE_TALKS = [{"year": "2026", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor", "summary": "23 Sep 2026 · Hands-on media career session for upper-elementary students, focused on the role of a film director.", "href": ""}, {"year": "2025", "title": "Dream Collaboration — Video Production Project with Media Professionals", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor / Project lead", "summary": "27 Nov – 18 Dec 2025 · Multi-week video production project for middle and high school students.", "href": ""}, {"year": "2025", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor", "summary": "4 Nov 2025 · One-day media career workshop for middle school students.", "href": ""}, {"year": "2025", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor", "summary": "28 Oct 2025 · One-day media career workshop for middle school students.", "href": ""}, {"year": "2025", "title": "From Analog to AI Native: The Scout Path Built Across Generations", "org": "Korea Scout Association (한국스카우트연맹) — National Training Leaders Conference", "role": "Session lead", "summary": "30 Aug 2025 · Session lead at the National Training Leaders Conference (전국훈육지도자대회).", "href": ""}, {"year": "2025", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor", "summary": "2 Jul 2025 · One-day media career workshop for middle school students.", "href": ""}, {"year": "2022", "title": "Video Content Planning", "org": "Korea Scout Association (한국스카우트연맹) — 15th Scout Journalism School", "role": "Instructor", "summary": "20 Aug 2022 · Lecture on planning video content for middle and high school Scout journalists.", "href": ""}, {"year": "2021", "title": "Virtual Company Co-Teaching (Hello Peace Lab)", "org": "Halla University (한라대학교) — Department of Media Advertising Content", "role": "Co-instructor", "summary": "Spring semester 2021 · University course for Halla University students (formerly Dept. of Advertising & Visual Media), delivered with Hello Peace Lab.", "href": ""}, {"year": "2021", "title": "Influencer, Becoming the Trend of the Era (1): Lecture Edition", "org": "Publication", "role": "Author", "summary": "2021 · Authored the lecture edition of the book on influencers and contemporary media trends.", "href": ""}, {"year": "2020", "title": "Virtual Company Co-Teaching (Hello Peace Lab)", "org": "Halla University (한라대학교) — Department of Media Advertising Content", "role": "Co-instructor", "summary": "Fall semester 2020 · University course for Halla University students (formerly Dept. of Advertising & Visual Media), delivered with Hello Peace Lab.", "href": ""}, {"year": "2020", "title": "Mobile Video Editing for Small Business Owners", "org": "Jungnang Dongbu Market (중랑동부시장), Seoul", "role": "Instructor", "summary": "3–12 Nov 2020 · Mobile video editing training for market merchants and small business owners.", "href": ""}, {"year": "2018", "title": "Photoshop for Educational Materials Development", "org": "Bucheon Children's & Social Welfare Foodservice Management Support Center (부천시어린이·사회복지급식관리지원센터)", "role": "Instructor", "summary": "20 Dec 2018 · Internal staff training on Photoshop for producing and developing educational materials (adult learners). Historical reference: Bucheon 2nd Children's Meal Support Center.", "href": ""}];
function migrateTo24(doc) {
  const talksSec = doc.pages && doc.pages.lecture && doc.pages.lecture.sections && doc.pages.lecture.sections.talks;
  if (talksSec) talksSec.items = JSON.parse(JSON.stringify(V24_LECTURE_TALKS));
  doc.version = 24;
  return doc;
}
// v25: lecture refresh — language note, topics, 1:1 note, year-month, categories, university clarity.
const V25_LECTURE_PAGE = {"meta": {"title": "Lectures & Workshops | Jimmy Park", "desc": "Korean-language lectures and workshops by Jimmy Park on branded film, youth media, applied AI and Scouting — plus 1:1 and small-group sessions. English available on request."}, "intro": {"eyebrow": "Lecture", "title": "Lectures and workshops\nthat travel.", "lead": "I teach branded film, youth media, applied AI and Scouting communication — in classrooms, centers and conferences, and also in 1:1 and small-group formats. Sessions are shaped for the people in the room.\n\nAll lectures to date have been delivered in Korean. Korean is the default; English-language sessions can be arranged when requested in advance."}, "talks": {"kicker": "01 / History", "title": "Lecture history", "sub": "Selected public and institutional engagements", "desc": "A selection of institutional lectures and workshops. Beyond these, I have also run many 1:1 tutorials and small-group sessions for individuals and teams.", "items": [{"year": "2026.09", "category": "Youth media", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor", "summary": "23 Sep 2026 · Hands-on media career session for upper-elementary students, focused on the role of a film director.", "href": ""}, {"year": "2025.11", "category": "Youth media", "title": "Dream Collaboration — Video Production Project with Media Professionals", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor / Project lead", "summary": "27 Nov – 18 Dec 2025 · Multi-week video production project for middle and high school students.", "href": ""}, {"year": "2025.11", "category": "Youth media", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor", "summary": "4 Nov 2025 · One-day media career workshop for middle school students.", "href": ""}, {"year": "2025.10", "category": "Youth media", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor", "summary": "28 Oct 2025 · One-day media career workshop for middle school students.", "href": ""}, {"year": "2025.08", "category": "Scouting × AI", "title": "From Analog to AI Native: The Scout Path Built Across Generations", "org": "Korea Scout Association (한국스카우트연맹) — National Training Leaders Conference", "role": "Session lead", "summary": "30 Aug 2025 · Session lead at the National Training Leaders Conference (전국훈육지도자대회).", "href": ""}, {"year": "2025.07", "category": "Youth media", "title": "Media Career One-Day: Film Director Experience", "org": "Mapo Youth Center (시립마포청소년센터)", "role": "Instructor", "summary": "2 Jul 2025 · One-day media career workshop for middle school students.", "href": ""}, {"year": "2022.08", "category": "Scout media", "title": "Video Content Planning", "org": "Korea Scout Association (한국스카우트연맹) — 15th Scout Journalism School", "role": "Instructor", "summary": "20 Aug 2022 · Lecture on planning video content for middle and high school Scout journalists.", "href": ""}, {"year": "2021.03", "category": "University", "title": "Virtual Company — University Course (Co-taught)", "org": "Halla University (한라대학교) — Department of Media Advertising Content", "role": "University co-instructor (Hello Peace Lab)", "summary": "Spring semester 2021 · Semester-long university course for Halla University students (course name: Virtual Company; formerly Dept. of Advertising & Visual Media).", "href": ""}, {"year": "2021", "category": "Publication", "title": "Influencer, Becoming the Trend of the Era (1): Lecture Edition", "org": "Publication", "role": "Author", "summary": "2021 · Authored the lecture edition of the book on influencers and contemporary media trends.", "href": ""}, {"year": "2020.09", "category": "University", "title": "Virtual Company — University Course (Co-taught)", "org": "Halla University (한라대학교) — Department of Media Advertising Content", "role": "University co-instructor (Hello Peace Lab)", "summary": "Fall semester 2020 · Semester-long university course for Halla University students (course name: Virtual Company; formerly Dept. of Advertising & Visual Media).", "href": ""}, {"year": "2020.11", "category": "Small business", "title": "Mobile Video Editing for Small Business Owners", "org": "Jungnang Dongbu Market (중랑동부시장), Seoul", "role": "Instructor", "summary": "3–12 Nov 2020 · Mobile video editing training for market merchants and small business owners.", "href": ""}, {"year": "2018.12", "category": "Staff training", "title": "Photoshop for Educational Materials Development", "org": "Bucheon Children's & Social Welfare Foodservice Management Support Center (부천시어린이·사회복지급식관리지원센터)", "role": "Instructor", "summary": "20 Dec 2018 · Internal staff training on Photoshop for producing and developing educational materials (adult learners). Historical reference: Bucheon 2nd Children's Meal Support Center.", "href": ""}]}, "topics": {"kicker": "02 / Topics", "title": "Topics I can cover", "sub": "Formats from keynotes to hands-on labs", "desc": "Pick a theme below — or tell me what your audience needs. Public talks, workshops, university courses, and private coaching are all possible.", "items": [{"name": "Branded film & directing", "desc": "Story, craft and production for films and director-led sessions."}, {"name": "Youth media careers", "desc": "One-day and project-based programs for students exploring film and media work."}, {"name": "Applied AI / AI Native", "desc": "Practical AI for teams and organizations — including Scouting leadership contexts."}, {"name": "Scout media & communication", "desc": "Journalism school sessions and content planning for Scout communicators."}, {"name": "University media courses", "desc": "Semester teaching in advertising, media and content programs."}, {"name": "1:1 & small-group coaching", "desc": "Private and small-group sessions tailored to a brief, skill gap or project."}, {"name": "Creative tools for work", "desc": "Photoshop, mobile editing and production tools for educators and small business."}]}, "cta": {"title": "Want to invite a lecture or workshop?", "body": "Feel free to reach out with a rough idea — audience, date, language and format. I'll suggest a clear session shape and we can refine it together. Korean is standard; English is available with advance notice.", "button": {"label": "Ask about a lecture", "href": "/contact"}}};
function migrateTo25(doc) {
  if (!doc.pages) doc.pages = {};
  if (!doc.pages.lecture) doc.pages.lecture = JSON.parse(JSON.stringify(DEFAULT.pages.lecture));
  const lec = doc.pages.lecture;
  lec.meta = JSON.parse(JSON.stringify(V25_LECTURE_PAGE.meta));
  if (!lec.sections) lec.sections = {};
  lec.sections.intro = JSON.parse(JSON.stringify(V25_LECTURE_PAGE.intro));
  lec.sections.talks = JSON.parse(JSON.stringify(V25_LECTURE_PAGE.talks));
  lec.sections.topics = JSON.parse(JSON.stringify(V25_LECTURE_PAGE.topics));
  lec.sections.cta = JSON.parse(JSON.stringify(V25_LECTURE_PAGE.cta));
  doc.version = 25;
  return doc;
}
// v26: expand Global & Scouting timeline/roles from Jimmy's detailed Scouting history.
const V26_SCOUTING = {"timeline": {"title": "A life in Scouting. A practice in communication.", "note": "From joining in 2003 through jamboree media, international contingents, and Asia-Pacific leadership. Expand a year to see the full list.", "items": [{"year": "2003", "title": "Joined Scouting as a Scout", "context": "I started Scouting as a Scout, experiencing people and activities first-hand in the field.", "track": "Scout", "accent": "neutral"}, {"year": "2012", "title": "Bear Scout advancement No. 1420", "context": "Authorized as Bear Scout (범스카우트) No. 1420 — Korea’s top Scout rank.", "track": "Scout", "accent": "neutral"}, {"year": "2012", "title": "13th Korea Jamboree — Scout journalist", "context": "Participated as a Scout journalist (대원기자) at the 13th Korea Jamboree.", "track": "Scout", "accent": "neutral"}, {"year": "2014", "title": "Became a Scout Leader", "context": "I became a Scout Leader, moving into a role that guides and supports youth activities — built on my years as a Scout.", "track": "Leader", "accent": "green"}, {"year": "2014", "title": "1st CJK-B — Korean Contingent journalist", "context": "Attended the 1st China–Japan–Korea Scouting Friendship (CJK-B) as a journalist with the Korean Contingent.", "track": "Leader", "accent": "neutral"}, {"year": "2014", "title": "4th International Patrol Jamboree — newspaper design lead", "context": "Planning & Coordination HQ Media Center: lead for newspaper design.", "track": "Leader", "accent": "green"}, {"year": "2015", "title": "25th Asia-Pacific Scout Conference — PRESS video lead", "context": "Joined the PRESS media team and led the video unit.", "track": "Leader", "accent": "green"}, {"year": "2016", "title": "6th WSPU youth exchange — photography", "context": "Photography for the youth exchange and the National Assembly invitation roundtable.", "track": "Leader", "accent": "neutral"}, {"year": "2016", "title": "3rd CJK-B — Head of Korean Contingent", "context": "Attended the 3rd China–Japan–Korea Scouting Friendship (CJK-B) as Head of the Korean Contingent.", "track": "Leader", "accent": "green"}, {"year": "2016", "title": "14th Korea Jamboree — video team leader", "context": "Planning & Coordination HQ Media Center: video team leader.", "track": "Leader", "accent": "green"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — working committee", "context": "Practical promotion committee member for the bid; youth lead covering the Arab region.", "track": "Leader", "accent": "neutral"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — supporters team leader", "context": "Team leader of the Jamboree bid supporters group.", "track": "Leader", "accent": "green"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — Brush Team deputy leader", "context": "Deputy team leader of the Brush Team during the bid campaign.", "track": "Leader", "accent": "neutral"}, {"year": "2017", "title": "Taiwan National Rover Scout Conference — observer", "context": "Joined the Korean observer delegation to the National Rover Scout Conference hosted by the Scout Association of Taiwan.", "track": "Leader", "accent": "neutral"}, {"year": "2017", "title": "Asia-Pacific Scout Foundation — Associate Member", "context": "Joined the Asia-Pacific Region Scout Support Foundation as an Associate Member.", "track": "Leader", "accent": "green"}, {"year": "2018", "title": "5th International Patrol Jamboree — design & archive lead", "context": "Planning & Coordination HQ Media Center: newspaper design and media archive lead.", "track": "Leader", "accent": "green"}, {"year": "2022–2024", "title": "National Commissioner, Korea Scout Association", "context": "Served as National Commissioner on PR II, working on domestic Scouting activity and communication.", "track": "Leader", "accent": "green"}, {"year": "2023", "title": "25th World Scout Jamboree — Korea Contingent media", "context": "Deputy Head of Media for the Korean Contingent at the 25th World Scout Jamboree.", "track": "Leader", "accent": "green"}, {"year": "2024", "title": "WE@FUTURE Jamboree — Head of Contingent", "context": "Head of Contingent at WE@FUTURE Jamboree, hosted by the Scout Association of Hong Kong.", "track": "Leader", "accent": "green"}, {"year": "2025", "title": "28th Asia-Pacific Scout Conference — voting delegate", "context": "Full (voting) delegate of the Korean Contingent to the 28th Asia-Pacific Scout Conference.", "track": "Leader", "accent": "green"}, {"year": "2025–2028", "title": "APR C&P Sub-Committee, 2nd Vice Chair", "context": "2nd Vice Chair of the Asia-Pacific Region Communications & Partnerships Sub-Committee.", "track": "Leader", "accent": "green"}, {"year": "2026", "title": "15th Korea Jamboree — Public Relations Director", "context": "Director of the Public Relations Department (홍보부 부장), Planning & Coordination HQ.", "track": "Leader", "accent": "green"}, {"year": "2026–", "title": "BP Media", "context": "I run BP Media, a Scouting-specialized media platform.", "track": "Leader", "accent": "green"}]}, "roles": {"title": "Roles behind the relationships", "items": [{"title": "APR Communication & Partnerships", "org": "2nd Vice Chair", "period": "2025–2028", "accent": "neutral"}, {"title": "National Commissioner on PR II", "org": "Korea Scout Association", "period": "2022–2024", "accent": "neutral"}, {"title": "Head of Contingent", "org": "WE@FUTURE Jamboree (Hong Kong)", "period": "2024", "accent": "neutral"}, {"title": "Deputy Head of Media · Korean Contingent", "org": "25th World Scout Jamboree", "period": "2023", "accent": "neutral"}, {"title": "Public Relations Director", "org": "15th Korea Jamboree · Planning & Coordination HQ", "period": "2026", "accent": "neutral"}, {"title": "BP Media", "org": "Founder", "period": "2026–", "accent": "green"}]}, "stats": {"items": [{"value": "20+ Years", "label": "Scouting experience"}, {"value": "Youth Movement", "label": "Growth & social impact"}, {"value": "International Exchange", "label": "Global network"}, {"value": "Media & Documentation", "label": "Records · communication"}]}};
function migrateTo26(doc) {
  if (!doc.pages) doc.pages = {};
  if (!doc.pages.scouting) doc.pages.scouting = JSON.parse(JSON.stringify(DEFAULT.pages.scouting));
  const sc = doc.pages.scouting;
  if (!sc.sections) sc.sections = {};
  sc.sections.timeline = JSON.parse(JSON.stringify(V26_SCOUTING.timeline));
  sc.sections.roles = JSON.parse(JSON.stringify(V26_SCOUTING.roles));
  sc.sections.stats = JSON.parse(JSON.stringify(V26_SCOUTING.stats));
  doc.version = 26;
  return doc;
}
// v27: Bear Scout date 2012-01-20; ATAS membership No. 3226 (2015).
const V27_SCOUTING_TIMELINE = {"title": "A life in Scouting. A practice in communication.", "note": "From joining in 2003 through jamboree media, international contingents, and Asia-Pacific leadership. Expand a year to see the full list.", "items": [{"year": "2003", "title": "Joined Scouting as a Scout", "context": "I started Scouting as a Scout, experiencing people and activities first-hand in the field.", "track": "Scout", "accent": "neutral"}, {"year": "2012.01", "title": "Bear Scout advancement No. 1420", "context": "Authorized as Bear Scout (범스카우트) No. 1420 on 20 January 2012 — Korea’s top Scout rank.", "track": "Scout", "accent": "neutral"}, {"year": "2012", "title": "13th Korea Jamboree — Scout journalist", "context": "Participated as a Scout journalist (대원기자) at the 13th Korea Jamboree.", "track": "Scout", "accent": "neutral"}, {"year": "2014", "title": "Became a Scout Leader", "context": "I became a Scout Leader, moving into a role that guides and supports youth activities — built on my years as a Scout.", "track": "Leader", "accent": "green"}, {"year": "2014", "title": "1st CJK-B — Korean Contingent journalist", "context": "Attended the 1st China–Japan–Korea Scouting Friendship (CJK-B) as a journalist with the Korean Contingent.", "track": "Leader", "accent": "neutral"}, {"year": "2014", "title": "4th International Patrol Jamboree — newspaper design lead", "context": "Planning & Coordination HQ Media Center: lead for newspaper design.", "track": "Leader", "accent": "green"}, {"year": "2015", "title": "25th Asia-Pacific Scout Conference — PRESS video lead", "context": "Joined the PRESS media team and led the video unit.", "track": "Leader", "accent": "green"}, {"year": "2015", "title": "ATAS membership No. 3226", "context": "Joined ATAS in 2015 (membership No. 3226).", "track": "Leader", "accent": "neutral"}, {"year": "2016", "title": "6th WSPU youth exchange — photography", "context": "Photography for the youth exchange and the National Assembly invitation roundtable.", "track": "Leader", "accent": "neutral"}, {"year": "2016", "title": "3rd CJK-B — Head of Korean Contingent", "context": "Attended the 3rd China–Japan–Korea Scouting Friendship (CJK-B) as Head of the Korean Contingent.", "track": "Leader", "accent": "green"}, {"year": "2016", "title": "14th Korea Jamboree — video team leader", "context": "Planning & Coordination HQ Media Center: video team leader.", "track": "Leader", "accent": "green"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — working committee", "context": "Practical promotion committee member for the bid; youth lead covering the Arab region.", "track": "Leader", "accent": "neutral"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — supporters team leader", "context": "Team leader of the Jamboree bid supporters group.", "track": "Leader", "accent": "green"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — Brush Team deputy leader", "context": "Deputy team leader of the Brush Team during the bid campaign.", "track": "Leader", "accent": "neutral"}, {"year": "2017", "title": "Taiwan National Rover Scout Conference — observer", "context": "Joined the Korean observer delegation to the National Rover Scout Conference hosted by the Scout Association of Taiwan.", "track": "Leader", "accent": "neutral"}, {"year": "2017", "title": "Asia-Pacific Scout Foundation — Associate Member", "context": "Joined the Asia-Pacific Region Scout Support Foundation as an Associate Member.", "track": "Leader", "accent": "green"}, {"year": "2018", "title": "5th International Patrol Jamboree — design & archive lead", "context": "Planning & Coordination HQ Media Center: newspaper design and media archive lead.", "track": "Leader", "accent": "green"}, {"year": "2022–2024", "title": "National Commissioner, Korea Scout Association", "context": "Served as National Commissioner on PR II, working on domestic Scouting activity and communication.", "track": "Leader", "accent": "green"}, {"year": "2023", "title": "25th World Scout Jamboree — Korea Contingent media", "context": "Deputy Head of Media for the Korean Contingent at the 25th World Scout Jamboree.", "track": "Leader", "accent": "green"}, {"year": "2024", "title": "WE@FUTURE Jamboree — Head of Contingent", "context": "Head of Contingent at WE@FUTURE Jamboree, hosted by the Scout Association of Hong Kong.", "track": "Leader", "accent": "green"}, {"year": "2025", "title": "28th Asia-Pacific Scout Conference — voting delegate", "context": "Full (voting) delegate of the Korean Contingent to the 28th Asia-Pacific Scout Conference.", "track": "Leader", "accent": "green"}, {"year": "2025–2028", "title": "APR C&P Sub-Committee, 2nd Vice Chair", "context": "2nd Vice Chair of the Asia-Pacific Region Communications & Partnerships Sub-Committee.", "track": "Leader", "accent": "green"}, {"year": "2026", "title": "15th Korea Jamboree — Public Relations Director", "context": "Director of the Public Relations Department (홍보부 부장), Planning & Coordination HQ.", "track": "Leader", "accent": "green"}, {"year": "2026–", "title": "BP Media", "context": "I run BP Media, a Scouting-specialized media platform.", "track": "Leader", "accent": "green"}, {"year": "2026–", "title": "Scouting web experiments", "context": "I experiment with web projects such as Scout Tour Assistant to make Scouting places and information easier to explore.", "track": "Leader", "accent": "green"}]};
function migrateTo27(doc) {
  const sc = doc.pages && doc.pages.scouting && doc.pages.scouting.sections;
  if (sc) sc.timeline = JSON.parse(JSON.stringify(V27_SCOUTING_TIMELINE));
  doc.version = 27;
  return doc;
}
// v28: ATAS full name; Future Value Committee / Vision 2032 (2024–2025).
const V28_SCOUTING = {"timeline": {"title": "A life in Scouting. A practice in communication.", "note": "From joining in 2003 through jamboree media, international contingents, and Asia-Pacific leadership. Expand a year to see the full list.", "items": [{"year": "2003", "title": "Joined Scouting as a Scout", "context": "I started Scouting as a Scout, experiencing people and activities first-hand in the field.", "track": "Scout", "accent": "neutral"}, {"year": "2012.01", "title": "Bear Scout advancement No. 1420", "context": "Authorized as Bear Scout (범스카우트) No. 1420 on 20 January 2012 — Korea’s top Scout rank.", "track": "Scout", "accent": "neutral"}, {"year": "2012", "title": "13th Korea Jamboree — Scout journalist", "context": "Participated as a Scout journalist (대원기자) at the 13th Korea Jamboree.", "track": "Scout", "accent": "neutral"}, {"year": "2014", "title": "Became a Scout Leader", "context": "I became a Scout Leader, moving into a role that guides and supports youth activities — built on my years as a Scout.", "track": "Leader", "accent": "green"}, {"year": "2014", "title": "1st CJK-B — Korean Contingent journalist", "context": "Attended the 1st China–Japan–Korea Scouting Friendship (CJK-B) as a journalist with the Korean Contingent.", "track": "Leader", "accent": "neutral"}, {"year": "2014", "title": "4th International Patrol Jamboree — newspaper design lead", "context": "Planning & Coordination HQ Media Center: lead for newspaper design.", "track": "Leader", "accent": "green"}, {"year": "2015", "title": "25th Asia-Pacific Scout Conference — PRESS video lead", "context": "Joined the PRESS media team and led the video unit.", "track": "Leader", "accent": "green"}, {"year": "2015", "title": "ATAS membership No. 3226", "context": "Joined the Association of Top Achiever Scouts (ATAS) in 2015 (membership No. 3226).", "track": "Leader", "accent": "neutral"}, {"year": "2016", "title": "6th WSPU youth exchange — photography", "context": "Photography for the youth exchange and the National Assembly invitation roundtable.", "track": "Leader", "accent": "neutral"}, {"year": "2016", "title": "3rd CJK-B — Head of Korean Contingent", "context": "Attended the 3rd China–Japan–Korea Scouting Friendship (CJK-B) as Head of the Korean Contingent.", "track": "Leader", "accent": "green"}, {"year": "2016", "title": "14th Korea Jamboree — video team leader", "context": "Planning & Coordination HQ Media Center: video team leader.", "track": "Leader", "accent": "green"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — working committee", "context": "Practical promotion committee member for the bid; youth lead covering the Arab region.", "track": "Leader", "accent": "neutral"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — supporters team leader", "context": "Team leader of the Jamboree bid supporters group.", "track": "Leader", "accent": "green"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — Brush Team deputy leader", "context": "Deputy team leader of the Brush Team during the bid campaign.", "track": "Leader", "accent": "neutral"}, {"year": "2017", "title": "Taiwan National Rover Scout Conference — observer", "context": "Joined the Korean observer delegation to the National Rover Scout Conference hosted by the Scout Association of Taiwan.", "track": "Leader", "accent": "neutral"}, {"year": "2017", "title": "Asia-Pacific Scout Foundation — Associate Member", "context": "Joined the Asia-Pacific Region Scout Support Foundation as an Associate Member.", "track": "Leader", "accent": "green"}, {"year": "2018", "title": "5th International Patrol Jamboree — design & archive lead", "context": "Planning & Coordination HQ Media Center: newspaper design and media archive lead.", "track": "Leader", "accent": "green"}, {"year": "2022–2024", "title": "National Commissioner, Korea Scout Association", "context": "Served as National Commissioner on PR II, working on domestic Scouting activity and communication.", "track": "Leader", "accent": "green"}, {"year": "2023", "title": "25th World Scout Jamboree — Korea Contingent media", "context": "Deputy Head of Media for the Korean Contingent at the 25th World Scout Jamboree.", "track": "Leader", "accent": "green"}, {"year": "2024", "title": "WE@FUTURE Jamboree — Head of Contingent", "context": "Head of Contingent at WE@FUTURE Jamboree, hosted by the Scout Association of Hong Kong.", "track": "Leader", "accent": "green"}, {"year": "2024–2025", "title": "Future Value Committee — subcommittee chair", "context": "Served as a subcommittee chair of the Korea Scout Association Future Value Committee (미래가치위원회) and helped shape Vision 2032.", "track": "Leader", "accent": "green"}, {"year": "2025", "title": "28th Asia-Pacific Scout Conference — voting delegate", "context": "Full (voting) delegate of the Korean Contingent to the 28th Asia-Pacific Scout Conference.", "track": "Leader", "accent": "green"}, {"year": "2025–2028", "title": "APR C&P Sub-Committee, 2nd Vice Chair", "context": "2nd Vice Chair of the Asia-Pacific Region Communications & Partnerships Sub-Committee.", "track": "Leader", "accent": "green"}, {"year": "2026", "title": "15th Korea Jamboree — Public Relations Director", "context": "Director of the Public Relations Department (홍보부 부장), Planning & Coordination HQ.", "track": "Leader", "accent": "green"}, {"year": "2026–", "title": "BP Media", "context": "I run BP Media, a Scouting-specialized media platform.", "track": "Leader", "accent": "green"}, {"year": "2026–", "title": "Scouting web experiments", "context": "I experiment with web projects such as Scout Tour Assistant to make Scouting places and information easier to explore.", "track": "Leader", "accent": "green"}]}, "roles": {"title": "Roles behind the relationships", "items": [{"title": "APR Communication & Partnerships", "org": "2nd Vice Chair", "period": "2025–2028", "accent": "neutral"}, {"title": "National Commissioner on PR II", "org": "Korea Scout Association", "period": "2022–2024", "accent": "neutral"}, {"title": "Future Value Committee — subcommittee chair", "org": "Korea Scout Association · Vision 2032", "period": "2024–2025", "accent": "neutral"}, {"title": "Head of Contingent", "org": "WE@FUTURE Jamboree (Hong Kong)", "period": "2024", "accent": "neutral"}, {"title": "Deputy Head of Media · Korean Contingent", "org": "25th World Scout Jamboree", "period": "2023", "accent": "neutral"}, {"title": "Public Relations Director", "org": "15th Korea Jamboree · Planning & Coordination HQ", "period": "2026", "accent": "neutral"}, {"title": "BP Media", "org": "Founder", "period": "2026–", "accent": "green"}]}};
function migrateTo28(doc) {
  const sc = doc.pages && doc.pages.scouting && doc.pages.scouting.sections;
  if (sc) {
    sc.timeline = JSON.parse(JSON.stringify(V28_SCOUTING.timeline));
    sc.roles = JSON.parse(JSON.stringify(V28_SCOUTING.roles));
  }
  doc.version = 28;
  return doc;
}
// v29: remove Scouting web experiments timeline entry.
const V29_SCOUTING_TIMELINE = {"title": "A life in Scouting. A practice in communication.", "note": "From joining in 2003 through jamboree media, international contingents, and Asia-Pacific leadership. Expand a year to see the full list.", "items": [{"year": "2003", "title": "Joined Scouting as a Scout", "context": "I started Scouting as a Scout, experiencing people and activities first-hand in the field.", "track": "Scout", "accent": "neutral"}, {"year": "2012.01", "title": "Bear Scout advancement No. 1420", "context": "Authorized as Bear Scout (범스카우트) No. 1420 on 20 January 2012 — Korea’s top Scout rank.", "track": "Scout", "accent": "neutral"}, {"year": "2012", "title": "13th Korea Jamboree — Scout journalist", "context": "Participated as a Scout journalist (대원기자) at the 13th Korea Jamboree.", "track": "Scout", "accent": "neutral"}, {"year": "2014", "title": "Became a Scout Leader", "context": "I became a Scout Leader, moving into a role that guides and supports youth activities — built on my years as a Scout.", "track": "Leader", "accent": "green"}, {"year": "2014", "title": "1st CJK-B — Korean Contingent journalist", "context": "Attended the 1st China–Japan–Korea Scouting Friendship (CJK-B) as a journalist with the Korean Contingent.", "track": "Leader", "accent": "neutral"}, {"year": "2014", "title": "4th International Patrol Jamboree — newspaper design lead", "context": "Planning & Coordination HQ Media Center: lead for newspaper design.", "track": "Leader", "accent": "green"}, {"year": "2015", "title": "25th Asia-Pacific Scout Conference — PRESS video lead", "context": "Joined the PRESS media team and led the video unit.", "track": "Leader", "accent": "green"}, {"year": "2015", "title": "ATAS membership No. 3226", "context": "Joined the Association of Top Achiever Scouts (ATAS) in 2015 (membership No. 3226).", "track": "Leader", "accent": "neutral"}, {"year": "2016", "title": "6th WSPU youth exchange — photography", "context": "Photography for the youth exchange and the National Assembly invitation roundtable.", "track": "Leader", "accent": "neutral"}, {"year": "2016", "title": "3rd CJK-B — Head of Korean Contingent", "context": "Attended the 3rd China–Japan–Korea Scouting Friendship (CJK-B) as Head of the Korean Contingent.", "track": "Leader", "accent": "green"}, {"year": "2016", "title": "14th Korea Jamboree — video team leader", "context": "Planning & Coordination HQ Media Center: video team leader.", "track": "Leader", "accent": "green"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — working committee", "context": "Practical promotion committee member for the bid; youth lead covering the Arab region.", "track": "Leader", "accent": "neutral"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — supporters team leader", "context": "Team leader of the Jamboree bid supporters group.", "track": "Leader", "accent": "green"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — Brush Team deputy leader", "context": "Deputy team leader of the Brush Team during the bid campaign.", "track": "Leader", "accent": "neutral"}, {"year": "2017", "title": "Taiwan National Rover Scout Conference — observer", "context": "Joined the Korean observer delegation to the National Rover Scout Conference hosted by the Scout Association of Taiwan.", "track": "Leader", "accent": "neutral"}, {"year": "2017", "title": "Asia-Pacific Scout Foundation — Associate Member", "context": "Joined the Asia-Pacific Region Scout Support Foundation as an Associate Member.", "track": "Leader", "accent": "green"}, {"year": "2018", "title": "5th International Patrol Jamboree — design & archive lead", "context": "Planning & Coordination HQ Media Center: newspaper design and media archive lead.", "track": "Leader", "accent": "green"}, {"year": "2022–2024", "title": "National Commissioner, Korea Scout Association", "context": "Served as National Commissioner on PR II, working on domestic Scouting activity and communication.", "track": "Leader", "accent": "green"}, {"year": "2023", "title": "25th World Scout Jamboree — Korea Contingent media", "context": "Deputy Head of Media for the Korean Contingent at the 25th World Scout Jamboree.", "track": "Leader", "accent": "green"}, {"year": "2024", "title": "WE@FUTURE Jamboree — Head of Contingent", "context": "Head of Contingent at WE@FUTURE Jamboree, hosted by the Scout Association of Hong Kong.", "track": "Leader", "accent": "green"}, {"year": "2024–2025", "title": "Future Value Committee — subcommittee chair", "context": "Served as a subcommittee chair of the Korea Scout Association Future Value Committee (미래가치위원회) and helped shape Vision 2032.", "track": "Leader", "accent": "green"}, {"year": "2025", "title": "28th Asia-Pacific Scout Conference — voting delegate", "context": "Full (voting) delegate of the Korean Contingent to the 28th Asia-Pacific Scout Conference.", "track": "Leader", "accent": "green"}, {"year": "2025–2028", "title": "APR C&P Sub-Committee, 2nd Vice Chair", "context": "2nd Vice Chair of the Asia-Pacific Region Communications & Partnerships Sub-Committee.", "track": "Leader", "accent": "green"}, {"year": "2026", "title": "15th Korea Jamboree — Public Relations Director", "context": "Director of the Public Relations Department (홍보부 부장), Planning & Coordination HQ.", "track": "Leader", "accent": "green"}, {"year": "2026–", "title": "BP Media", "context": "I run BP Media, a Scouting-specialized media platform.", "track": "Leader", "accent": "green"}]};
function migrateTo29(doc) {
  const sc = doc.pages && doc.pages.scouting && doc.pages.scouting.sections;
  if (sc) sc.timeline = JSON.parse(JSON.stringify(V29_SCOUTING_TIMELINE));
  doc.version = 29;
  return doc;
}
// v30: awards, training, unit leader, journalism school, digital camporee.
const V30_SCOUTING = {"timeline": {"title": "A life in Scouting. A practice in communication.", "note": "From joining in 2003 through jamboree media, international contingents, and Asia-Pacific leadership. Expand a year to see the full list.", "items": [{"year": "2003", "title": "Joined Scouting as a Scout", "context": "I started Scouting as a Scout, experiencing people and activities first-hand in the field.", "track": "Scout", "accent": "neutral"}, {"year": "2012", "title": "13th Korea Jamboree — Scout journalist", "context": "Participated as a Scout journalist (대원기자) at the 13th Korea Jamboree.", "track": "Scout", "accent": "neutral"}, {"year": "2012.01", "title": "Bear Scout advancement No. 1420", "context": "Authorized as Bear Scout (범스카우트) No. 1420 on 20 January 2012 — Korea’s top Scout rank.", "track": "Scout", "accent": "neutral"}, {"year": "2014", "title": "1st CJK-B — Korean Contingent journalist", "context": "Attended the 1st China–Japan–Korea Scouting Friendship (CJK-B) as a journalist with the Korean Contingent.", "track": "Leader", "accent": "neutral"}, {"year": "2014", "title": "4th International Patrol Jamboree — newspaper design lead", "context": "Planning & Coordination HQ Media Center: lead for newspaper design.", "track": "Leader", "accent": "green"}, {"year": "2014", "title": "6th Scout Journalism School — instructor", "context": "Instructor for the “I Am Also a Journalist” (나도저널리스트) program at the 6th Scout Journalism School.", "track": "Leader", "accent": "green"}, {"year": "2014", "title": "Became a Scout Leader", "context": "I became a Scout Leader, moving into a role that guides and supports youth activities — built on my years as a Scout.", "track": "Leader", "accent": "green"}, {"year": "2014", "title": "Intermediate Scout training completed", "context": "Completed Korea Scout Association intermediate training (중급훈련).", "track": "Leader", "accent": "neutral"}, {"year": "2015", "title": "25th Asia-Pacific Scout Conference — PRESS video lead", "context": "Joined the PRESS media team and led the video unit.", "track": "Leader", "accent": "green"}, {"year": "2015", "title": "ATAS membership No. 3226", "context": "Joined the Association of Top Achiever Scouts (ATAS) in 2015 (membership No. 3226).", "track": "Leader", "accent": "neutral"}, {"year": "2015", "title": "Advanced Scout course completed", "context": "Completed Korea Scout Association advanced course (상급과정).", "track": "Leader", "accent": "neutral"}, {"year": "2016", "title": "14th Korea Jamboree — video team leader", "context": "Planning & Coordination HQ Media Center: video team leader.", "track": "Leader", "accent": "green"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — Brush Team deputy leader", "context": "Deputy team leader of the Brush Team during the bid campaign.", "track": "Leader", "accent": "neutral"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — supporters team leader", "context": "Team leader of the Jamboree bid supporters group.", "track": "Leader", "accent": "green"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — working committee", "context": "Practical promotion committee member for the bid; youth lead covering the Arab region.", "track": "Leader", "accent": "neutral"}, {"year": "2016", "title": "3rd CJK-B — Head of Korean Contingent", "context": "Attended the 3rd China–Japan–Korea Scouting Friendship (CJK-B) as Head of the Korean Contingent.", "track": "Leader", "accent": "green"}, {"year": "2016", "title": "6th WSPU youth exchange — photography", "context": "Photography for the youth exchange and the National Assembly invitation roundtable.", "track": "Leader", "accent": "neutral"}, {"year": "2016.08", "title": "Scout Journalism School — instructor", "context": "Instructor at the Scout Journalism School (August 2016).", "track": "Leader", "accent": "green"}, {"year": "2017", "title": "Asia-Pacific Scout Foundation — Associate Member", "context": "Joined the Asia-Pacific Region Scout Support Foundation as an Associate Member.", "track": "Leader", "accent": "green"}, {"year": "2017", "title": "International Service Award", "context": "Received the Korea Scout Association International Service Award.", "track": "Leader", "accent": "green"}, {"year": "2017", "title": "Korea Scout Association Citation Badge", "context": "Received the Korea Scout Association commendation badge (표창 기장).", "track": "Leader", "accent": "neutral"}, {"year": "2017", "title": "Taiwan National Rover Scout Conference — observer", "context": "Joined the Korean observer delegation to the National Rover Scout Conference hosted by the Scout Association of Taiwan.", "track": "Leader", "accent": "neutral"}, {"year": "2017.03", "title": "1st Scout Youth Mock National Assembly — mentor", "context": "Mentored at the 1st Scout Youth Mock National Assembly (스카우트 청소년모의국회).", "track": "Leader", "accent": "neutral"}, {"year": "2017.08–2019.01", "title": "Uniform & Equipment Committee member", "context": "Member of the Korea Scout Association Uniform and Equipment Committee (제복장구위원회).", "track": "Leader", "accent": "neutral"}, {"year": "2018", "title": "5th International Patrol Jamboree — design & archive lead", "context": "Planning & Coordination HQ Media Center: newspaper design and media archive lead.", "track": "Leader", "accent": "green"}, {"year": "2018", "title": "President’s Citation, Korea Scout Association", "context": "Received the Korea Scout Association President’s Citation (총재 표창).", "track": "Leader", "accent": "green"}, {"year": "2018.03", "title": "2nd Scout Youth Mock National Assembly — mentor", "context": "Mentored at the 2nd Scout Youth Mock National Assembly.", "track": "Leader", "accent": "neutral"}, {"year": "2019.08", "title": "12th Scout Journalism School — photography instructor", "context": "Photography practical instructor at the 12th Scout Journalism School.", "track": "Leader", "accent": "green"}, {"year": "2020", "title": "Mugunghwa Bronze Medal", "context": "Awarded the Korea Scout Association Mugunghwa Bronze Medal (무궁화 동장).", "track": "Leader", "accent": "green"}, {"year": "2022", "title": "2nd World Digital Camporee — Marketing Director", "context": "Served as Marketing Headquarters Director for the 2nd World Digital Camporee (세계디지털야영대회).", "track": "Leader", "accent": "green"}, {"year": "2022", "title": "Commissioner Course completed", "context": "Completed the Korea Scout Association Commissioner Course (커미셔너과정).", "track": "Leader", "accent": "neutral"}, {"year": "2022–2024", "title": "National Commissioner, Korea Scout Association", "context": "Served as National Commissioner on PR II, working on domestic Scouting activity and communication.", "track": "Leader", "accent": "green"}, {"year": "2022", "title": "Wood Badge completed", "context": "Completed Wood Badge qualification.", "track": "Leader", "accent": "green"}, {"year": "2023", "title": "25th World Scout Jamboree — Korea Contingent media", "context": "Deputy Head of Media for the Korean Contingent at the 25th World Scout Jamboree.", "track": "Leader", "accent": "green"}, {"year": "2024–2025", "title": "Future Value Committee — subcommittee chair", "context": "Served as a subcommittee chair of the Korea Scout Association Future Value Committee (미래가치위원회) and helped shape Vision 2032.", "track": "Leader", "accent": "green"}, {"year": "2024", "title": "WE@FUTURE Jamboree — Head of Contingent", "context": "Head of Contingent at WE@FUTURE Jamboree, hosted by the Scout Association of Hong Kong.", "track": "Leader", "accent": "green"}, {"year": "2024.01–", "title": "Unit Leader, Baengnyong Dongwoo Unit", "context": "Unit Leader (단대장) of Baengnyong Dongwoo Unit, Gyeonggi Southern Federation, Korea Scout Association — ongoing since January 2024.", "track": "Leader", "accent": "green"}, {"year": "2025", "title": "28th Asia-Pacific Scout Conference — voting delegate", "context": "Full (voting) delegate of the Korean Contingent to the 28th Asia-Pacific Scout Conference.", "track": "Leader", "accent": "green"}, {"year": "2025–2028", "title": "APR C&P Sub-Committee, 2nd Vice Chair", "context": "2nd Vice Chair of the Asia-Pacific Region Communications & Partnerships Sub-Committee.", "track": "Leader", "accent": "green"}, {"year": "2025", "title": "Mugunghwa Silver Medal", "context": "Awarded the Korea Scout Association Mugunghwa Silver Medal (무궁화 은장).", "track": "Leader", "accent": "green"}, {"year": "2026", "title": "15th Korea Jamboree — Public Relations Director", "context": "Director of the Public Relations Department (홍보부 부장), Planning & Coordination HQ.", "track": "Leader", "accent": "green"}, {"year": "2026–", "title": "BP Media", "context": "I run BP Media, a Scouting-specialized media platform.", "track": "Leader", "accent": "green"}]}, "roles": {"title": "Roles behind the relationships", "items": [{"title": "Unit Leader · Baengnyong Dongwoo Unit", "org": "Gyeonggi Southern Federation, KSA", "period": "2024.01–", "accent": "green"}, {"title": "APR Communication & Partnerships", "org": "2nd Vice Chair", "period": "2025–2028", "accent": "neutral"}, {"title": "National Commissioner on PR II", "org": "Korea Scout Association", "period": "2022–2024", "accent": "neutral"}, {"title": "Future Value Committee — subcommittee chair", "org": "Korea Scout Association · Vision 2032", "period": "2024–2025", "accent": "neutral"}, {"title": "Head of Contingent", "org": "WE@FUTURE Jamboree (Hong Kong)", "period": "2024", "accent": "neutral"}, {"title": "Deputy Head of Media · Korean Contingent", "org": "25th World Scout Jamboree", "period": "2023", "accent": "neutral"}, {"title": "Public Relations Director", "org": "15th Korea Jamboree · Planning & Coordination HQ", "period": "2026", "accent": "neutral"}, {"title": "BP Media", "org": "Founder", "period": "2026–", "accent": "green"}, {"title": "Mugunghwa Silver Medal", "org": "Korea Scout Association", "period": "2025", "accent": "neutral"}]}};
function migrateTo30(doc) {
  const sc = doc.pages && doc.pages.scouting && doc.pages.scouting.sections;
  if (sc) {
    sc.timeline = JSON.parse(JSON.stringify(V30_SCOUTING.timeline));
    sc.roles = JSON.parse(JSON.stringify(V30_SCOUTING.roles));
  }
  doc.version = 30;
  return doc;
}
// v31: year-accordion UI support; 2016 journalism school = 8th.
const V31_SCOUTING_TIMELINE = {"title": "A life in Scouting. A practice in communication.", "note": "From joining in 2003 through jamboree media, international contingents, and Asia-Pacific leadership. Expand a year to see the full list.", "items": [{"year": "2003", "title": "Joined Scouting as a Scout", "context": "I started Scouting as a Scout, experiencing people and activities first-hand in the field.", "track": "Scout", "accent": "neutral"}, {"year": "2012", "title": "13th Korea Jamboree — Scout journalist", "context": "Participated as a Scout journalist (대원기자) at the 13th Korea Jamboree.", "track": "Scout", "accent": "neutral"}, {"year": "2012.01", "title": "Bear Scout advancement No. 1420", "context": "Authorized as Bear Scout (범스카우트) No. 1420 on 20 January 2012 — Korea’s top Scout rank.", "track": "Scout", "accent": "neutral"}, {"year": "2014", "title": "1st CJK-B — Korean Contingent journalist", "context": "Attended the 1st China–Japan–Korea Scouting Friendship (CJK-B) as a journalist with the Korean Contingent.", "track": "Leader", "accent": "neutral"}, {"year": "2014", "title": "4th International Patrol Jamboree — newspaper design lead", "context": "Planning & Coordination HQ Media Center: lead for newspaper design.", "track": "Leader", "accent": "green"}, {"year": "2014", "title": "6th Scout Journalism School — instructor", "context": "Instructor for the “I Am Also a Journalist” (나도저널리스트) program at the 6th Scout Journalism School.", "track": "Leader", "accent": "green"}, {"year": "2014", "title": "Became a Scout Leader", "context": "I became a Scout Leader, moving into a role that guides and supports youth activities — built on my years as a Scout.", "track": "Leader", "accent": "green"}, {"year": "2014", "title": "Intermediate Scout training completed", "context": "Completed Korea Scout Association intermediate training (중급훈련).", "track": "Leader", "accent": "neutral"}, {"year": "2015", "title": "25th Asia-Pacific Scout Conference — PRESS video lead", "context": "Joined the PRESS media team and led the video unit.", "track": "Leader", "accent": "green"}, {"year": "2015", "title": "ATAS membership No. 3226", "context": "Joined the Association of Top Achiever Scouts (ATAS) in 2015 (membership No. 3226).", "track": "Leader", "accent": "neutral"}, {"year": "2015", "title": "Advanced Scout course completed", "context": "Completed Korea Scout Association advanced course (상급과정).", "track": "Leader", "accent": "neutral"}, {"year": "2016", "title": "14th Korea Jamboree — video team leader", "context": "Planning & Coordination HQ Media Center: video team leader.", "track": "Leader", "accent": "green"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — Brush Team deputy leader", "context": "Deputy team leader of the Brush Team during the bid campaign.", "track": "Leader", "accent": "neutral"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — supporters team leader", "context": "Team leader of the Jamboree bid supporters group.", "track": "Leader", "accent": "green"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — working committee", "context": "Practical promotion committee member for the bid; youth lead covering the Arab region.", "track": "Leader", "accent": "neutral"}, {"year": "2016", "title": "3rd CJK-B — Head of Korean Contingent", "context": "Attended the 3rd China–Japan–Korea Scouting Friendship (CJK-B) as Head of the Korean Contingent.", "track": "Leader", "accent": "green"}, {"year": "2016", "title": "6th WSPU youth exchange — photography", "context": "Photography for the youth exchange and the National Assembly invitation roundtable.", "track": "Leader", "accent": "neutral"}, {"year": "2016.08", "title": "8th Scout Journalism School — instructor", "context": "Instructor at the 8th Scout Journalism School (August 2016).", "track": "Leader", "accent": "green"}, {"year": "2017", "title": "Asia-Pacific Scout Foundation — Associate Member", "context": "Joined the Asia-Pacific Region Scout Support Foundation as an Associate Member.", "track": "Leader", "accent": "green"}, {"year": "2017", "title": "International Service Award", "context": "Received the Korea Scout Association International Service Award.", "track": "Leader", "accent": "green"}, {"year": "2017", "title": "Korea Scout Association Citation Badge", "context": "Received the Korea Scout Association commendation badge (표창 기장).", "track": "Leader", "accent": "neutral"}, {"year": "2017", "title": "Taiwan National Rover Scout Conference — observer", "context": "Joined the Korean observer delegation to the National Rover Scout Conference hosted by the Scout Association of Taiwan.", "track": "Leader", "accent": "neutral"}, {"year": "2017.03", "title": "1st Scout Youth Mock National Assembly — mentor", "context": "Mentored at the 1st Scout Youth Mock National Assembly (스카우트 청소년모의국회).", "track": "Leader", "accent": "neutral"}, {"year": "2017.08–2019.01", "title": "Uniform & Equipment Committee member", "context": "Member of the Korea Scout Association Uniform and Equipment Committee (제복장구위원회).", "track": "Leader", "accent": "neutral"}, {"year": "2018", "title": "5th International Patrol Jamboree — design & archive lead", "context": "Planning & Coordination HQ Media Center: newspaper design and media archive lead.", "track": "Leader", "accent": "green"}, {"year": "2018", "title": "President’s Citation, Korea Scout Association", "context": "Received the Korea Scout Association President’s Citation (총재 표창).", "track": "Leader", "accent": "green"}, {"year": "2018.03", "title": "2nd Scout Youth Mock National Assembly — mentor", "context": "Mentored at the 2nd Scout Youth Mock National Assembly.", "track": "Leader", "accent": "neutral"}, {"year": "2019.08", "title": "12th Scout Journalism School — photography instructor", "context": "Photography practical instructor at the 12th Scout Journalism School.", "track": "Leader", "accent": "green"}, {"year": "2020", "title": "Mugunghwa Bronze Medal", "context": "Awarded the Korea Scout Association Mugunghwa Bronze Medal (무궁화 동장).", "track": "Leader", "accent": "green"}, {"year": "2022", "title": "2nd World Digital Camporee — Marketing Director", "context": "Served as Marketing Headquarters Director for the 2nd World Digital Camporee (세계디지털야영대회).", "track": "Leader", "accent": "green"}, {"year": "2022", "title": "Commissioner Course completed", "context": "Completed the Korea Scout Association Commissioner Course (커미셔너과정).", "track": "Leader", "accent": "neutral"}, {"year": "2022–2024", "title": "National Commissioner, Korea Scout Association", "context": "Served as National Commissioner on PR II, working on domestic Scouting activity and communication.", "track": "Leader", "accent": "green"}, {"year": "2022", "title": "Wood Badge completed", "context": "Completed Wood Badge qualification.", "track": "Leader", "accent": "green"}, {"year": "2023", "title": "25th World Scout Jamboree — Korea Contingent media", "context": "Deputy Head of Media for the Korean Contingent at the 25th World Scout Jamboree.", "track": "Leader", "accent": "green"}, {"year": "2024–2025", "title": "Future Value Committee — subcommittee chair", "context": "Served as a subcommittee chair of the Korea Scout Association Future Value Committee (미래가치위원회) and helped shape Vision 2032.", "track": "Leader", "accent": "green"}, {"year": "2024", "title": "WE@FUTURE Jamboree — Head of Contingent", "context": "Head of Contingent at WE@FUTURE Jamboree, hosted by the Scout Association of Hong Kong.", "track": "Leader", "accent": "green"}, {"year": "2024.01–", "title": "Unit Leader, Baengnyong Dongwoo Unit", "context": "Unit Leader (단대장) of Baengnyong Dongwoo Unit, Gyeonggi Southern Federation, Korea Scout Association — ongoing since January 2024.", "track": "Leader", "accent": "green"}, {"year": "2025", "title": "28th Asia-Pacific Scout Conference — voting delegate", "context": "Full (voting) delegate of the Korean Contingent to the 28th Asia-Pacific Scout Conference.", "track": "Leader", "accent": "green"}, {"year": "2025–2028", "title": "APR C&P Sub-Committee, 2nd Vice Chair", "context": "2nd Vice Chair of the Asia-Pacific Region Communications & Partnerships Sub-Committee.", "track": "Leader", "accent": "green"}, {"year": "2025", "title": "Mugunghwa Silver Medal", "context": "Awarded the Korea Scout Association Mugunghwa Silver Medal (무궁화 은장).", "track": "Leader", "accent": "green"}, {"year": "2026", "title": "15th Korea Jamboree — Public Relations Director", "context": "Director of the Public Relations Department (홍보부 부장), Planning & Coordination HQ.", "track": "Leader", "accent": "green"}, {"year": "2026–", "title": "BP Media", "context": "I run BP Media, a Scouting-specialized media platform.", "track": "Leader", "accent": "green"}]};
function migrateTo31(doc) {
  const sc = doc.pages && doc.pages.scouting && doc.pages.scouting.sections;
  if (sc) sc.timeline = JSON.parse(JSON.stringify(V31_SCOUTING_TIMELINE));
  doc.version = 31;
  return doc;
}
// v32: Taiwan Rover host; 2016 Arab observers + national photography.
const V32_SCOUTING_TIMELINE = {"title": "A life in Scouting. A practice in communication.", "note": "From joining in 2003 through jamboree media, international contingents, and Asia-Pacific leadership. Expand a year to see the full list.", "items": [{"year": "2003", "title": "Joined Scouting as a Scout", "context": "I started Scouting as a Scout, experiencing people and activities first-hand in the field.", "track": "Scout", "accent": "neutral", "href": ""}, {"year": "2012", "title": "13th Korea Jamboree — Scout journalist", "context": "Participated as a Scout journalist (대원기자) at the 13th Korea Jamboree.", "track": "Scout", "accent": "neutral", "href": ""}, {"year": "2012.01", "title": "Bear Scout advancement No. 1420", "context": "Authorized as Bear Scout (범스카우트) No. 1420 on 20 January 2012 — Korea’s top Scout rank.", "track": "Scout", "accent": "neutral", "href": ""}, {"year": "2014", "title": "1st CJK-B — Korean Contingent journalist", "context": "Attended the 1st China–Japan–Korea Scouting Friendship (CJK-B) as a journalist with the Korean Contingent.", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2014", "title": "4th International Patrol Jamboree — newspaper design lead", "context": "Planning & Coordination HQ Media Center: lead for newspaper design.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2014", "title": "6th Scout Journalism School — instructor", "context": "Instructor for the “I Am Also a Journalist” (나도저널리스트) program at the 6th Scout Journalism School.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2014", "title": "Became a Scout Leader", "context": "I became a Scout Leader, moving into a role that guides and supports youth activities — built on my years as a Scout.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2014", "title": "Intermediate Scout training completed", "context": "Completed Korea Scout Association intermediate training (중급훈련).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2015", "title": "25th Asia-Pacific Scout Conference — PRESS video lead", "context": "Joined the PRESS media team and led the video unit.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2015", "title": "ATAS membership No. 3226", "context": "Joined the Association of Top Achiever Scouts (ATAS) in 2015 (membership No. 3226).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2015", "title": "Advanced Scout course completed", "context": "Completed Korea Scout Association advanced course (상급과정).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016", "title": "14th Korea Jamboree — video team leader", "context": "Planning & Coordination HQ Media Center: video team leader.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2016", "title": "20th National Orienteering Competition — photography lead", "context": "Lead photographer for the 20th National Orienteering Competition (전국오리엔티어링대회).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — Brush Team deputy leader", "context": "Deputy team leader of the Brush Team during the bid campaign.", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — supporters team leader", "context": "Team leader of the Jamboree bid supporters group.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — working committee", "context": "Practical promotion committee member for the bid; youth lead covering the Arab region.", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016", "title": "3rd Arab Scout Youth Forum & 28th Arab Regional Conference — observer", "context": "Joined the Korean observer delegation to the 3rd Arab Scout Youth Forum and the 28th Arab Scout Regional Conference to promote Korea’s bid for the World Scout Jamboree.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2016", "title": "3rd CJK-B — Head of Korean Contingent", "context": "Attended the 3rd China–Japan–Korea Scouting Friendship (CJK-B) as Head of the Korean Contingent.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2016", "title": "6th WSPU youth exchange — photography", "context": "Photography for the youth exchange and the National Assembly invitation roundtable.", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016", "title": "Daejeon Federation Cub Scout joint investiture — photography lead", "context": "Lead photographer for the Korea Scout Association Daejeon Federation Cub Scout joint investiture ceremony (컵스카우트 연합선서식).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016", "title": "Jeonnam Federation 25th Bear Scout advancement camp — photography lead", "context": "Lead photographer for the 25th Bear Scout (범스카우트) advancement camp of the Jeonnam Federation.", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016", "title": "National-level event photography for Korea Scout Association", "context": "Regularly covered photography for various national-level Korea Scout Association events beyond the named assignments listed here.", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016.08", "title": "8th Scout Journalism School — instructor", "context": "Instructor at the 8th Scout Journalism School (August 2016).", "track": "Leader", "accent": "green", "href": ""}, {"year": "2017", "title": "Asia-Pacific Scout Foundation — Associate Member", "context": "Joined the Asia-Pacific Region Scout Support Foundation as an Associate Member.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2017", "title": "International Service Award", "context": "Received the Korea Scout Association International Service Award.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2017", "title": "Korea Scout Association Citation Badge", "context": "Received the Korea Scout Association commendation badge (표창 기장).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2017", "title": "National Rover Scout Conference — Korean observer", "context": "Joined the Korean observer delegation to the National Rover Scout Conference hosted by The General Association of the Scouts of China (Taiwan).", "track": "Leader", "accent": "neutral", "href": "https://en.scout.org.tw/"}, {"year": "2017.03", "title": "1st Scout Youth Mock National Assembly — mentor", "context": "Mentored at the 1st Scout Youth Mock National Assembly (스카우트 청소년모의국회).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2017.08–2019.01", "title": "Uniform & Equipment Committee member", "context": "Member of the Korea Scout Association Uniform and Equipment Committee (제복장구위원회).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2018", "title": "5th International Patrol Jamboree — design & archive lead", "context": "Planning & Coordination HQ Media Center: newspaper design and media archive lead.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2018", "title": "President’s Citation, Korea Scout Association", "context": "Received the Korea Scout Association President’s Citation (총재 표창).", "track": "Leader", "accent": "green", "href": ""}, {"year": "2018.03", "title": "2nd Scout Youth Mock National Assembly — mentor", "context": "Mentored at the 2nd Scout Youth Mock National Assembly.", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2019.08", "title": "12th Scout Journalism School — photography instructor", "context": "Photography practical instructor at the 12th Scout Journalism School.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2020", "title": "Mugunghwa Bronze Medal", "context": "Awarded the Korea Scout Association Mugunghwa Bronze Medal (무궁화 동장).", "track": "Leader", "accent": "green", "href": ""}, {"year": "2022", "title": "2nd World Digital Camporee — Marketing Director", "context": "Served as Marketing Headquarters Director for the 2nd World Digital Camporee (세계디지털야영대회).", "track": "Leader", "accent": "green", "href": ""}, {"year": "2022", "title": "Commissioner Course completed", "context": "Completed the Korea Scout Association Commissioner Course (커미셔너과정).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2022–2024", "title": "National Commissioner, Korea Scout Association", "context": "Served as National Commissioner on PR II, working on domestic Scouting activity and communication.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2022", "title": "Wood Badge completed", "context": "Completed Wood Badge qualification.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2023", "title": "25th World Scout Jamboree — Korea Contingent media", "context": "Deputy Head of Media for the Korean Contingent at the 25th World Scout Jamboree.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2024–2025", "title": "Future Value Committee — subcommittee chair", "context": "Served as a subcommittee chair of the Korea Scout Association Future Value Committee (미래가치위원회) and helped shape Vision 2032.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2024", "title": "WE@FUTURE Jamboree — Head of Contingent", "context": "Head of Contingent at WE@FUTURE Jamboree, hosted by the Scout Association of Hong Kong.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2024.01–", "title": "Unit Leader, Baengnyong Dongwoo Unit", "context": "Unit Leader (단대장) of Baengnyong Dongwoo Unit, Gyeonggi Southern Federation, Korea Scout Association — ongoing since January 2024.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2025", "title": "28th Asia-Pacific Scout Conference — voting delegate", "context": "Full (voting) delegate of the Korean Contingent to the 28th Asia-Pacific Scout Conference.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2025–2028", "title": "APR C&P Sub-Committee, 2nd Vice Chair", "context": "2nd Vice Chair of the Asia-Pacific Region Communications & Partnerships Sub-Committee.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2025", "title": "Mugunghwa Silver Medal", "context": "Awarded the Korea Scout Association Mugunghwa Silver Medal (무궁화 은장).", "track": "Leader", "accent": "green", "href": ""}, {"year": "2026", "title": "15th Korea Jamboree — Public Relations Director", "context": "Director of the Public Relations Department (홍보부 부장), Planning & Coordination HQ.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2026–", "title": "BP Media", "context": "I run BP Media, a Scouting-specialized media platform.", "track": "Leader", "accent": "green", "href": ""}]};
function migrateTo32(doc) {
  const sc = doc.pages && doc.pages.scouting && doc.pages.scouting.sections;
  if (sc) sc.timeline = JSON.parse(JSON.stringify(V32_SCOUTING_TIMELINE));
  doc.version = 32;
  return doc;
}
// v33: national-level KSA photography is ongoing from 2014.
const V33_SCOUTING_TIMELINE = {"title": "A life in Scouting. A practice in communication.", "note": "From joining in 2003 through jamboree media, international contingents, and Asia-Pacific leadership. Expand a year to see the full list.", "items": [{"year": "2003", "title": "Joined Scouting as a Scout", "context": "I started Scouting as a Scout, experiencing people and activities first-hand in the field.", "track": "Scout", "accent": "neutral", "href": ""}, {"year": "2012", "title": "13th Korea Jamboree — Scout journalist", "context": "Participated as a Scout journalist (대원기자) at the 13th Korea Jamboree.", "track": "Scout", "accent": "neutral", "href": ""}, {"year": "2012.01", "title": "Bear Scout advancement No. 1420", "context": "Authorized as Bear Scout (범스카우트) No. 1420 on 20 January 2012 — Korea’s top Scout rank.", "track": "Scout", "accent": "neutral", "href": ""}, {"year": "2014", "title": "1st CJK-B — Korean Contingent journalist", "context": "Attended the 1st China–Japan–Korea Scouting Friendship (CJK-B) as a journalist with the Korean Contingent.", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2014", "title": "4th International Patrol Jamboree — newspaper design lead", "context": "Planning & Coordination HQ Media Center: lead for newspaper design.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2014", "title": "6th Scout Journalism School — instructor", "context": "Instructor for the “I Am Also a Journalist” (나도저널리스트) program at the 6th Scout Journalism School.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2014", "title": "Became a Scout Leader", "context": "I became a Scout Leader, moving into a role that guides and supports youth activities — built on my years as a Scout.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2014", "title": "Intermediate Scout training completed", "context": "Completed Korea Scout Association intermediate training (중급훈련).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2014–", "title": "National-level event photography for Korea Scout Association", "context": "From 2014 to the present, a core ongoing role: lead and dedicated photography for many national-level Korea Scout Association events.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2015", "title": "25th Asia-Pacific Scout Conference — PRESS video lead", "context": "Joined the PRESS media team and led the video unit.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2015", "title": "ATAS membership No. 3226", "context": "Joined the Association of Top Achiever Scouts (ATAS) in 2015 (membership No. 3226).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2015", "title": "Advanced Scout course completed", "context": "Completed Korea Scout Association advanced course (상급과정).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016", "title": "14th Korea Jamboree — video team leader", "context": "Planning & Coordination HQ Media Center: video team leader.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2016", "title": "20th National Orienteering Competition — photography lead", "context": "Lead photographer for the 20th National Orienteering Competition (전국오리엔티어링대회).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — Brush Team deputy leader", "context": "Deputy team leader of the Brush Team during the bid campaign.", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — supporters team leader", "context": "Team leader of the Jamboree bid supporters group.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — working committee", "context": "Practical promotion committee member for the bid; youth lead covering the Arab region.", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016", "title": "3rd Arab Scout Youth Forum & 28th Arab Regional Conference — observer", "context": "Joined the Korean observer delegation to the 3rd Arab Scout Youth Forum and the 28th Arab Scout Regional Conference to promote Korea’s bid for the World Scout Jamboree.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2016", "title": "3rd CJK-B — Head of Korean Contingent", "context": "Attended the 3rd China–Japan–Korea Scouting Friendship (CJK-B) as Head of the Korean Contingent.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2016", "title": "6th WSPU youth exchange — photography", "context": "Photography for the youth exchange and the National Assembly invitation roundtable.", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016", "title": "Daejeon Federation Cub Scout joint investiture — photography lead", "context": "Lead photographer for the Korea Scout Association Daejeon Federation Cub Scout joint investiture ceremony (컵스카우트 연합선서식).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016", "title": "Jeonnam Federation 25th Bear Scout advancement camp — photography lead", "context": "Lead photographer for the 25th Bear Scout (범스카우트) advancement camp of the Jeonnam Federation.", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2016.08", "title": "8th Scout Journalism School — instructor", "context": "Instructor at the 8th Scout Journalism School (August 2016).", "track": "Leader", "accent": "green", "href": ""}, {"year": "2017", "title": "Asia-Pacific Scout Foundation — Associate Member", "context": "Joined the Asia-Pacific Region Scout Support Foundation as an Associate Member.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2017", "title": "International Service Award", "context": "Received the Korea Scout Association International Service Award.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2017", "title": "Korea Scout Association Citation Badge", "context": "Received the Korea Scout Association commendation badge (표창 기장).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2017", "title": "National Rover Scout Conference — Korean observer", "context": "Joined the Korean observer delegation to the National Rover Scout Conference hosted by The General Association of the Scouts of China (Taiwan).", "track": "Leader", "accent": "neutral", "href": "https://en.scout.org.tw/"}, {"year": "2017.03", "title": "1st Scout Youth Mock National Assembly — mentor", "context": "Mentored at the 1st Scout Youth Mock National Assembly (스카우트 청소년모의국회).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2017.08–2019.01", "title": "Uniform & Equipment Committee member", "context": "Member of the Korea Scout Association Uniform and Equipment Committee (제복장구위원회).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2018", "title": "5th International Patrol Jamboree — design & archive lead", "context": "Planning & Coordination HQ Media Center: newspaper design and media archive lead.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2018", "title": "President’s Citation, Korea Scout Association", "context": "Received the Korea Scout Association President’s Citation (총재 표창).", "track": "Leader", "accent": "green", "href": ""}, {"year": "2018.03", "title": "2nd Scout Youth Mock National Assembly — mentor", "context": "Mentored at the 2nd Scout Youth Mock National Assembly.", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2019.08", "title": "12th Scout Journalism School — photography instructor", "context": "Photography practical instructor at the 12th Scout Journalism School.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2020", "title": "Mugunghwa Bronze Medal", "context": "Awarded the Korea Scout Association Mugunghwa Bronze Medal (무궁화 동장).", "track": "Leader", "accent": "green", "href": ""}, {"year": "2022", "title": "2nd World Digital Camporee — Marketing Director", "context": "Served as Marketing Headquarters Director for the 2nd World Digital Camporee (세계디지털야영대회).", "track": "Leader", "accent": "green", "href": ""}, {"year": "2022", "title": "Commissioner Course completed", "context": "Completed the Korea Scout Association Commissioner Course (커미셔너과정).", "track": "Leader", "accent": "neutral", "href": ""}, {"year": "2022–2024", "title": "National Commissioner, Korea Scout Association", "context": "Served as National Commissioner on PR II, working on domestic Scouting activity and communication.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2022", "title": "Wood Badge completed", "context": "Completed Wood Badge qualification.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2023", "title": "25th World Scout Jamboree — Korea Contingent media", "context": "Deputy Head of Media for the Korean Contingent at the 25th World Scout Jamboree.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2024–2025", "title": "Future Value Committee — subcommittee chair", "context": "Served as a subcommittee chair of the Korea Scout Association Future Value Committee (미래가치위원회) and helped shape Vision 2032.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2024", "title": "WE@FUTURE Jamboree — Head of Contingent", "context": "Head of Contingent at WE@FUTURE Jamboree, hosted by the Scout Association of Hong Kong.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2024.01–", "title": "Unit Leader, Baengnyong Dongwoo Unit", "context": "Unit Leader (단대장) of Baengnyong Dongwoo Unit, Gyeonggi Southern Federation, Korea Scout Association — ongoing since January 2024.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2025", "title": "28th Asia-Pacific Scout Conference — voting delegate", "context": "Full (voting) delegate of the Korean Contingent to the 28th Asia-Pacific Scout Conference.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2025–2028", "title": "APR C&P Sub-Committee, 2nd Vice Chair", "context": "2nd Vice Chair of the Asia-Pacific Region Communications & Partnerships Sub-Committee.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2025", "title": "Mugunghwa Silver Medal", "context": "Awarded the Korea Scout Association Mugunghwa Silver Medal (무궁화 은장).", "track": "Leader", "accent": "green", "href": ""}, {"year": "2026", "title": "15th Korea Jamboree — Public Relations Director", "context": "Director of the Public Relations Department (홍보부 부장), Planning & Coordination HQ.", "track": "Leader", "accent": "green", "href": ""}, {"year": "2026–", "title": "BP Media", "context": "I run BP Media, a Scouting-specialized media platform.", "track": "Leader", "accent": "green", "href": ""}]};
function migrateTo33(doc) {
  const sc = doc.pages && doc.pages.scouting && doc.pages.scouting.sections;
  if (sc) sc.timeline = JSON.parse(JSON.stringify(V33_SCOUTING_TIMELINE));
  doc.version = 33;
  return doc;
}
// v34: Head of PR; Baek-ryong; kind chips; Mugunghwa awards not roles.
const V34_SCOUTING = {"timeline": {"title": "A life in Scouting. A practice in communication.", "note": "From joining in 2003 through jamboree media, international contingents, and Asia-Pacific leadership. Expand a year to see the full list.", "items": [{"year": "2003", "title": "Joined Scouting as a Scout", "context": "I started Scouting as a Scout, experiencing people and activities first-hand in the field.", "track": "Scout", "accent": "neutral", "href": "", "kind": "participation"}, {"year": "2012", "title": "13th Korea Jamboree — Scout journalist", "context": "Participated as a Scout journalist (대원기자) at the 13th Korea Jamboree.", "track": "Scout", "accent": "neutral", "href": "", "kind": "participation"}, {"year": "2012.01", "title": "Bear Scout advancement No. 1420", "context": "Authorized as Bear Scout (범스카우트) No. 1420 on 20 January 2012 — Korea’s top Scout rank.", "track": "Scout", "accent": "neutral", "href": "", "kind": "participation"}, {"year": "2014", "title": "1st CJK-B — Korean Contingent journalist", "context": "Attended the 1st China–Japan–Korea Scouting Friendship (CJK-B) as a journalist with the Korean Contingent.", "track": "Leader", "accent": "neutral", "href": "", "kind": "participation"}, {"year": "2014", "title": "4th International Patrol Jamboree — newspaper design lead", "context": "Planning & Coordination HQ Media Center: lead for newspaper design.", "track": "Leader", "accent": "green", "href": "", "kind": "media"}, {"year": "2014", "title": "6th Scout Journalism School — instructor", "context": "Instructor for the “I Am Also a Journalist” (나도저널리스트) program at the 6th Scout Journalism School.", "track": "Leader", "accent": "green", "href": "", "kind": "instructor"}, {"year": "2014", "title": "Became a Scout Leader", "context": "I became a Scout Leader, moving into a role that guides and supports youth activities — built on my years as a Scout.", "track": "Leader", "accent": "green", "href": "", "kind": "leadership"}, {"year": "2014", "title": "Intermediate Scout training completed", "context": "Completed Korea Scout Association intermediate training (중급훈련).", "track": "Leader", "accent": "neutral", "href": "", "kind": "training"}, {"year": "2014–", "title": "National-level event photography for Korea Scout Association", "context": "From 2014 to the present, a core ongoing role: lead and dedicated photography for many national-level Korea Scout Association events.", "track": "Leader", "accent": "green", "href": "", "kind": "photography"}, {"year": "2015", "title": "25th Asia-Pacific Scout Conference — PRESS video lead", "context": "Joined the PRESS media team and led the video unit.", "track": "Leader", "accent": "green", "href": "", "kind": "media"}, {"year": "2015", "title": "ATAS membership No. 3226", "context": "Joined the Association of Top Achiever Scouts (ATAS) in 2015 (membership No. 3226).", "track": "Leader", "accent": "neutral", "href": "", "kind": "participation"}, {"year": "2015", "title": "Advanced Scout course completed", "context": "Completed Korea Scout Association advanced course (상급과정).", "track": "Leader", "accent": "neutral", "href": "", "kind": "training"}, {"year": "2016", "title": "14th Korea Jamboree — video team leader", "context": "Planning & Coordination HQ Media Center: video team leader.", "track": "Leader", "accent": "green", "href": "", "kind": "media"}, {"year": "2016", "title": "20th National Orienteering Competition — photography lead", "context": "Lead photographer for the 20th National Orienteering Competition (전국오리엔티어링대회).", "track": "Leader", "accent": "neutral", "href": "", "kind": "photography"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — Brush Team deputy leader", "context": "Deputy team leader of the Brush Team during the bid campaign.", "track": "Leader", "accent": "neutral", "href": "", "kind": "bid"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — supporters team leader", "context": "Team leader of the Jamboree bid supporters group.", "track": "Leader", "accent": "green", "href": "", "kind": "bid"}, {"year": "2016–2017", "title": "25th World Scout Jamboree bid — working committee", "context": "Practical promotion committee member for the bid; youth lead covering the Arab region.", "track": "Leader", "accent": "neutral", "href": "", "kind": "bid"}, {"year": "2016", "title": "3rd Arab Scout Youth Forum & 28th Arab Regional Conference — observer", "context": "Joined the Korean observer delegation to the 3rd Arab Scout Youth Forum and the 28th Arab Scout Regional Conference to promote Korea’s bid for the World Scout Jamboree.", "track": "Leader", "accent": "green", "href": "", "kind": "bid"}, {"year": "2016", "title": "3rd CJK-B — Head of Korean Contingent", "context": "Attended the 3rd China–Japan–Korea Scouting Friendship (CJK-B) as Head of the Korean Contingent.", "track": "Leader", "accent": "green", "href": "", "kind": "participation"}, {"year": "2016", "title": "6th WSPU youth exchange — photography", "context": "Photography for the youth exchange and the National Assembly invitation roundtable.", "track": "Leader", "accent": "neutral", "href": "", "kind": "photography"}, {"year": "2016", "title": "Daejeon Federation Cub Scout joint investiture — photography lead", "context": "Lead photographer for the Korea Scout Association Daejeon Federation Cub Scout joint investiture ceremony (컵스카우트 연합선서식).", "track": "Leader", "accent": "neutral", "href": "", "kind": "photography"}, {"year": "2016", "title": "Jeonnam Federation 25th Bear Scout advancement camp — photography lead", "context": "Lead photographer for the 25th Bear Scout (범스카우트) advancement camp of the Jeonnam Federation.", "track": "Leader", "accent": "neutral", "href": "", "kind": "photography"}, {"year": "2016.08", "title": "8th Scout Journalism School — instructor", "context": "Instructor at the 8th Scout Journalism School (August 2016).", "track": "Leader", "accent": "green", "href": "", "kind": "instructor"}, {"year": "2017", "title": "Asia-Pacific Scout Foundation — Associate Member", "context": "Joined the Asia-Pacific Region Scout Support Foundation as an Associate Member.", "track": "Leader", "accent": "green", "href": "", "kind": "leadership"}, {"year": "2017", "title": "International Service Award", "context": "Received the Korea Scout Association International Service Award.", "track": "Leader", "accent": "green", "href": "", "kind": "award"}, {"year": "2017", "title": "Korea Scout Association Citation Badge", "context": "Received the Korea Scout Association commendation badge (표창 기장).", "track": "Leader", "accent": "neutral", "href": "", "kind": "award"}, {"year": "2017", "title": "National Rover Scout Conference — Korean observer", "context": "Joined the Korean observer delegation to the National Rover Scout Conference hosted by The General Association of the Scouts of China (Taiwan).", "track": "Leader", "accent": "neutral", "href": "https://en.scout.org.tw/", "kind": "participation"}, {"year": "2017.03", "title": "1st Scout Youth Mock National Assembly — mentor", "context": "Mentored at the 1st Scout Youth Mock National Assembly (스카우트 청소년모의국회).", "track": "Leader", "accent": "neutral", "href": "", "kind": "mentoring"}, {"year": "2017.08–2019.01", "title": "Uniform & Equipment Committee member", "context": "Member of the Korea Scout Association Uniform and Equipment Committee (제복장구위원회).", "track": "Leader", "accent": "neutral", "href": "", "kind": "leadership"}, {"year": "2018", "title": "5th International Patrol Jamboree — design & archive lead", "context": "Planning & Coordination HQ Media Center: newspaper design and media archive lead.", "track": "Leader", "accent": "green", "href": "", "kind": "media"}, {"year": "2018", "title": "President’s Citation, Korea Scout Association", "context": "Received the Korea Scout Association President’s Citation (총재 표창).", "track": "Leader", "accent": "green", "href": "", "kind": "award"}, {"year": "2018.03", "title": "2nd Scout Youth Mock National Assembly — mentor", "context": "Mentored at the 2nd Scout Youth Mock National Assembly.", "track": "Leader", "accent": "neutral", "href": "", "kind": "mentoring"}, {"year": "2019.08", "title": "12th Scout Journalism School — photography instructor", "context": "Photography practical instructor at the 12th Scout Journalism School.", "track": "Leader", "accent": "green", "href": "", "kind": "photography"}, {"year": "2020", "title": "Mugunghwa Bronze Medal", "context": "Awarded the Korea Scout Association Mugunghwa Bronze Medal (무궁화 동장).", "track": "Leader", "accent": "green", "href": "", "kind": "award"}, {"year": "2022", "title": "2nd World Digital Camporee — Marketing Director", "context": "Served as Marketing Headquarters Director for the 2nd World Digital Camporee (세계디지털야영대회).", "track": "Leader", "accent": "green", "href": "", "kind": "leadership"}, {"year": "2022", "title": "Commissioner Course completed", "context": "Completed the Korea Scout Association Commissioner Course (커미셔너과정).", "track": "Leader", "accent": "neutral", "href": "", "kind": "training"}, {"year": "2022–2024", "title": "National Commissioner, Korea Scout Association", "context": "Served as National Commissioner on PR II, working on domestic Scouting activity and communication.", "track": "Leader", "accent": "green", "href": "", "kind": "leadership"}, {"year": "2022", "title": "Wood Badge completed", "context": "Completed Wood Badge qualification.", "track": "Leader", "accent": "green", "href": "", "kind": "training"}, {"year": "2023", "title": "25th World Scout Jamboree — Korea Contingent media", "context": "Deputy Head of Media for the Korean Contingent at the 25th World Scout Jamboree.", "track": "Leader", "accent": "green", "href": "", "kind": "media"}, {"year": "2024–2025", "title": "Future Value Committee — subcommittee chair", "context": "Served as a subcommittee chair of the Korea Scout Association Future Value Committee (미래가치위원회) and helped shape Vision 2032.", "track": "Leader", "accent": "green", "href": "", "kind": "leadership"}, {"year": "2024", "title": "WE@FUTURE Jamboree — Head of Contingent", "context": "Head of Contingent at WE@FUTURE Jamboree, hosted by the Scout Association of Hong Kong.", "track": "Leader", "accent": "green", "href": "", "kind": "leadership"}, {"year": "2024.01–", "title": "Unit Leader, Baek-ryong Unit", "context": "Unit Leader (단대장) of Baek-ryong Unit, Gyeonggi Southern Federation, Korea Scout Association — ongoing since January 2024.", "track": "Leader", "accent": "green", "href": "", "kind": "leadership"}, {"year": "2025", "title": "28th Asia-Pacific Scout Conference — voting delegate", "context": "Full (voting) delegate of the Korean Contingent to the 28th Asia-Pacific Scout Conference.", "track": "Leader", "accent": "green", "href": "", "kind": "participation"}, {"year": "2025–2028", "title": "APR C&P Sub-Committee, 2nd Vice Chair", "context": "2nd Vice Chair of the Asia-Pacific Region Communications & Partnerships Sub-Committee.", "track": "Leader", "accent": "green", "href": "", "kind": "leadership"}, {"year": "2025", "title": "Mugunghwa Silver Medal", "context": "Awarded the Korea Scout Association Mugunghwa Silver Medal (무궁화 은장).", "track": "Leader", "accent": "green", "href": "", "kind": "award"}, {"year": "2026", "title": "15th Korea Jamboree — Head of PR Department", "context": "Head of PR Department (홍보부 부장), Planning & Coordination HQ.", "track": "Leader", "accent": "green", "href": "", "kind": "leadership"}, {"year": "2026–", "title": "BP Media", "context": "I run BP Media, a Scouting-specialized media platform.", "track": "Leader", "accent": "green", "href": "", "kind": "media"}]}, "roles": {"title": "Roles behind the relationships", "items": [{"title": "Unit Leader · Baek-ryong Unit", "org": "Gyeonggi Southern Federation, KSA", "period": "2024.01–", "accent": "green"}, {"title": "APR Communication & Partnerships", "org": "2nd Vice Chair", "period": "2025–2028", "accent": "neutral"}, {"title": "National Commissioner on PR II", "org": "Korea Scout Association", "period": "2022–2024", "accent": "neutral"}, {"title": "Future Value Committee — subcommittee chair", "org": "Korea Scout Association · Vision 2032", "period": "2024–2025", "accent": "neutral"}, {"title": "Head of Contingent", "org": "WE@FUTURE Jamboree (Hong Kong)", "period": "2024", "accent": "neutral"}, {"title": "Deputy Head of Media · Korean Contingent", "org": "25th World Scout Jamboree", "period": "2023", "accent": "neutral"}, {"title": "Head of PR Department", "org": "15th Korea Jamboree · Planning & Coordination HQ", "period": "2026", "accent": "neutral"}, {"title": "BP Media", "org": "Founder", "period": "2026–", "accent": "green"}]}};
function migrateTo34(doc) {
  const sc = doc.pages && doc.pages.scouting && doc.pages.scouting.sections;
  if (sc) {
    sc.timeline = JSON.parse(JSON.stringify(V34_SCOUTING.timeline));
    sc.roles = JSON.parse(JSON.stringify(V34_SCOUTING.roles));
  }
  doc.version = 34;
  return doc;
}
// v35: home snapshot — Adobe Premiere Pro Prerelease Advisor; DCN Global member.
const V35_HOME_SNAPSHOT = {"rows": [{"label": "Content & media", "value": "BP Media · Founder, 2026–"}, {"label": "Education", "value": "Korea Dream Path · CEO"}, {"label": "Asia-Pacific", "value": "Communications & Partnerships · 2nd Vice Chair, 2025–2028"}, {"label": "International fieldwork", "value": "25th World Scout Jamboree · Korean Contingent Media, 2023"}, {"label": "Creative tech", "value": "Adobe Korea · Premiere Pro Prerelease Advisor, 2021–"}, {"label": "Global network", "value": "DCN Global · Member, 2025.06–"}, {"label": "Based in", "value": "Korea · Korean / English"}], "eyebrow": "About Jimmy Park", "title": "Who is Jimmy Park?", "body": "Jimmy Park (박지민, Park Jimin) is a Korea-based video producer, education platform builder, and AI practitioner. He creates branded films and storytelling content, leads Korea Dream Path as CEO, founded BP Media, and helps teams apply AI workflows and AX in real projects — alongside international Scouting collaboration.", "detail": "His work spans technology films, educational web series and event media, plus live learning platforms and sites for global education, Scouting media, a food cooperative, after-school program administration and a travel community. He works in Korean and English; project credits and dated Scouting roles are listed on this site."};
function migrateTo35(doc) {
  if (!doc.pages) doc.pages = {};
  if (!doc.pages.home) doc.pages.home = JSON.parse(JSON.stringify(DEFAULT.pages.home));
  if (!doc.pages.home.sections) doc.pages.home.sections = {};
  doc.pages.home.sections.snapshot = JSON.parse(JSON.stringify(V35_HOME_SNAPSHOT));
  doc.version = 35;
  return doc;
}
// v36: scouting stats — consistent short value / label hierarchy.
const V36_SCOUTING_STATS = {"items": [{"value": "20+", "label": "Years in Scouting"}, {"value": "Youth", "label": "Movement & social impact"}, {"value": "Global", "label": "Exchange & networks"}, {"value": "Media", "label": "Records & communication"}]};
function migrateTo36(doc) {
  const sc = doc.pages && doc.pages.scouting && doc.pages.scouting.sections;
  if (sc) sc.stats = JSON.parse(JSON.stringify(V36_SCOUTING_STATS));
  doc.version = 36;
  return doc;
}

// v37: align public Scouting terminology and dated roles with the owner-maintained record.
function migrateTo37(doc) {
  const sc = doc.pages && doc.pages.scouting && doc.pages.scouting.sections;
  if (sc) {
    sc.hero = { ...sc.hero, eyebrow: "Scouting record · International work", lead: "Scouting involvement since 2003, 19 countries and regions visited, and dated roles in Korea Scout Association, Asia-Pacific Scouting, Jamboree media, and international contingents." };
    sc.stats = { items: [{ value: "2003–", label: "Scouting involvement" }, { value: "19", label: "Countries & regions visited" }, { value: "2025–2028", label: "Asia-Pacific Region C&P 2nd Vice Chair" }, { value: "2022–2023", label: "25th WSJ Deputy Head of Media Dept." }] };
    sc.international = { ...sc.international, title: "International record", body: "Recorded roles include Deputy Head of Media Dept. at the 25th World Scout Jamboree from 2022 to 2023, Head of Contingent at the 2024 WE@FUTURE Jamboree in Hong Kong, and 2nd Vice Chair of the Asia-Pacific Region Communications & Partnerships Sub-Committee from 2025 to 2028." };
    sc.why = { ...sc.why, eyebrow: "Scope of experience", body: "The record covers leadership, media, training, photography, international delegation, and youth communication. Each entry below identifies its year, organization or event, and role." };
  }
  if (doc.pages && doc.pages.home && doc.pages.home.sections && doc.pages.home.sections.snapshot && Array.isArray(doc.pages.home.sections.snapshot.rows)) {
    doc.pages.home.sections.snapshot.rows = doc.pages.home.sections.snapshot.rows.map(row => row.label === "Asia-Pacific" ? { ...row, value: "Asia-Pacific Region C&P Sub-Committee · 2nd Vice Chair, 2025–2028" } : row.label === "International fieldwork" ? { ...row, value: "25th World Scout Jamboree · Deputy Head of Media Dept., 2022–2023" } : row);
  }
  if (doc.pages && doc.pages.scouting && doc.pages.scouting.meta) doc.pages.scouting.meta.desc = "Explore Jimmy Park’s documented Scouting roles, Asia-Pacific Region service, World Scout Jamboree media work and international experience.";
  doc.version = 37;
  return doc;
}

// v38: make the homepage explain Jimmy's distinctive value instead of repeating a service list.
// Only known v37 public copy is refreshed; owner-edited alternatives remain untouched.
const V38_SEEDS = [
  [["global","brand","roleline"],"Video · Web Development · Applied AI · Global Scouting"],
  [["global","brand","roleline"],"Video · Education · AI · Global Scouting"],
  [["global","footer","tagline"],"PRACTICAL WORK, MADE TO SERVE PEOPLE."],
  [["global","footer","tagline"],"VIDEO. EDUCATION. AI. · BUILT FOR CONNECTION."],
  [["global","seo","title"],"Jimmy Park (박지민) | Video, Web Development & Applied AI"],
  [["global","seo","title"],"Jimmy Park (박지민) | Video, Education & AI"],
  [["global","seo","desc"],"Jimmy Park (박지민) supports practical collaboration through video production, web development, applied AI workflows, and global Scouting communication."],
  [["global","seo","desc"],"Jimmy Park (박지민) makes video, builds learning experiences, and applies AI — branded films, education platforms, AI workflows and AX workshops, plus global Scouting collaboration."],
  [["pages","home","meta","title"],"Jimmy Park (박지민) | Video, Web Development & Applied AI"],
  [["pages","home","meta","title"],"Jimmy Park (박지민) | Video, Education & AI"],
  [["pages","home","meta","desc"],"Jimmy Park (박지민) supports practical collaboration through video production, web development, applied AI workflows, and global Scouting communication."],
  [["pages","home","meta","desc"],"Jimmy Park (박지민) makes video, builds learning experiences, and applies AI — branded films, education platforms, AI workflows and AX workshops, plus global Scouting collaboration."],
  [["pages","home","sections","hero","eyebrow"],"Video · Web Development · Applied AI"],
  [["pages","home","sections","hero","eyebrow"],"Video · Education · AI"],
  [["pages","home","sections","hero","title"],"Clarify the purpose.\nChoose a clear path.\nBuild with care."],
  [["pages","home","sections","hero","title"],"Video that lands.\nLearning that scales.\nAI that works."],
  [["pages","home","sections","hero","lead"],"I’m Jimmy Park. I support teams through video production, web development, applied AI, and Scouting communication, beginning with the people and purpose behind the work."],
  [["pages","home","sections","hero","lead"],"I’m Jimmy Park — branded-film director & producer, education-platform founder, and applied-AI practitioner. Production-grade storytelling, learning products with real users, and AI workflows teams keep using."],
  [["pages","home","sections","hero","ctaPrimary"],{"label":"Share a project brief","href":"/contact"}],
  [["pages","home","sections","hero","ctaPrimary"],{"label":"Start a conversation","href":"/contact"}],
  [["pages","home","sections","hero","ctaGhost"],{"label":"View selected work","href":"#selected"}],
  [["pages","home","sections","hero","ctaGhost"],{"label":"See selected work","href":"#selected"}],
  [["pages","home","sections","snapshot","body"],"Jimmy Park (박지민, Park Jimin) is a Korea-based video producer, education platform builder, and AI practitioner. He creates branded films and storytelling content, leads Korea Dream Path as CEO, founded BP Media, and helps teams apply AI workflows and AX in real projects — alongside international Scouting collaboration."],
  [["pages","home","sections","snapshot","detail"],"His work spans technology films, educational web series and event media, plus live learning platforms and sites for global education, Scouting media, a food cooperative, after-school program administration and a travel community. He works in Korean and English; project credits and dated Scouting roles are listed on this site."],
  [["pages","home","sections","activities","eyebrow"],"How I can help"],
  [["pages","home","sections","activities","title"],"Practical support for work that matters."],
  [["pages","home","sections","activities","title"],"Video. Education. AI. Where should we start?"],
  [["pages","home","sections","approach","title"],"Listen carefully. Choose responsibly. Deliver for use."],
  [["pages","home","sections","approach","title"],"Start with the story. Shape the learning. Ship with AI."],
  [["pages","home","sections","projects","eyebrow"],"Stay connected"],
  [["pages","home","sections","projects","title"],"Network, background, and next roles."]
];
const V38_ACTIVITIES = [{"kicker":"01 / Video","title":"Film & Branded Content","desc":"Concept, script, filming and edit for films people remember — promotional films, keynotes, interviews and branded storytelling.","tags":["Branded films","Keynotes","Storytelling"],"href":"/work","accent":"burgundy"},{"kicker":"02 / Education","title":"Learning Platforms & Teaching","desc":"Learning experiences that travel — education platforms, workshops and teaching formats that help people discover, practice and grow.","tags":["Learning platforms","Workshops","Global education"],"href":"/lecture","accent":"burgundy"},{"kicker":"03 / AI","title":"AI Workflows & AX","desc":"Practical AI for everyday creation — review the workflow, pilot an AI-assisted path, and practice it hands-on with your team.","tags":["AI workflows","AI-assisted creation","AX workshops"],"href":"/dev#lecture","accent":"burgundy"},{"kicker":"04 / Global","title":"Global Scouting & Collaboration","desc":"When your project crosses borders: international Scouting experience, Asia-Pacific communications and cross-cultural partnerships.","tags":["Asia-Pacific","Scouting","Partnerships"],"href":"/scouting#roles","accent":"green"}];
const V38_HIRING_CARD = {"tag":"Roles & hiring","title":"Hiring enquiries","desc":"For employment or role discussions. I can share my CV and dated work history on request.","href":"/contact#hiring","image":""};
function migrateTo38(doc) {
  for (const [path, previous] of V38_SEEDS) {
    let target = doc;
    for (const key of path.slice(0, -1)) target = target && target[key];
    const key = path[path.length - 1];
    if (target && matchesLegacy(target[key], previous)) target[key] = JSON.parse(JSON.stringify(currentDefault(path)));
  }
  const home = doc.pages && doc.pages.home && doc.pages.home.sections;
  if (home && home.activities && matchesLegacy(home.activities.items, V38_ACTIVITIES)) {
    home.activities.items = JSON.parse(JSON.stringify(DEFAULT.pages.home.sections.activities.items));
  }
  if (home && home.projects && Array.isArray(home.projects.items)) {
    home.projects.items = home.projects.items.map(item => matchesLegacy(item, V38_HIRING_CARD)
      ? JSON.parse(JSON.stringify(DEFAULT.pages.home.sections.projects.items[2]))
      : item);
  }
  doc.version = 38;
  return doc;
}

// v39: make the hero begin with reassurance and a concrete, useful outcome.
// Only the exact v38 hero copy changes; owner-written alternatives remain intact.
function migrateTo39(doc) {
  const hero = doc.pages && doc.pages.home && doc.pages.home.sections && doc.pages.home.sections.hero;
  if (hero && hero.title === "I choose the right medium—\nand carry the work through.") {
    hero.title = DEFAULT.pages.home.sections.hero.title;
  }
  if (hero && hero.lead === "I’m Jimmy Park, a Korea-based producer and builder. I begin with the people and purpose, then take the work from first brief to finished film, working platform, or practical AI workflow. The value I bring is not one tool; it is the judgment to connect the right ones.") {
    hero.lead = DEFAULT.pages.home.sections.hero.lead;
  }
  doc.version = 39;
  return doc;
}

// v40: archive selected-work imagery locally and add hover galleries.
// Existing representative images stay first; owner-supplied gallery arrays remain untouched.
function migrateTo40(doc) {
  const selected = doc.pages && doc.pages.home && doc.pages.home.sections && doc.pages.home.sections.selected;
  if (selected) {
    for (const key of ['sites', 'cases']) {
      const defaults = DEFAULT.pages.home.sections.selected[key];
      if (!Array.isArray(selected[key])) continue;
      selected[key] = selected[key].map(item => {
        const next = defaults.find(candidate => candidate.id === item.id);
        if (!next) return item;
        const updated = { ...item };
        if (!Array.isArray(updated.images) || !updated.images.length) updated.images = JSON.parse(JSON.stringify(next.images));
        if (item.image === 'https://i.ytimg.com/vi/OmnvbFs-6Ws/hqdefault.jpg' || item.image === 'https://i.ytimg.com/vi/DJcwT3V79B0/hqdefault.jpg') updated.image = next.image;
        return updated;
      });
    }
  }
  const workCases = doc.pages && doc.pages.work && doc.pages.work.sections && doc.pages.work.sections.video && doc.pages.work.sections.video.cases;
  if (Array.isArray(workCases)) {
    const local = {
      'https://i.ytimg.com/vi/OmnvbFs-6Ws/hqdefault.jpg': '/assets/img/video/ai2re.jpg',
      'https://i.ytimg.com/vi/As1BN53BpFY/hqdefault.jpg': '/assets/img/video/manas.jpg',
      'https://i.ytimg.com/vi/DJcwT3V79B0/hqdefault.jpg': '/assets/img/video/daekyo-newif.jpg',
    };
    for (const item of workCases) if (local[item.image]) item.image = local[item.image];
  }
  const hero = doc.pages && doc.pages.home && doc.pages.home.sections && doc.pages.home.sections.hero;
  if (hero && hero.title === 'You do not need to arrive\nwith all the answers.') hero.title = DEFAULT.pages.home.sections.hero.title;
  doc.version = 40;
  return doc;
}

// v40 → v41: expose the same preview galleries on the full Media Work and Dev Work pages.
// Existing owner-managed arrays are preserved; only missing gallery fields receive defaults.
function migrateTo41(doc) {
  const addMissingGalleries = (items, defaults) => {
    if (!Array.isArray(items) || !Array.isArray(defaults)) return;
    for (const item of items) {
      const next = defaults.find(candidate => candidate.id === item.id);
      if (next && !Array.isArray(item.images)) item.images = JSON.parse(JSON.stringify(next.images || []));
    }
  };
  const pages = doc.pages || {};
  addMissingGalleries(
    pages.work && pages.work.sections && pages.work.sections.video && pages.work.sections.video.cases,
    DEFAULT.pages.work.sections.video.cases
  );
  addMissingGalleries(
    pages.dev && pages.dev.sections && pages.dev.sections.sites && pages.dev.sections.sites.items,
    DEFAULT.pages.dev.sections.sites.items
  );
  doc.version = 41;
  return doc;
}

// v42: add three owner-supplied credits without replacing existing rows or ordering.
// Explicitly empty collections remain empty; later v42 deletions stay deleted.
function migrateTo42(doc) {
  const cases = doc.pages?.work?.sections?.video?.cases;
  const videoId = href => {
    try {
      const url = new URL(href);
      if (url.hostname === 'youtu.be') return url.pathname.slice(1);
      if (['youtube.com', 'www.youtube.com'].includes(url.hostname)) return url.searchParams.get('v');
    } catch (_) { /* An invalid/empty custom URL is not a matching video. */ }
    return null;
  };
  if (Array.isArray(cases) && cases.length) {
    for (const id of ['yugadang-heungbu', 'yugadang-sugungga', 'seocho-culture-2020']) {
      const next = DEFAULT.pages.work.sections.video.cases.find(item => item.id === id);
      if (!cases.some(item => item.id === id || videoId(item.href) === videoId(next.href))) {
        cases.push(JSON.parse(JSON.stringify(next)));
      }
    }
  }
  doc.version = 42;
  return doc;
}

// v43: add the owner's social-contribution website once, after any existing rows.
// A row already pointing at soulland4567.com, or an explicitly empty list, is left alone.
function migrateTo43(doc) {
  const sites = doc.pages?.dev?.sections?.sites;
  if (Array.isArray(sites?.items) && sites.items.length &&
      !sites.items.some(item => item.id === 'soulland' || /(^|\/\/|\.)soulland4567\.com/.test(item.href || ''))) {
    sites.items.push(JSON.parse(JSON.stringify(DEFAULT.pages.dev.sections.sites.items.find(item => item.id === 'soulland'))));
  }
  if (sites?.desc === 'Each site began with what its users and team needed to do, and each runs on its own admin console and back end. Every one is live and in use.') sites.desc = DEFAULT.pages.dev.sections.sites.desc;
  doc.version = 43;
  return doc;
}




































// Preserve custom portraits and explicitly hidden social links.
function migrateTo44(doc) {
  const contact = doc.global?.contact;
  if (contact && contact.instagram === undefined) contact.instagram = DEFAULT.global.contact.instagram;
  const hero = doc.pages?.home?.sections?.hero;
  if (hero && /^\/assets\/img\/jimmy-park-portrait-960\.jpg(?:\?v=[\d.]+)?$/.test(hero.image || '')) hero.image = DEFAULT.pages.home.sections.hero.image;
  for (const item of doc.pages?.lecture?.sections?.talks?.items || []) {
    if (item.category === 'Publication' && item.title === 'Influencer, Becoming the Trend of the Era (1): Lecture Edition') item.title = DEFAULT.pages.lecture.sections.talks.items.find(row => row.category === 'Publication').title;
  }
  doc.version = 44;
  return doc;
}

// Refresh the retired owner address while preserving other customized contacts.
function migrateTo45(doc) {
  if (doc.global?.contact?.email === 'scoutkorea@kakao.com') {
    doc.global.contact.email = DEFAULT.global.contact.email;
  }
  doc.version = 45;
  return doc;
}

// Add the owner's ORCID record while preserving an explicitly cleared (hidden) link.
function migrateTo46(doc) {
  const contact = doc.global?.contact;
  if (contact && contact.orcid === undefined) contact.orcid = DEFAULT.global.contact.orcid;
  doc.version = 46;
  return doc;
}

const V46_PRESS_COPY = {
  "2026-11-11": {
    "name": "성동광진 초등 역사교육 연수 「역사 속으로 걷다」",
    "role": "행사 사진 촬영",
    "publications": {}
  },
  "2026-11-05": {
    "name": "2026 KSoP 필란트로피포럼",
    "role": "행사 사진 촬영",
    "publications": {
      "https://www.socialimpactnews.net/news/articleView.html?idxno=7827": {
        "title": "AI 시대 필란트로피, 중심은 ‘인간을 향한 공감과 진정성’",
        "outlet": "소셜임팩트뉴스"
      }
    }
  },
  "2026-08-04": {
    "name": "제16회 한국잼버리",
    "role": "한국스카우트연맹 홍보부 부장 · 사진 촬영 및 보도자료 작성",
    "publications": {
      "https://www.lawleader.co.kr/news/articleView.html?idxno=19649": {
        "title": "제16회 한국잼버리 개막…16개국 스카우트, 고성서 우정 나눈다",
        "outlet": "로리더"
      },
      "https://www.ngonews.kr/news/articleView.html?idxno=234966": {
        "title": "“국경도 언어도 잊었다”…함께 뛰고 웃으며 하나 된 제16회 '한국잼버리'",
        "outlet": "한국NGO신문"
      },
      "https://www.kwnews.co.kr/article/20260806500334": {
        "title": "[포토뉴스]제16회 한국잼버리 리셉션 및 개영식",
        "outlet": "강원일보"
      }
    }
  },
  "2026-07-11": {
    "name": "Move to the Rhythm of Colombia",
    "role": "프로콜롬비아 주관 · 한문화외교사절단 요청으로 행사 사진 촬영",
    "publications": {
      "https://blog.naver.com/whitelight_-/224364047111": {
        "title": "[한문화외교사절단] 2026 콜롬비아 문화 교류 행사🇨🇴",
        "outlet": "whitelight_-"
      },
      "https://blog.naver.com/ynii_3311/224348606876": {
        "title": "[한문화외교사절단] 2026 콜롬비아 국경일 기념 행사",
        "outlet": "ynii_3311님의 블로그"
      },
      "https://blog.naver.com/going_joyride/224347360167": {
        "title": "[한문화외교사절단 32기] 콜롬비아 문화교류 행사",
        "outlet": "sparks"
      }
    }
  },
  "2026-06-25": {
    "name": "기후대응센터 6월 라운드테이블",
    "role": "행사 사진 촬영",
    "publications": {
      "https://www.cackorea.org/post/기후대응센터-6월-라운드테이블에서-미래도시-생존전략-제시": {
        "title": "제7차 기후대응 라운드테이블...'기후변화에 따른 도시의 생로병사' 20260625",
        "outlet": "기후대응센터"
      }
    }
  },
  "2015-10-03": {
    "name": "한화와 함께하는 2015 서울세계불꽃축제",
    "role": "KELTY 브랜드 콘셉트 촬영",
    "publications": {
      "https://blog.naver.com/keltykorea/220503003632": {
        "title": "2015 서울세계불꽃축제, 카약 위에서 즐긴 골든티켓보다 값진 시간!",
        "outlet": "KELTY KOREA OFFICIAL BLOG"
      }
    }
  }
};

// Translate the six previously published credits once. Match unchanged fields
// individually, so renaming a headline never replaces an edited outlet or link.
function migrateTo47(doc) {
  const projects = doc.pages?.work?.sections?.photography?.projects;
  doc.version = 47;
  if (!Array.isArray(projects) || !projects.length) return;
  const defaults = DEFAULT.pages.work.sections.photography.projects;
  for (const project of projects) {
    const old = V46_PRESS_COPY[project?.date];
    if (!old) continue;
    const seed = defaults.find(row => row.date === project.date);
    if (!seed || (project.name !== old.name && project.name !== seed.name)) continue;
    if (project.name === old.name) project.name = seed.name;
    if (project.role === old.role) project.role = seed.role;
    for (const article of Array.isArray(project.articles) ? project.articles : []) {
      const prior = old.publications[article?.href];
      if (!prior) continue;
      const current = seed.articles.find(row => row.href === article.href);
      if (!current) continue;
      if (article.title === prior.title) article.title = current.title;
      if (article.outlet === prior.outlet) article.outlet = current.outlet;
    }
  }
  const chronological = projects.every((row, index) =>
    row?.date && (!index || row.date <= projects[index - 1].date));
  for (const seed of defaults.filter(row => ['2026-10-30', '2026-10-02', '2025-10-12'].includes(row.date))) {
    const exists = projects.some(row => row?.name === seed.name ||
      (Array.isArray(row?.articles) && row.articles.some(article => article?.href === seed.articles[0].href)));
    if (exists) continue;
    const index = chronological ? projects.findIndex(row => row.date < seed.date) : -1;
    projects.splice(index < 0 ? projects.length : index, 0, seed);
  }
}

// Add the Nepal assignment once, retaining owner-maintained rows and ordering.
function migrateTo48(doc) {
  const projects = doc.pages?.work?.sections?.photography?.projects;
  doc.version = 48;
  if (!Array.isArray(projects) || !projects.length || projects.length >= MAXARR) return;
  const seed = DEFAULT.pages.work.sections.photography.projects.find(row => row.date === '2026-08-29');
  const exists = projects.some(row => row?.name === seed.name ||
    (row?.date === seed.date && row.endDate === seed.endDate && /\bNepal\b/i.test(row.name + ' ' + row.role)));
  if (exists) return;
  const chronological = projects.every((row, i) => row?.date && (!i || row.date <= projects[i - 1].date));
  const index = chronological ? projects.findIndex(row => row.date < seed.date) : -1;
  projects.splice(index < 0 ? projects.length : index, 0, seed);
}

function normalizeOrders(doc) {
  for (const p of Object.keys(DEFAULT.pages)) {
    if (doc.pages && doc.pages[p]) doc.pages[p].order = mergeOrder(DEFAULT.pages[p].order, doc.pages[p].order);
  }
  return doc;
}

// Only navigation/asset URLs can reach executable DOM attributes.
function safeSiteUrl(value, externalOnly = false) {
  if (typeof value !== 'string') return '';
  const url = value.trim();
  if (!url) return '';
  if (/[\u0000-\u0020\\]/.test(url)) return '';
  if (!externalOnly && (url.startsWith('#') || (url.startsWith('/') && !url.startsWith('//')))) return url;
  if (!url.startsWith('https://')) return '';
  try { const parsed = new URL(url); return parsed.hostname && !parsed.username && !parsed.password ? url : ''; } catch (_) { return ''; }
}
function cleanUrls(value, errors, path = '') {
  if (!value || typeof value !== 'object') return value;
  for (const key of Object.keys(value)) {
    const current = value[key], location = path ? path + '.' + key : key;
    if (['href','image','linkedin','instagram','orcid'].includes(key) && typeof current === 'string') {
      const externalOnly = key === 'linkedin' || key === 'instagram' || key === 'orcid' || path.startsWith('pages.work.sections.photography.projects.');
      const safe = safeSiteUrl(current, externalOnly);
      if (current.trim() && !safe && errors) errors.push(location);
      value[key] = safe;
    } else if (key === 'images' && Array.isArray(current)) {
      value[key] = current.map((url, index) => {
        const safe = safeSiteUrl(String(url || ''));
        if (String(url || '').trim() && !safe && errors) errors.push(`${location}.${index}`);
        return safe;
      }).filter(Boolean).slice(0, 3);
    } else if (current && typeof current === 'object') cleanUrls(current, errors, location);
  }
  return value;
}
function completeShape(def, value) {
  if (Array.isArray(def)) return Array.isArray(value) && value.every(item => !def.length || completeShape(collectionTemplate(def), item));
  if (def && typeof def === 'object') return !!value && typeof value === 'object' && !Array.isArray(value) && Object.keys(def).every(key => completeShape(def[key], value[key]));
  if (typeof def === 'number') return typeof value === 'number' && Number.isFinite(value);
  return typeof value === typeof def;
}
function validDocument(value) {
  const object = x => !!x && typeof x === 'object' && !Array.isArray(x);
  return object(value) && [2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48].includes(value.version) && object(value.global) && object(value.pages) &&
    ['home','work','scouting','contact'].every(page => object(value.pages[page]) && object(value.pages[page].sections));
}
function contentRevision(value) {
  if (typeof value !== 'string') return value;
  const revision = Date.parse(value);
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value) || !Number.isFinite(revision) || revision < 0) throw new Error('invalid_revision');
  return revision;
}
async function storedContent(env) {
  const raw = await env.JP_KV.get(KEY);
  if (raw === null || raw === undefined) return null;
  const parsed = JSON.parse(raw);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('invalid_stored_content');
  const legacy = !parsed.pages && !parsed.global && ['seo','contact','hero'].some(key => parsed[key] && typeof parsed[key] === 'object' && !Array.isArray(parsed[key]));
  const shaped = [2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48].includes(parsed.version) && parsed.global && typeof parsed.global === 'object' && parsed.pages && typeof parsed.pages === 'object' && ['home','work','scouting','contact'].some(key => parsed.pages[key] && parsed.pages[key].sections);
  if (!shaped && !legacy) throw new Error('invalid_stored_content');
  // Older CMS saves used ISO dates; compare the same numeric revision on reads and writes.
  parsed.updatedAt = contentRevision(parsed.updatedAt);
  return parsed;
}
// Editors opened before photography projects were added omit this field.
// Press projects the owner withdrew from the public list (2026-11-27). Matched by exact name (current or
// original Korean) and date; applied on read, so the next Admin save stores the list without them.
const WITHDRAWN_PRESS_PROJECTS = [
  ['2026-11-11', ['Walking Through History: A Workshop for Elementary Educators in Seongdong and Gwangjin', '성동광진 초등 역사교육 연수 「역사 속으로 걷다」']],
];
// Prototypes taken offline (HTTP 410 since 2026-09-30); the owner removed them from the site on 2026-11-27.
// Dev keeps the rows but hides the AI-practice section while every row is retired, and the next section is renumbered;
// Scouting drops the matching card. Read-time only, so an owner who re-enables the section in Admin keeps that choice.
const RETIRED_PROTOTYPE_HREFS = ['https://scoutingapp.net/tour/', 'https://scoutingapp.net/ktrainrader24/'];
// Release B (owner, 2026-11-27): Teaching row in the Home snapshot, added on read after the Education row when no
// Teaching row exists. The next Admin save stores it; removing it later also needs this helper removed.
function addTeachingSnapshotRow(doc) {
  const rows = doc.pages?.home?.sections?.snapshot?.rows;
  if (!Array.isArray(rows) || rows.some(row => row?.label === 'Teaching')) return;
  const at = rows.findIndex(row => row?.label === 'Education');
  rows.splice(at < 0 ? rows.length : at + 1, 0, { label: 'Teaching', value: 'Halla University co-instructor, 2020–2021 · Author, 2021' });
}
// Release C (owner, 2026-11-27): the Scouting travel list is off; the 19 countries & regions stat stays in Scope of
// experience. Added to the hidden list on read; to show the list again, remove this helper.
function hideScoutingTravel(doc) {
  const hidden = doc.pages?.scouting?.hidden;
  if (Array.isArray(hidden) && !hidden.includes('travel')) hidden.push('travel');
}
function retireOfflinePrototypes(doc) {
  const dev = doc.pages?.dev;
  const items = dev?.sections?.vibecoding?.items;
  if (Array.isArray(items) && items.length && items.every(item => RETIRED_PROTOTYPE_HREFS.includes(item?.href)) && Array.isArray(dev.hidden)) {
    if (!dev.hidden.includes('vibecoding')) dev.hidden.push('vibecoding');
    if (dev.sections.lecture?.kicker === '03 / AI transformation') dev.sections.lecture.kicker = '02 / AI transformation';
  }
  const cards = doc.pages?.scouting?.sections?.mediaprojects;
  if (Array.isArray(cards?.items)) cards.items = cards.items.filter(card => card?.title !== 'Scout Tour Assistant');
}

function withdrawPressProjects(photo) {
  if (!Array.isArray(photo?.projects)) return;
  photo.projects = photo.projects.filter(project => !WITHDRAWN_PRESS_PROJECTS.some(([date, names]) => project?.date === date && names.includes(project.name)));
}

function preparePhotoProjects(photo, previous) {
  if (!photo || typeof photo !== 'object') return;
  if (photo.projects === undefined) {
    photo.projects = previous ?? DEFAULT.pages.work.sections.photography.projects;
  }
  if (!Array.isArray(photo.projects)) return;
  for (const project of photo.projects) {
    if (!project || typeof project !== 'object') continue;
    for (const field of ['date', 'endDate', 'role']) {
      if (project[field] === undefined) project[field] = '';
    }
    if (project.articles === undefined) project.articles = [];
    if (Array.isArray(project.articles)) {
      const seed = DEFAULT.pages.work.sections.photography.projects.find(row => row.name === project.name);
      const saved = Array.isArray(previous) && previous.find(row => row?.name === project.name);
      for (const article of project.articles) {
        if (!article || typeof article !== 'object') continue;
        if (article.date === undefined) article.date = '';
        if (article.kind === undefined) {
          const match = rows => Array.isArray(rows) && rows.find(row => row?.href === article.href);
          article.kind = match(saved?.articles)?.kind ?? match(seed?.articles)?.kind ?? '';
        }
      }
    }
  }
}
function validPhotoDate(date) {
  if (date === '') return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const timestamp = Date.parse(date + 'T00:00:00Z');
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === date;
}
function updateOwnerPhone(doc) {
  const digits = String(doc.global.contact.phone || "").replace(/\D/g, "");
  if (digits === "01054186124" || digits === "821054186124") doc.global.contact.phone = DEFAULT.global.contact.phone;
}

// Official Scouting titles supplied by the owner (2026-11-27, incl. 16th Korea National Jamboree Head of PR Team). Earlier seed and stored variants are
// replaced only when they match exactly; any other customized text is left alone.
const APR_CP = 'APR Communication & Partnership Sub-committee';
const WSJ_MEDIA = '25th World Scout Jamboree, Deputy Head of Media Dept.';
const KJ16 = '16th Korea National Jamboree';
const KDP_ROLE = 'Technical Lead, AI & Learning Platforms';
// Korea Dream Path rows (Home selected sites, Dev Work sites): earlier CEO seeds → the owner's title and copy.
const KDP_SUMMARIES = {
  'Global education platform I lead as CEO — connecting young people worldwide with Korean higher education through learning pathways they can actually use.': 'I designed and built a platform where students can explore Korean higher education programs and scholarships and apply online.',
  'The global learning platform I lead as CEO, connecting young people worldwide with Korean higher education.': 'I designed and built the education website, including its program search, application flow and admin tools.',
};
const OFFICIAL_TITLES = {
  snapshot: [
    [['Korea Dream Path · CEO'], 'Korea Dream Path · ' + KDP_ROLE],
    [['Asia-Pacific Region C&P Sub-Committee · 2nd Vice Chair, 2025–2028', 'Communications & Partnerships · 2nd Vice Chair, 2025–2028'], APR_CP + ' · 2nd Vice-Chair, 2025–2028'],
    [['25th World Scout Jamboree · Korean Contingent Media, 2023'], '25th World Scout Jamboree · Deputy Head of Media Dept., 2022–2023'],
  ],
  stats: [
    [['APR C&P 2nd Vice Chair', 'Asia-Pacific Region C&P 2nd Vice Chair'], { label: APR_CP + ' 2nd Vice-Chair', value: '2025–2028' }],
    [['25th WSJ Korean Contingent Media', '25th WSJ Deputy Head of Media Dept.'], { label: WSJ_MEDIA, value: '2022–2023' }],
  ],
  roles: [
    [['APR Communication & Partnerships|2nd Vice Chair', '2nd Vice Chair|Asia-Pacific Region Communications & Partnerships Sub-Committee'], { title: '2nd Vice-Chair', org: APR_CP, period: '2025–2028' }],
    [['Deputy Head of Media · Korean Contingent|25th World Scout Jamboree', 'Deputy Head of Media Dept.|25th World Scout Jamboree'], { title: 'Deputy Head of Media Dept.', org: '25th World Scout Jamboree', period: '2022–2023' }],
    [['Head of PR Department|15th Korea Jamboree · Planning & Coordination HQ', 'Head of PR|16th Korea Jamboree'], { title: 'Head of PR Team', org: KJ16, period: '5–9 Aug 2026' }],
  ],
  body: [[['Recorded roles include Deputy Head of Media Dept. at the 25th World Scout Jamboree from 2022 to 2023, Head of Contingent at the 2024 WE@FUTURE Jamboree in Hong Kong, and 2nd Vice Chair of the Asia-Pacific Region Communications & Partnerships Sub-Committee from 2025 to 2028.'],
    'Recorded roles include Deputy Head of Media Dept. at the 25th World Scout Jamboree from 2022 to 2023, Head of Contingent at the 2024 WE@FUTURE Jamboree in Hong Kong, and 2nd Vice-Chair of the ' + APR_CP + ' from 2025 to 2028.']],
  timeline: [
    [['25th World Scout Jamboree — Korea Contingent media', '25th World Scout Jamboree — Deputy Head of Media Dept.'], { year: '2022–2023', title: '25th World Scout Jamboree — Deputy Head of Media Dept.', context: 'Deputy Head of Media Dept. appointment for the 25th World Scout Jamboree.' }],
    [['28th Asia-Pacific Scout Conference — voting delegate'], { title: '28th Asia-Pacific Scout Conference — Korea Delegate', context: 'Korea Delegate to the 28th Asia-Pacific Scout Conference.' }],
    [['15th Korea Jamboree — Head of PR Department', '16th Korea Jamboree — Head of PR'], { title: KJ16 + ', Head of PR Team', context: 'Head of PR Team for the ' + KJ16 + ', held 5–9 August 2026.' }],
    [['APR C&P Sub-Committee, 2nd Vice Chair', 'Asia-Pacific Region C&P Sub-Committee — 2nd Vice Chair'], { year: '2025–2028', title: APR_CP + ' — 2nd Vice-Chair', context: '2nd Vice-Chair of the ' + APR_CP + '.' }],
  ],
  bpMedia: [['I run BP Media, a Scouting-specialized media platform.'], 'Founder of a Scouting-specialized media platform, established in 2026.'],
};
// Owner copy from the live CMS (2026-11-27) is now the default; an earlier seed value is replaced only when it is unchanged.
// '*' walks every row of a collection.
const SEED_COPY_UPDATES = [
  [["pages", "work", "sections", "photography", "desc"], "I focus on event sketches, field documentation, and press-ready photography. The goal is not only to take good photos, but to prepare images that can be used quickly and clearly.", "I focus on event sketches, field documentation, and press-ready photography, preparing images so teams can use them clearly and promptly."],
  [["pages", "work", "sections", "video", "desc"], "I turn a communication brief into a content plan and finished video: concept, script, direction, filming and editing. The credits below show my role on each project.", "I support communication work from the brief to the finished film: concept, script, direction, filming, and editing. The credits below state my role on each project."],
  [["pages", "work", "sections", "cta", "body"], "Share the goal, the audience and what you need to deliver. We can plan the video or photography that fits.", "Share the purpose, audience, and deliverables. We can shape a video or photography approach that fits the work."],
  [["pages", "dev", "meta", "title"], "Dev Work: Websites Built Fast with AI | Jimmy Park", "Dev Work: Practical Websites & Applied AI | Jimmy Park"],
  [["pages", "dev", "meta", "desc"], "Websites and web tools built around what clients actually need and delivered fast with AI, including Korea Dream Path, BP Media, a fermented-foods cooperative, the nfee reporting service and the BANGINOJA travel community.", "Practical websites and web tools shaped around user needs, with applied AI supporting planning, development, and ongoing operations."],
  [["pages", "dev", "sections", "intro", "title"], "Understand the need fast.\nBuild it with AI.", "Understand the need clearly.\nBuild a practical path with AI."],
  [["pages", "dev", "sections", "intro", "lead"], "What matters most in development is not flashy technique. It is quickly understanding what you actually need and building exactly that. AI is what makes this possible: I work with it at every step, from shaping the idea to launching and running the site.", "Useful development begins with the people who will use and maintain the work. I use AI throughout planning, design, development, and operations while keeping the project focused on its purpose."],
  [["pages", "dev", "sections", "intro", "principles", "*", "title"], "Fast judgment", "Thoughtful scope"],
  [["pages", "dev", "sections", "intro", "principles", "*", "desc"], "Turn a first conversation into a clear scope and a working first version quickly.", "Turn an early conversation into a shared scope and a practical first version."],
  [["pages", "dev", "sections", "intro", "principles", "*", "desc"], "Planning, design, code, content and operations all run with AI, so a small team can launch a complete, working site.", "Use AI across planning, design, code, content, and operations while keeping people accountable for the work."],
  [["pages", "dev", "sections", "sites", "desc"], "Each site began with what its users and team needed to do. Most run on an admin console and back end I built. Every one is live and in use.", "Each site begins with a clear need for its users and team. The examples below include the supporting administration and technical foundations required for ongoing use."],
  [["pages", "dev", "sections", "cta", "body"], "Share the goal, the people who will use it and what it needs to do. We can scope the website, prototype or workshop that fits.", "Share the purpose, the people who will use it, and what it needs to do. We can define a practical website, prototype, or workshop together."],
  [["pages", "lecture", "sections", "intro", "title"], "Lectures and workshops\nthat travel.", "Lectures and workshops\nfor shared learning."],
  [["pages", "lecture", "sections", "intro", "lead"], "I teach branded film, youth media, applied AI and Scouting communication — in classrooms, centers and conferences, and also in 1:1 and small-group formats. Sessions are shaped for the people in the room.\n\nAll lectures to date have been delivered in Korean. Korean is the default; English-language sessions can be arranged when requested in advance.", "I facilitate sessions on branded film, youth media, applied AI, and Scouting communication for classrooms, centers, conferences, and small groups. Each session is shaped around the people in the room.\n\nLectures to date have been delivered in Korean. English-language sessions can be arranged with advance notice."],
  [["pages", "lecture", "sections", "topics", "desc"], "Pick a theme below — or tell me what your audience needs. Public talks, workshops, university courses, and private coaching are all possible.", "Choose a theme below, or share what your audience needs. Talks, workshops, university courses, and small-group sessions can be planned with care."],
  [["pages", "lecture", "sections", "cta", "title"], "Want to invite a lecture or workshop?", "Considering a lecture or workshop?"],
  [["pages", "lecture", "sections", "cta", "body"], "Feel free to reach out with a rough idea — audience, date, language and format. I'll suggest a clear session shape and we can refine it together. Korean is standard; English is available with advance notice.", "You are welcome to share the audience, date, language, and format. I will suggest a clear session shape, and we can refine it together."],
  [["pages", "scouting", "sections", "roles", "items", "*", "title"], "National Commissioner on PR II", "National Commissioner for Public Relations II"],
  [["pages", "scouting", "sections", "timeline", "items", "*", "title"], "National Commissioner, Korea Scout Association", "National Commissioner for Public Relations II"],
  [["pages", "scouting", "sections", "timeline", "items", "*", "context"], "Served as National Commissioner on PR II, working on domestic Scouting activity and communication.", "Korea Scout Association central commissioner appointment, 2022–2024."],
  [["pages", "scouting", "sections", "cta", "title"], "If the project is related to Scouting, youth, or international collaboration, let's talk.", "Working on a Scouting, youth, or international project?"],
  [["pages", "scouting", "sections", "cta", "body"], "Reach out and tell me the purpose — I'll suggest where to take it.", "Share the purpose and context. I will be glad to suggest a practical next step."],
  [["pages", "contact", "sections", "intro", "title"], "Tell me what you need\nto achieve.", "Share what you hope to achieve."],
];
function applySeedCopyUpdates(doc) {
  for (const [path, from, to] of SEED_COPY_UPDATES) {
    const walk = (node, i) => {
      if (!node || typeof node !== 'object') return;
      const key = path[i];
      if (key === '*') { if (Array.isArray(node)) node.forEach(child => walk(child, i + 1)); return; }
      if (i === path.length - 1) { if (node[key] === from) node[key] = to; return; }
      walk(node[key], i + 1);
    };
    walk(doc, 0);
  }
}

function applyOfficialTitles(doc) {
  const find = (table, key) => (table.find(([olds]) => olds.includes(key)) || [])[1];
  const snapshot = doc.pages?.home?.sections?.snapshot?.rows;
  for (const row of Array.isArray(snapshot) ? snapshot : []) { const next = row && find(OFFICIAL_TITLES.snapshot, row.value); if (next) row.value = next; }
  for (const row of [...(doc.pages?.home?.sections?.selected?.sites || []), ...(doc.pages?.dev?.sections?.sites?.items || [])]) {
    if (row?.id !== 'korea-dream-path') continue;
    if (row.role === 'CEO · Planning & development') row.role = KDP_ROLE;
    if (KDP_SUMMARIES[row.summary]) row.summary = KDP_SUMMARIES[row.summary];
  }
  applySeedCopyUpdates(doc);
  // Polish (owner-approved 2026-11-27): exact earlier wording → current copy; owner edits otherwise kept.
  const home = doc.pages?.home?.sections;
  if (home?.hero?.ctaGhost?.label === 'Websites & tools' && home.hero.ctaGhost.href === '/dev') home.hero.ctaGhost = { label: 'Start a project', href: '/contact?subject=Project' };
  if (home?.snapshot?.body === 'Jimmy Park (박지민, Park Jimin) is a Korea-based communications and marketing professional working across content strategy, video, photography and live broadcasts. At THE MIM, he managed filming and delivery for 385 closed schools. At Knowhow Media, he shaped channel formats around audience feedback and led production and publishing. SoulWorker subscribers grew from 2,500 to 4,400 in the first six months (+76%) during the team’s operation; this is a team channel result, not growth attributable to him alone.') home.snapshot.body = 'I’m Jimmy Park (박지민, Park Jimin), a Korea-based communications and marketing professional working across content strategy, video, photography and live broadcasts. At THE MIM, I managed filming and delivery for 385 closed schools. At Knowhow Media, I shaped channel formats around audience feedback and led production and publishing; the SoulWorker channel our team ran grew from 2,500 to 4,400 subscribers (+76%) in its first six months.';
  if (home?.snapshot && ['He also builds websites, publishing systems and workflow tools with AI as a Vibe Coder. His international Scouting roles add regional communications, volunteer leadership and collaboration across languages and organizational cultures. He works in Korean and English. Project credits and dated roles are documented across this site.', 'He also builds websites, publishing systems and workflow tools with AI as a Vibe Coder. His international Scouting roles add regional communications, volunteer leadership and collaboration across languages and organisational cultures. He works in Korean and English. Project credits and dated roles are documented across this site.'].includes(home.snapshot.detail)) home.snapshot.detail = 'I also build websites, publishing systems and workflow tools with AI-assisted development. My international Scouting roles add regional communications, volunteer leadership and collaboration across languages and organizational cultures. I work in Korean and English, and every project credit and dated role on this site is documented.';
  if (home?.activities?.eyebrow === 'Why work with Jimmy') home.activities.eyebrow = 'Why work with me';
  for (const item of home?.activities?.items || []) if (item?.desc === 'I do not begin by selling a video, website, or AI tool. I begin with who the work is for, what should change, and which form will serve that goal.') item.desc = 'I start with who the work is for and what should change, then choose the form that serves that goal.';
  const PROJECT_CTAS = { 'https://www.linkedin.com/in/jimmy1420': 'View LinkedIn profile', '/scouting': 'See Scouting roles', '/insights': 'Read the articles' };
  for (const item of home?.projects?.items || []) if (item && typeof item.cta !== 'string') item.cta = PROJECT_CTAS[item.href] || '';
  const CTA_SUBJECTS = { home: 'Project', work: 'Project', dev: 'Project', lecture: 'Lecture', scouting: 'Scouting' };
  for (const [page, subject] of Object.entries(CTA_SUBJECTS)) {
    const button = doc.pages?.[page]?.sections?.cta?.button;
    if (button?.href === '/contact') button.href = '/contact?subject=' + subject;
    if (page === 'scouting' && button?.label === 'Contact') button.label = 'Plan your event media';
  }
  // Release C (owner, 2026-11-27): American spelling in owner copy, consistent role labels, Work lead, Press emoji.
  const usSpelling = text => typeof text === 'string' ? text.replace(/\borganisation(al)?\b/g, 'organization$1').replace(/\bwork-programme\b/g, 'work-program')
    .replace(/\bcentres\b/g, 'centers').replace(/\benquiries\b/g, 'inquiries').replace(/\benquiry\b/g, 'inquiry').replace(/\bjudgement\b/g, 'judgment') : text;
  const homeSnapshot = doc.pages?.home?.sections?.snapshot;
  if (homeSnapshot) homeSnapshot.detail = usSpelling(homeSnapshot.detail);
  for (const item of doc.pages?.dev?.sections?.sites?.items || []) if (item) item.built = usSpelling(item.built);
  for (const item of doc.pages?.dev?.sections?.intro?.principles || []) if (item) item.title = usSpelling(item.title);
  for (const page of ['lecture', 'contact']) { const intro = doc.pages?.[page]?.sections?.intro; if (intro) intro.lead = usSpelling(intro.lead); }
  const ROLE_LABELS = { 'Lead Filming & Editing': 'Filming & Editing Lead', 'Planning & development': 'Planning & Development',
    'Founder · Planning & development': 'Founder · Planning & Development', 'Website development · Social contribution project': 'Website Development · Social Contribution Project' };
  for (const row of [...(doc.pages?.work?.sections?.video?.cases || []), ...(doc.pages?.home?.sections?.selected?.cases || []),
    ...(doc.pages?.home?.sections?.selected?.sites || []), ...(doc.pages?.dev?.sections?.sites?.items || [])]) {
    if (row && ROLE_LABELS[row.role]) row.role = ROLE_LABELS[row.role];
  }
  const workIntro = doc.pages?.work?.sections?.intro;
  if (workIntro && ['Video production and field photography, from the initial brief through filming, editing, and practical delivery.', 'Explore video production credits and field photography, from the brief and script to filming, editing and press-ready images.'].includes(workIntro.lead)) workIntro.lead = 'From the initial brief through filming, editing, and practical delivery.';
  for (const project of doc.pages?.work?.sections?.photography?.projects || []) for (const article of project?.articles || []) {
    if (typeof article?.title === 'string' && article.title.endsWith(' 🇨🇴')) article.title = article.title.slice(0, -' 🇨🇴'.length);
  }
  // Release B: Korea Dream Path start date in the Home snapshot.
  for (const row of doc.pages?.home?.sections?.snapshot?.rows || []) {
    if (row?.value === 'Korea Dream Path · ' + KDP_ROLE) row.value = 'Korea Dream Path · ' + KDP_ROLE + ', 2026.05–';
  }
  // Release A (owner, 2026-11-27): exact renames of earlier seed or stored wording.
  const PRESS_NAMES = { '16th Korea Jamboree': '16th Korea National Jamboree', '28th Asia-Pacific Regional Scout Conference': '28th Asia-Pacific Scout Conference' };
  for (const project of doc.pages?.work?.sections?.photography?.projects || []) if (project && PRESS_NAMES[project.name]) project.name = PRESS_NAMES[project.name];
  const homeMeta = doc.pages?.home?.meta;
  if (homeMeta?.desc === 'Jimmy Park is a Korea-based communications and marketing professional connecting content strategy with video, photography and live broadcasts. He also builds websites and workflow tools with AI and works across international teams.') homeMeta.desc = 'Jimmy Park is a Korea-based communications professional: films, photography, live broadcasts, AI-built websites, lectures and international Scouting.';
  for (const item of doc.pages?.home?.sections?.activities?.items || []) if (item?.href === '/dev#lecture') item.href = '/lecture';
  const scoutingSections = doc.pages?.scouting?.sections;
  for (const role of scoutingSections?.roles?.items || []) if (role?.org === 'Gyeonggi Southern Federation, KSA') role.org = 'Gyeonggi Southern Federation, Korea Scout Association';
  for (const item of scoutingSections?.timeline?.items || []) {
    if (item?.title === 'Asia-Pacific Scout Foundation — Associate Member') item.title = 'APR Scout Foundation — Associate Member';
    if (item?.context === 'Joined the Asia-Pacific Region Scout Support Foundation as an Associate Member.') item.context = 'Joined the Asia-Pacific Regional Scout Foundation (APR Scout Foundation) as an Associate Member.';
  }
  // Press: the Jamboree assignment uses the official role title (owner, 2026-11-27).
  for (const project of doc.pages?.work?.sections?.photography?.projects || []) {
    if (project?.role === 'Head of Public Relations for the Jamboree, Korea Scout Association. Photographed the event and wrote press releases.') project.role = 'Head of PR Team for the 16th Korea National Jamboree, Korea Scout Association. Photographed the event and wrote press releases.';
  }
  // Home CTA: the owner's current copy (2026-11-27) replaces the earlier seed when unchanged.
  const homeCta = doc.pages?.home?.sections?.cta;
  if (homeCta?.title === 'Have a film, platform, or AI idea?') homeCta.title = 'Have a project, platform, or workflow to consider?';
  if (homeCta?.body === 'Tell me what you want people to see, learn or ship — and when you need it. I’ll suggest a clear next step.') homeCta.body = 'Share the purpose, people involved, and timing. I will suggest a practical next step.';
  const sc = doc.pages?.scouting?.sections;
  if (!sc) return;
  for (const item of sc.stats?.items || []) { const next = item && find(OFFICIAL_TITLES.stats, item.label); if (next) Object.assign(item, next); }
  for (const item of sc.roles?.items || []) { const next = item && find(OFFICIAL_TITLES.roles, item.title + '|' + item.org); if (next) Object.assign(item, next); }
  if (sc.international) { const next = find(OFFICIAL_TITLES.body, sc.international.body); if (next) sc.international.body = next; }
  for (const item of sc.timeline?.items || []) {
    if (!item) continue;
    const next = find(OFFICIAL_TITLES.timeline, item.title);
    if (next) Object.assign(item, next);
    if (OFFICIAL_TITLES.bpMedia[0].includes(item.context)) item.context = OFFICIAL_TITLES.bpMedia[1];
  }
}

export async function onRequestGet({ env }) {
  let doc;
  try { doc = await storedContent(env); } catch (_) { return json({ ok: false, error: 'storage_unavailable' }, 503); }
  if (!doc) return json({ ok: true, content: { ...DEFAULT, updatedAt: 0 } });
  if (![2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48].includes(doc.version)) doc = fromV1(doc);
  if ((doc.version || 0) < 3) doc = migrateTo3(doc);
  if ((doc.version || 0) < 4) doc = migrateTo4(doc);
  if ((doc.version || 0) < 5) doc = migrateTo5(doc);
  if ((doc.version || 0) < 6) doc = migrateTo6(doc);
  if ((doc.version || 0) < 7) doc = migrateTo7(doc);
  if ((doc.version || 0) < 8) doc = migrateTo8(doc);
  if ((doc.version || 0) < 9) doc = migrateTo9(doc);
  if ((doc.version || 0) < 10) doc = migrateTo10(doc);
  if ((doc.version || 0) < 11) doc = migrateTo11(doc);
  if ((doc.version || 0) < 12) doc = migrateTo12(doc);
  if ((doc.version || 0) < 13) doc = migrateTo13(doc);
  if ((doc.version || 0) < 14) doc = migrateTo14(doc);
  if ((doc.version || 0) < 15) doc = migrateTo15(doc);
  if ((doc.version || 0) < 16) doc = migrateTo16(doc);
  if ((doc.version || 0) < 17) doc = migrateTo17(doc);
  if ((doc.version || 0) < 18) doc = migrateTo18(doc);
  if ((doc.version || 0) < 19) doc = migrateTo19(doc);
  if ((doc.version || 0) < 20) doc = migrateTo20(doc);
  if ((doc.version || 0) < 21) doc = migrateTo21(doc);
  if ((doc.version || 0) < 22) doc = migrateTo22(doc);
  if ((doc.version || 0) < 23) doc = migrateTo23(doc);
  if ((doc.version || 0) < 24) doc = migrateTo24(doc);
  if ((doc.version || 0) < 25) doc = migrateTo25(doc);
  if ((doc.version || 0) < 26) doc = migrateTo26(doc);
  if ((doc.version || 0) < 27) doc = migrateTo27(doc);
  if ((doc.version || 0) < 28) doc = migrateTo28(doc);
  if ((doc.version || 0) < 29) doc = migrateTo29(doc);
  if ((doc.version || 0) < 30) doc = migrateTo30(doc);
  if ((doc.version || 0) < 31) doc = migrateTo31(doc);
  if ((doc.version || 0) < 32) doc = migrateTo32(doc);
  if ((doc.version || 0) < 33) doc = migrateTo33(doc);
  if ((doc.version || 0) < 34) doc = migrateTo34(doc);
  if ((doc.version || 0) < 35) doc = migrateTo35(doc);
  if ((doc.version || 0) < 36) doc = migrateTo36(doc);
  if ((doc.version || 0) < 37) doc = migrateTo37(doc);
  if ((doc.version || 0) < 38) doc = migrateTo38(doc);
  if ((doc.version || 0) < 39) doc = migrateTo39(doc);
  if ((doc.version || 0) < 40) doc = migrateTo40(doc);
  if ((doc.version || 0) < 41) doc = migrateTo41(doc);
  if ((doc.version || 0) < 42) doc = migrateTo42(doc);
  if ((doc.version || 0) < 43) doc = migrateTo43(doc);
  if ((doc.version || 0) < 44) doc = migrateTo44(doc);
  if ((doc.version || 0) < 45) doc = migrateTo45(doc);
  if ((doc.version || 0) < 46) doc = migrateTo46(doc);
  if (doc.version < 47) migrateTo47(doc);
  if (doc.version < 48) migrateTo48(doc);
  withdrawPressProjects(doc.pages?.work?.sections?.photography);
  retireOfflinePrototypes(doc);
  addTeachingSnapshotRow(doc);
  hideScoutingTravel(doc);
  preparePhotoProjects(doc.pages?.work?.sections?.photography);
  updateOwnerPhone(doc);
  applyOfficialTitles(doc);
  const clean = cleanUrls(normalizeOrders(sanitize(DEFAULT, doc)));
  clean.updatedAt = doc.updatedAt || 0;
  return json({ ok: true, content: clean });
}

export async function onRequestPut({ request, env }) {
  if (!(await isAdmin(request, env))) return json({ ok: false, error: 'unauthorized' }, 401);
  let body;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > 2 * 1024 * 1024) return json({ ok: false, error: 'too_large' }, 413);
    body = JSON.parse(raw);
  } catch (_) { return json({ ok: false, error: 'invalid_json' }, 400); }
  const incoming = body && (body.content || body);
  if (!validDocument(incoming)) return json({ ok: false, error: 'invalid_content' }, 400);
  if (incoming.version !== DEFAULT.version) return json({ ok: false, error: 'schema_changed' }, 409);
  try { incoming.updatedAt = contentRevision(incoming.updatedAt); } catch (_) { return json({ ok: false, error: 'invalid_revision' }, 400); }
  if (incoming.updatedAt !== undefined && (!Number.isFinite(incoming.updatedAt) || incoming.updatedAt < 0)) return json({ ok: false, error: 'invalid_revision' }, 400);
  let previous;
  try { previous = await storedContent(env); } catch (_) { return json({ ok: false, error: 'storage_unavailable' }, 503); }
  const photography = incoming.pages.work.sections.photography;
  if (previous && previous.version < 47) migrateTo47(previous);
  if (previous && previous.version < 48) migrateTo48(previous);
  preparePhotoProjects(photography, previous?.pages?.work?.sections?.photography?.projects);
  if (!completeShape(DEFAULT, incoming)) return json({ ok: false, error: 'incomplete_content' }, 400);
  const publicationKinds = ['', 'press', 'organization', 'brand', 'blog'];
  if (photography.projects.some(project => project.articles.some(article => !publicationKinds.includes(article.kind)))) {
    return json({ ok: false, error: 'invalid_publication_kind' }, 400);
  }
  if (photography.projects.some(project =>
    !validPhotoDate(project.date) || !validPhotoDate(project.endDate) ||
    (project.endDate && (!project.date || project.endDate < project.date)) ||
    project.articles.some(article => !validPhotoDate(article.date))
  )) {
    return json({ ok: false, error: 'invalid_photo_date' }, 400);
  }
  // Optimistic conflict detection; KV is eventually consistent, so use one active editor.
  if ((incoming.updatedAt || 0) !== (previous && previous.updatedAt || 0)) return json({ ok: false, error: 'conflict' }, 409);
  if (incoming.version < 3) migrateTo3(incoming);
  if (incoming.version < 4) migrateTo4(incoming);
  if (incoming.version < 5) migrateTo5(incoming);
  if (incoming.version < 6) migrateTo6(incoming);
  if (incoming.version < 7) migrateTo7(incoming);
  if (incoming.version < 8) migrateTo8(incoming);
  if (incoming.version < 9) migrateTo9(incoming);
  if (incoming.version < 10) migrateTo10(incoming);
  if (incoming.version < 11) migrateTo11(incoming);
  if (incoming.version < 12) migrateTo12(incoming);
  if (incoming.version < 13) migrateTo13(incoming);
  if (incoming.version < 14) migrateTo14(incoming);
  if (incoming.version < 15) migrateTo15(incoming);
  if (incoming.version < 16) migrateTo16(incoming);
  if (incoming.version < 17) migrateTo17(incoming);
  if (incoming.version < 18) migrateTo18(incoming);
  if (incoming.version < 19) migrateTo19(incoming);
  if (incoming.version < 20) migrateTo20(incoming);
  if (incoming.version < 21) migrateTo21(incoming);
  if (incoming.version < 22) migrateTo22(incoming);
  if (incoming.version < 23) migrateTo23(incoming);
  if (incoming.version < 24) migrateTo24(incoming);
  if (incoming.version < 25) migrateTo25(incoming);
  if (incoming.version < 26) migrateTo26(incoming);
  if (incoming.version < 27) migrateTo27(incoming);
  if (incoming.version < 28) migrateTo28(incoming);
  if (incoming.version < 29) migrateTo29(incoming);
  if (incoming.version < 30) migrateTo30(incoming);
  if (incoming.version < 31) migrateTo31(incoming);
  if (incoming.version < 32) migrateTo32(incoming);
  if (incoming.version < 33) migrateTo33(incoming);
  if (incoming.version < 34) migrateTo34(incoming);
  if (incoming.version < 35) migrateTo35(incoming);
  if (incoming.version < 36) migrateTo36(incoming);
  if (incoming.version < 37) migrateTo37(incoming);
  if (incoming.version < 38) migrateTo38(incoming);
  if (incoming.version < 39) migrateTo39(incoming);
  if (incoming.version < 40) migrateTo40(incoming);
  if (incoming.version < 41) migrateTo41(incoming);
  if (incoming.version < 42) migrateTo42(incoming);
  if (incoming.version < 43) migrateTo43(incoming);
  if (incoming.version < 44) migrateTo44(incoming);
  if (incoming.version < 45) migrateTo45(incoming);
  if (incoming.version < 46) migrateTo46(incoming);
  updateOwnerPhone(incoming);
  applyOfficialTitles(incoming);
  const doc = normalizeOrders(sanitize(DEFAULT, incoming));
  const invalidUrls = [];
  cleanUrls(doc, invalidUrls);
  if (invalidUrls.length) return json({ ok: false, error: 'invalid_url', field: invalidUrls[0] }, 400);
  if (!/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(doc.global.contact.email)) return json({ ok: false, error: 'invalid_email' }, 400);
  doc.version = DEFAULT.version;
  doc.updatedAt = Math.max(Date.now(), (previous && previous.updatedAt || 0) + 1);
  try { await keepPrevious(env, KEY); await env.JP_KV.put(KEY, JSON.stringify(doc)); } catch (_) { return json({ ok: false, error: 'storage_unavailable' }, 503); }
  return json({ ok: true, content: doc });
}
