# November 29 project update

Four projects from project-2026 were added to the HTML collection. The homepage keeps the six approved featured projects and eleven Android entries. The searchable All Projects page now contains 46 case studies, with the new entries first.

| Project | Captured workflow | Current checks |
| --- | --- | --- |
| GastroFlow | Manager table QR, mobile ordering, live kitchen preparation and ready-order tracking | Nine unit tests and the full role-based ordering browser test passed |
| Friday AI Station | Deterministic station reply, simulated desktop preset and confirmed lamp state | Six backend tests passed, plus browser capture of the simulated workflow |
| Network Security Monitor | Simulated outage and recovery, availability history and mobile notifications | Eight fixture-based tests passed, plus the isolated demo workflow |
| Stream Control Deck | Confirmed mock recording, microphone mute and completed scene change | Three mock-adapter tests passed, plus desktop and tablet-width captures |

Source README files, implementation configuration and delivery notes were reviewed. The source code was not edited. Existing built frontends were used. Friday and the network monitor used separate temporary SQLite files. GastroFlow used a separately named disposable PostgreSQL 17 container on a separate loopback port. Existing source databases were retained. Source test output was kept outside the repositories where configurable, and Python bytecode writing was disabled.

Friday’s test client emitted one dependency deprecation warning. Its microphone, physical camera, MQTT broker, paired receiver and physical display/audio remain outside verified capture scope. The camera examples are deterministic fixtures. Stream captures use the mock OBS adapter. Real OBS and audio routing remain unverified. Network captures use simulated observations without live discovery, probes, Pi-hole or external notification delivery. GastroFlow’s initial release covers guest ordering, tables, availability, kitchen and waiter workflows. Management expansion, payments and physical deployment remain later work.

Anonymous requests returned HTTP 404 for the three configured new repository URLs. Stream Control Deck had no configured Git remote. Source buttons are withheld and no hosted demo URL is inferred. Case studies include setup instructions and implementation limits.

The portfolio passed 13 HTML/script/catalogue checks. Chrome verified every one of the 46 case-study routes at 390px and 1440px, decoded images, checked source-link handling, exercised search, project type filters, reset and the screenshot dialog, and found no page errors or horizontal overflow. The existing example routes reviewed for comparison were unchanged apart from local checkout line endings.

See nov29-html-validation.json, nov29-demo-capture.json and nov29-repository-access.json. New screenshots are stored with the project assets and the library captures in this directory. Hosted demonstrations and physical integration validation remain pending.
