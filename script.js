// Данные об архитектуре банка Дабрабыт
const dabrabytArchitecture = {
    level1: {
        title: "1. PRESENTATION LAYER (FRONT OFFICE)",
        description: "Клиентские каналы взаимодействия - уровень взаимодействия с клиентами через различные устройства и интерфейсы. Обеспечивает ввод данных, инициацию транзакций, получение информации.",
        categories: [
            {
                name: "Клиентские каналы",
                systems: [
                    {
                        name: "Интернет-банкинг ЮЛ",
                        purpose: "Дистанционное обслуживание корпоративных клиентов, платежи, выписки",
                        technology: "Собственная разработка",
                        details: "Система интернет-банка для юридических лиц позволяет корпоративным клиентам осуществлять банковские операции дистанционно, включая проведение платежей, получение выписок и управление счетами."
                    },
                    {
                        name: "Мобильный банкинг ФЛ",
                        purpose: '"Дабрабыт-онлайн" (версия 1.15.3/2.19.2)',
                        technology: "Собственная разработка",
                        details: "Мобильное приложение для физических лиц, доступное для Android и Huawei устройств, позволяющее осуществлять банковские операции в мобильном формате."
                    },
                    {
                        name: "Мобильный банкинг ЮЛ",
                        purpose: '"Бизнес.Дабрабыт"',
                        technology: "Собственная разработка",
                        details: "Мобильное приложение для бизнеса, предназначенное для удобного управления корпоративными счетами и проведения операций с юридическими лицами."
                    },
                    {
                        name: "Интеграционный слой",
                        purpose: "Open API",
                        technology: "Собственная разработка",
                        details: "Канал для интеграции внешнего программного обеспечения с системами дистанционного банковского обслуживания, предоставляет публичные API в формате XML."
                    },
                    {
                        name: "Самообслуживание",
                        purpose: "Банкоматы и терминалы",
                        technology: "БПЦ",
                        details: "Оборудование для снятия наличных, пополнения счетов и других операций самообслуживания клиентов банка."
                    },
                    {
                        name: "Офисное обслуживание",
                        purpose: "POS-системы фронт-офиса",
                        technology: "-",
                        details: "Системы для обслуживания клиентов в отделениях банка, обеспечивающие удобное взаимодействие с клиентами в офисе."
                    }
                ]
            }
        ]
    },
    level2: {
        title: "2. MIDDLEWARE LAYER (MIDDLE OFFICE)",
        description: "Промежуточный слой, отвечающий за безопасность, управление рисками, комплаенс-контроль и интеграцию систем. Обрабатывает сложные операции, требующие многоуровневых проверок и согласований.",
        categories: [
            {
                name: "Безопасность",
                systems: [
                    {
                        name: "Периметровая защита",
                        purpose: "WAF (Web Application Firewall)",
                        technology: "-",
                        details: "Защита веб-приложений от различных видов атак, включая SQL-инъекции, XSS и другие веб-угрозы."
                    },
                    {
                        name: "Периметровая защита",
                        purpose: "NGFW (Next Generation Firewall)",
                        technology: "-",
                        details: "Межсетевой экран нового поколения, обеспечивающий расширенную фильтрацию сетевого трафика и защиту от современных угроз."
                    },
                    {
                        name: "Криптография",
                        purpose: "СКЗИ",
                        technology: "Сертифицированные СКЗИ РБ",
                        details: "Средства криптографической защиты информации, используемые для шифрования каналов связи в соответствии с требованиями Республики Беларусь."
                    },
                    {
                        name: "Обнаружение угроз",
                        purpose: "IDS/IPS",
                        technology: "-",
                        details: "Системы обнаружения и предотвращения вторжений, мониторящие сетевой трафик на предмет подозрительной активности."
                    },
                    {
                        name: "Мониторинг безопасности",
                        purpose: "SIEM",
                        technology: "-",
                        details: "Система централизованного сбора и анализа событий безопасности для выявления потенциальных угроз."
                    }
                ]
            },
            {
                name: "Управление рисками",
                systems: [
                    {
                        name: "Комплаенс",
                        purpose: "AML/CFT системы",
                        technology: "ЦБТ / Собственная",
                        details: "Системы противодействия отмыванию денег и финансированию терроризма, обеспечивающие соблюдение нормативных требований."
                    },
                    {
                        name: "Риск-менеджмент",
                        purpose: "Система управления рисками",
                        technology: "-",
                        details: "Платформа для оценки кредитных, операционных и рыночных рисков банка."
                    },
                    {
                        name: "Контроль",
                        purpose: "Система комплаенс-контроля",
                        technology: "-",
                        details: "Обеспечивает соблюдение регуляторных требований и внутренних политик банка."
                    }
                ]
            },
            {
                name: "Интеграция",
                systems: [
                    {
                        name: "API Gateway",
                        purpose: "Open API Gateway",
                        technology: "-",
                        details: "Шлюз управления API, обеспечивающий маршрутизацию запросов между различными системами банка."
                    },
                    {
                        name: "Интеграционная шина",
                        purpose: "ESB (Enterprise Service Bus)",
                        technology: "-",
                        details: "Платформа для интеграции разнородных систем внутри банка, обеспечивающая единое коммуникационное пространство."
                    },
                    {
                        name: "Межбанковские расчеты",
                        purpose: "Системы МБР",
                        technology: "НБ РБ",
                        details: "Системы для обмена информацией с другими банками через Национальный банк Республики Беларусь."
                    },
                    {
                        name: "Международные платежи",
                        purpose: "SWIFT-коннектор",
                        technology: "SWIFT",
                        details: "Обеспечивает возможность осуществления международных банковских переводов через глобальную сеть SWIFT."
                    }
                ]
            }
        ]
    },
    level3: {
        title: "3. BACKEND LAYER (BACK OFFICE)",
        description: "Операционное ядро банка. Включает АБС (core banking system), платежные системы, автоматизацию процессов, CRM и аналитику. Выполняет обработку транзакций, ведение учета, формирование отчетности.",
        categories: [
            {
                name: "Core Banking",
                systems: [
                    {
                        name: "АБС",
                        purpose: "Автоматизированная банковская система",
                        technology: "Вероятно SC-BANK NT / СТ.БАНК.ИТ",
                        details: "Основное ядро банковских операций, обеспечивающее учет, обработку транзакций и выполнение основных банковских функций."
                    },
                    {
                        name: "Бухгалтерия",
                        purpose: "Модуль бухгалтерского учета",
                        technology: "Часть АБС",
                        details: "Ведение баланса, работа с планом счетов Национального банка Республики Беларусь."
                    },
                    {
                        name: "Кредиты",
                        purpose: "Кредитный модуль",
                        technology: "Часть АБС",
                        details: "Управление кредитными продуктами, обработка заявок, ведение графиков погашения и контроль просроченной задолженности."
                    },
                    {
                        name: "Депозиты",
                        purpose: "Депозитный модуль",
                        technology: "Часть АБС",
                        details: "Управление вкладами и депозитами физических и юридических лиц."
                    },
                    {
                        name: "Валютные операции",
                        purpose: "Модуль валютных операций",
                        technology: "Часть АБС",
                        details: "Выполнение операций по конвертации валют, обеспечение валютного контроля."
                    },
                    {
                        name: "Ценные бумаги",
                        purpose: "Модуль операций с ЦБ",
                        technology: "Часть АБС",
                        details: "Обеспечивает торговлю ценными бумагами и управление портфелем ценных бумаг банка."
                    }
                ]
            },
            {
                name: "Платежные системы",
                systems: [
                    {
                        name: "Процессинг",
                        purpose: "Банковский процессинговый центр (БПЦ)",
                        technology: "ОАО \"БПЦ\"",
                        details: "Обработка карточных транзакций по различным платежным системам: Белкарт, Visa, MasterCard, UnionPay."
                    },
                    {
                        name: "Мгновенные платежи",
                        purpose: "Система мгновенных платежей (СМП)",
                        technology: "НБ РБ / БПЦ",
                        details: "Обеспечивает проведение платежей в режиме реального времени 24/7."
                    },
                    {
                        name: "Интернет-эквайринг",
                        purpose: "PayPro",
                        technology: "БПЦ",
                        details: "Платформа для приема онлайн-платежей от клиентов через интернет."
                    },
                    {
                        name: "Мобильный эквайринг",
                        purpose: "BPC NFC-POS",
                        technology: "БПЦ",
                        details: "Решение для приема бесконтактных платежей через смартфоны с технологией NFC."
                    },
                    {
                        name: "Выставление счетов",
                        purpose: "E-POS",
                        technology: "БПЦ",
                        details: "Система выставления счетов с возможностью оплаты через QR-коды."
                    },
                    {
                        name: "Торговый эквайринг",
                        purpose: "Acquiring Terminal System",
                        technology: "БПЦ",
                        details: "Обработка платежей через POS-терминалы в торговых точках."
                    }
                ]
            },
            {
                name: "Автоматизация процессов",
                systems: [
                    {
                        name: "RPA",
                        purpose: "Blue Prism Intelligent RPA Platform",
                        technology: "Blue Prism / SS&C",
                        details: "Платформа роботизации для автоматизации обработки платежных требований и других рутинных операций."
                    },
                    {
                        name: "ЭДО",
                        purpose: "Система электронного документооборота",
                        technology: "ISIDA",
                        details: "Платформа для внутреннего документооборота без использования бумажных документов."
                    },
                    {
                        name: "Управление очередями",
                        purpose: "Digial-Q",
                        technology: "Сайнс Солюшнс",
                        details: "Система электронной очереди, внедренная во всех отделениях банка."
                    }
                ]
            },
            {
                name: "CRM и управление",
                systems: [
                    {
                        name: "CRM",
                        purpose: "1С-Битрикс",
                        technology: "1С-Битрикс",
                        details: "Система управления клиентской базой с интеграцией с корпоративным сайтом."
                    },
                    {
                        name: "Управление проектами",
                        purpose: "Kaiten",
                        technology: "Kaiten",
                        details: "Kanban-система для управления задачами и проектами внутри банка."
                    },
                    {
                        name: "Веб-платформа",
                        purpose: "Сайт банка",
                        technology: "1С-Битрикс",
                        details: "Корпоративный портал с калькуляторами и интеграцией API."
                    }
                ]
            },
            {
                name: "Аналитика и отчетность",
                systems: [
                    {
                        name: "Хранилище данных",
                        purpose: "КХД (Корпоративное хранилище данных)",
                        technology: "ЦБТ",
                        details: "Центральное хранилище данных для целей аналитики и отчетности."
                    },
                    {
                        name: "Бизнес-аналитика",
                        purpose: "BI-системы",
                        technology: "ЦБТ / Собственная",
                        details: "Системы для формирования отчетов, дашбордов и аналитических срезов."
                    },
                    {
                        name: "Регуляторная отчетность",
                        purpose: "Система отчетности в НБ РБ",
                        technology: "Часть АБС / ЦБТ",
                        details: "Формирование обязательной отчетности для Национального банка Республики Беларусь."
                    },
                    {
                        name: "Управленческая отчетность",
                        purpose: "Management Reporting System",
                        technology: "BI-система",
                        details: "Отчеты, предназначенные для руководства банка."
                    }
                ]
            }
        ]
    },
    level4: {
        title: "4. DATA LAYER",
        description: "Уровень хранения данных. Централизованные базы данных, репозитории документов, архивы.",
        categories: [
            {
                name: "Хранение данных",
                systems: [
                    {
                        name: "СУБД АБС",
                        purpose: "Централизованная база данных",
                        technology: "Oracle / MS SQL Server (предположительно)",
                        details: "Основная база данных для хранения всех банковских данных, связанных с операциями АБС."
                    },
                    {
                        name: "Репозиторий документов",
                        purpose: "Document Storage",
                        technology: "Часть ЭДО ISIDA",
                        details: "Система хранения электронных документов, используемых в системе электронного документооборота."
                    },
                    {
                        name: "Архивы",
                        purpose: "Transaction Archive",
                        technology: "-",
                        details: "Система архивного хранения транзакций для целей аудита и регуляторной отчетности."
                    },
                    {
                        name: "Клиентские данные",
                        purpose: "KYC Database",
                        technology: "Часть АБС",
                        details: "База данных, содержащая информацию о клиентах, анкеты для AML/CFT идентификации."
                    },
                    {
                        name: "Аудит",
                        purpose: "Audit Logs",
                        technology: "SIEM / Часть АБС",
                        details: "Журналы аудита действий пользователей для обеспечения прозрачности и безопасности."
                    }
                ]
            }
        ]
    },
    level5: {
        title: "5. INFRASTRUCTURE LAYER",
        description: "Физическая и виртуальная инфраструктура, обеспечивающая работу всех вышестоящих уровней.",
        categories: [
            {
                name: "Инфраструктура",
                systems: [
                    {
                        name: "Вычисления",
                        purpose: "Серверы приложений",
                        technology: "-",
                        details: "Серверная инфраструктура, на которой размещаются прикладные приложения банка."
                    },
                    {
                        name: "Базы данных",
                        purpose: "СУБД серверы",
                        technology: "Oracle / MS SQL Server",
                        details: "Серверы баз данных, организованные в кластеры для обеспечения отказоустойчивости."
                    },
                    {
                        name: "Сеть",
                        purpose: "Сетевая инфраструктура",
                        technology: "-",
                        details: "Локальная сеть и каналы связи, соединяющие филиалы и головной офис банка."
                    },
                    {
                        name: "Резервирование",
                        purpose: "Системы резервного копирования",
                        technology: "-",
                        details: "Системы резервного копирования и восстановления после аварий (backup и disaster recovery)."
                    },
                    {
                        name: "Мониторинг",
                        purpose: "Системы мониторинга инфраструктуры",
                        technology: "-",
                        details: "Платформы для контроля работоспособности серверов и сервисов банка."
                    }
                ]
            }
        ]
    },
    emerging: {
        title: "ИННОВАЦИОННЫЕ ТЕХНОЛОГИИ",
        description: "Инновационные технологии, которые пронизывают несколько уровней архитектуры: блокчейн, AI/ML, цифровые активы.",
        categories: [
            {
                name: "Emerging Tech",
                systems: [
                    {
                        name: "Blockchain",
                        purpose: "Реестр банковских гарантий",
                        technology: "Совместный проект банков РБ",
                        details: "Блокчейн-платформа для выпуска и управления банковскими гарантиями, запущенная в 2019 году."
                    },
                    {
                        name: "Digital Assets",
                        purpose: "FINSTORE",
                        technology: "Банк БелВЭБ (партнерство)",
                        details: "Платформа для выпуска и торговли токенами, в которой участвует банк Дабрабыт."
                    },
                    {
                        name: "Искусственный интеллект",
                        purpose: "AI/ML Platform",
                        technology: "ЦБТ - Центр ИИ",
                        details: "Решения на базе искусственного интеллекта и машинного обучения, находящиеся в стадии внедрения."
                    },
                    {
                        name: "Видеоидентификация",
                        purpose: "Video KYC System",
                        technology: "-",
                        details: "Система дистанционной идентификации клиентов с использованием биометрических данных."
                    }
                ]
            }
        ]
    },
    auxiliary: {
        title: "ВСПОМОГАТЕЛЬНЫЕ СЕРВИСЫ",
        description: "Дополнительные услуги и сервисы, предоставляемые банком клиентам.",
        categories: [
            {
                name: "Дополнительные услуги",
                systems: [
                    {
                        name: "Бизнес-сервис",
                        purpose: "\"Бизнес-старт\"",
                        technology: "Собственная разработка",
                        details: "Сервис регистрации бизнеса, предоставляемый банком для удобства предпринимателей."
                    },
                    {
                        name: "Документы",
                        purpose: "Библиотека шаблонов",
                        technology: "Собственная разработка",
                        details: "Бесплатные шаблоны деловых документов для малого и среднего бизнеса."
                    },
                    {
                        name: "Мониторинг",
                        purpose: "Сервис \"Control\"",
                        technology: "Собственная разработка",
                        details: "Сервис для контроля операций и мониторинга финансовой активности."
                    },
                    {
                        name: "ПВТ-пакет",
                        purpose: "\"This is IT\"",
                        technology: "Собственная разработка",
                        details: "Специальный пакет услуг для резидентов Парка высоких технологий и технопарков."
                    }
                ]
            }
        ]
    },
    architecture: {
        title: "Описание архитектуры",
        description: "Пояснения к архитектуре информационных систем банка Дабрабыт",
        content: `
            <div class="architecture-description">
                <h3>Уровень 1 (Presentation/Front Office)</h3>
                <p>Канал взаимодействия с клиентами через различные устройства и интерфейсы. Обеспечивает ввод данных, инициацию транзакций, получение информации.</p>
                
                <h3>Уровень 2 (Middleware/Middle Office)</h3>
                <p>Промежуточный слой, отвечающий за безопасность, управление рисками, комплаенс-контроль и интеграцию систем. Обрабатывает сложные операции, требующие многоуровневых проверок и согласований.</p>
                
                <h3>Уровень 3 (Backend/Back Office)</h3>
                <p>Операционное ядро банка. Включает АБС (core banking system), платежные системы, автоматизацию процессов, CRM и аналитику. Выполняет обработку транзакций, ведение учета, формирование отчетности.</p>
                
                <h3>Уровень 4 (Data Layer)</h3>
                <p>Уровень хранения данных. Централизованные базы данных, репозитории документов, архивы.</p>
                
                <h3>Уровень 5 (Infrastructure Layer)</h3>
                <p>Физическая и виртуальная инфраструктура, обеспечивающая работу всех вышестоящих уровней.</p>
                
                <h3>Инновационные технологии</h3>
                <p>Cross-cutting concerns, которые пронизывают несколько уровней архитектуры: блокчейн, AI/ML, цифровые активы.</p>
                
                <p>Данная архитектура соответствует современным трендам построения банковских информационных систем с использованием многослойной (layered) модели, API-first подхода и микросервисной архитектуры.</p>
            </div>
            
            <div class="references">
                <h3>Ссылки и источники:</h3>
                <div class="reference-item">[1] https://bankdabrabyt.by/dist/sistema_internet_bank/</div>
                <div class="reference-item">[2] https://bankdabrabyt.by/sistema-internet-bank-doc/</div>
                <div class="reference-item">[3] https://primepress.by/news/finansi/bank_dabrabyt_obnovil_mobilnoe_prilozhenie_2025-52926/</div>
                <div class="reference-item">[4] https://bankdabrabyt.by/personal/novij_mobil_nij_bank_dabrabyt_online/</div>
                <div class="reference-item">[5] https://bankdabrabyt.by/dist/mobil_nij_bank_mmbiznes_mobajl/</div>
                <div class="reference-item">[6] https://bankdabrabyt.by/open-api-dlya-yuridicheskikh-lits/</div>
                <div class="reference-item">[7] https://banks.of.by/misc.php?mode=bank_api</div>
                <div class="reference-item">[8] https://minsk.careerist.ru/vakansii/spetsialist-po-informatsionnoy-bezopasnosti-bank-dabrabyt-81300414.html</div>
                <div class="reference-item">[9] https://bankdabrabyt.by/about/news/novosti_banka/sotrudniki-banka-dabrabyt-poluchili-sertifikaty-mezhdunarodnoy-komplaens-assotsiatsii-ica/</div>
                <div class="reference-item">[10] https://1prof.by/news/ekonomika-i-biznes/detali-luchshe-utochnyat-kakie-mezhdunarodnye-perevody-sejchas-rabotayut-v-belorusskih-bankah/</div>
                <div class="reference-item">[11] https://bankdabrabyt.by/personal/trans/mezhdunarodnie_bankovskie_perevodi/</div>
                <div class="reference-item">[12] https://elib.bsu.by/bitstream/123456789/216655/1/165-168.pdf</div>
                <div class="reference-item">[13] http://edoc.bseu.by:8080/bitstream/edoc/5838/2/Golenda L. Rynok ABS.pdf</div>
                <div class="reference-item">[14] https://bii.by/docs/181852</div>
                <div class="reference-item">[15] https://www.mpos.by/dabrabyt/</div>
                <div class="reference-item">[16] https://npc.by</div>
                <div class="reference-item">[17] https://bankdabrabyt.by/mgnovennye-platezhi/</div>
                <div class="reference-item">[18] https://bankdabrabyt.by/personal/trans/sistema-mgnovennykh-platezhey/</div>
                <div class="reference-item">[19] https://myfin.by/bank/dabrabyt/ekvajring/torgovyj</div>
                <div class="reference-item">[20] https://www.tadviser.ru/index.php/Проект:Банк_%D0%94%D0%B0%D0%B1%D1%80%D0%B0%D0%B1%D1%8B%D1%82_(Blue_Prism_Intelligent_RPA_Platform)</div>
                <div class="reference-item">[21] https://www.tadviser.ru/index.php/Компания:Blue_Prism</div>
                <div class="reference-item">[22] https://www.isida.by/systems/</div>
                <div class="reference-item">[23] https://delo.by/articles/news/business/pervyy_belorusskiy_bank_polnostyu_pereshel_na_vnutrenniy_elektronnyy_dokumentooborot/</div>
                <div class="reference-item">[24] https://scs.by/projects/finansovo-kreditnye-organizatsii/vnedrenie-sistemy-upravleniya-elektronnoy-ocheredyu-digial-q/</div>
                <div class="reference-item">[25] https://www.1c-bitrix.by/products/cms/projects/8837167/</div>
                <div class="reference-item">[26] https://kaiten.ru/blog/case-bank-dabrabyt/</div>
                <div class="reference-item">[27] https://www.cbt.by</div>
                <div class="reference-item">[28] https://www.nbrb.by/legislation/accountingreporting</div>
                <div class="reference-item">[29] https://www.cbt.by/products/</div>
                <div class="reference-item">[30] https://bankdabrabyt.by/about/news/novosti_banka/vypushchena-pervaya-bankovskaya-garantiya-s-uchastiem-oao-bank-moskva-minsk-po-tekhnologii-blokcheyn/</div>
                <div class="reference-item">[31] https://findirector.by/news/tri-belorusskikh-banka-obedinyayut-usiliya-dlya-razvitiya-tsifrovykh-instrumentov-finansovogo-rynka/</div>
                <div class="reference-item">[32] https://primepress.by/news/finansi/bank_dabrabyt_i_bsb_bank_budut_sotrudnichat_s_finstore_v_prodvizhenii_tsifrovykh_instrumentov_finans-18394/</div>
                <div class="reference-item">[33] https://myfin.by/article/afisha/kak-lidery-rynka-osvaivaut-ai-trend-uze-segodnya-rezume-by-data-conf-2025-40884</div>
                <div class="reference-item">[34] https://ru.linkedin.com/posts/cbt-ojs_%D0%B8%D1%81%D0%BA%D1%83%D1%81%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D1%8B%D0%B9-%D0%B8%D0%BD%D1%82%D0%B5%D0%BB%D0%BB%D0%B5%D0%BA%D1%82-%D0%BF%D1%80%D0%BE%D0%B4%D0%BE%D0%BB%D0%B6%D0%B0%D0%B5%D1%82-%D0%BC%D0%B5%D0%BD%D1%8F%D1%82%D1%8C-activity-7391120731759218688-Qk9W</div>
                <div class="reference-item">[35] https://bankdabrabyt.by/about/news/novosti_banka/bank-dabrabyt-predstavit-sistemu-videoidentifikatsii-klientov-s-ispolzovaniem-biometricheskikh-danny/</div>
                <div class="reference-item">[36] https://bankdabrabyt.by</div>
                <div class="reference-item">[37] https://bankdabrabyt.by/about/news/novosti_banka/bank-dabrabyt-zapustil-besplatnyy-servis-s-shablonami-delovykh-dokumentov-dlya-malogo-biznesa/</div>
                <div class="reference-item">[38] https://bankdabrabyt.by/raschetny-schet-IT/</div>
            </div>
        `
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // Темная тема
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    
    // Проверяем сохраненное состояние темы
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-theme');
        darkModeToggle.textContent = '☀️';
    }
    
    darkModeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-theme');
        
        if (body.classList.contains('dark-theme')) {
            localStorage.setItem('darkMode', 'enabled');
            darkModeToggle.textContent = '☀️';
        } else {
            localStorage.setItem('darkMode', 'disabled');
            darkModeToggle.textContent = '🌙';
        }
    });
    
    // Навигация
    const menuLinks = document.querySelectorAll('.sidebar-menu a');
    const contentDiv = document.getElementById('content');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Обновляем активные элементы меню
            menuLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Загружаем содержимое страницы
            const pageId = this.getAttribute('data-page');
            loadPageContent(pageId);
        });
    });
    
    // Загрузка начальной страницы
    loadPageContent('home');
});

function loadPageContent(pageId) {
    // Скрываем все страницы
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Если страница уже существует, просто показываем её
    const existingPage = document.getElementById(`page-${pageId}`);
    if (existingPage) {
        existingPage.classList.add('active');
        return;
    }
    
    // Создаем новую страницу
    const newPage = document.createElement('div');
    newPage.id = `page-${pageId}`;
    newPage.className = 'page active';
    
    // Генерируем содержимое в зависимости от типа страницы
    if (['level1', 'level2', 'level3', 'level4', 'level5', 'emerging', 'auxiliary'].includes(pageId)) {
        newPage.innerHTML = generateLevelPage(dabrabytArchitecture[pageId]);
    } else if (pageId === 'architecture') {
        newPage.innerHTML = generateArchitecturePage(dabrabytArchitecture[pageId]);
    } else {
        // Для остальных страниц (например, home) ничего не делаем, т.к. она уже есть
        return;
    }
    
    // Добавляем новую страницу в контент
    document.getElementById('content').appendChild(newPage);
}

function generateLevelPage(levelData) {
    let html = `
        <header>
            <h1>${levelData.title}</h1>
            <div class="theme-toggle">
                <button id="darkModeToggle">🌙</button>
            </div>
        </header>
        
        <section class="intro">
            <p>${levelData.description}</p>
        </section>
    `;
    
    levelData.categories.forEach(category => {
        html += `
            <div class="level-section">
                <h2 class="level-title">${category.name}</h2>
        `;
        
        category.systems.forEach(system => {
            html += `
                <div class="category-section">
                    <h3>${system.name}</h3>
                    <p><strong>Назначение:</strong> ${system.purpose}</p>
                    <p><strong>Технология:</strong> ${system.technology}</p>
                    <p><strong>Описание:</strong> ${system.details}</p>
                </div>
            `;
        });
        
        html += `</div>`;
    });
    
    return html;
}

function generateArchitecturePage(archData) {
    return `
        <header>
            <h1>${archData.title}</h1>
            <div class="theme-toggle">
                <button id="darkModeToggle">🌙</button>
            </div>
        </header>
        
        <section class="intro">
            <p>${archData.description}</p>
            ${archData.content}
        </section>
    `;
}

// Обработчик темной темы для новых элементов
document.addEventListener('click', function(e) {
    if (e.target.id === 'darkModeToggle' && !e.target.hasAttribute('data-initialized')) {
        e.target.setAttribute('data-initialized', 'true');
        
        const body = document.body;
        const darkModeToggle = e.target;
        
        body.classList.toggle('dark-theme');
        
        if (body.classList.contains('dark-theme')) {
            localStorage.setItem('darkMode', 'enabled');
            darkModeToggle.textContent = '☀️';
        } else {
            localStorage.setItem('darkMode', 'disabled');
            darkModeToggle.textContent = '🌙';
        }
    }
});