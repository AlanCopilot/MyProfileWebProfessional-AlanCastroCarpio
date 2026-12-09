/* ==========================================================================
   DICCIONARIO BILINGÜE COMPLETO (ESPAÑOL POR DEFECTO / ENGLISH)
   ========================================================================== */
const LANG_STORAGE_KEY = 'acc_portfolio_lang';
let currentLang = localStorage.getItem(LANG_STORAGE_KEY) === 'en' ? 'en' : 'es';
let activeVaultNodeKey = 'prod';

const I18N = {
    es: {
        langBtnPrefix: 'Idioma:',
        langCode: 'ES',
        themeDark: 'Oscuro',
        themeLight: 'Claro',
        themeSystem: 'Sistema',
        exportPdf: 'Exportar PDF',
        navInicio: '// Inicio',
        navEducacion: '// Educación',
        navExperiencia: '// Trayectoria',
        navCerts: '// CertVault',
        navStack: '// Stack',
        heroRoleKicker: 'Ingeniero en Ciberresiliencia & Infraestructura Cloud',
        heroSubtitle: 'Ingeniero en Sistemas Computacionales | Especialista en <span class="accent-cyan text-cyan-300 font-semibold">Ciberresiliencia</span>, <span class="accent-purple text-purple-300 font-semibold">Cyber Vault</span> & <span class="accent-blue text-blue-300 font-semibold">Cloud (AWS)</span>',
        heroBio: 'Especialista en operación, despliegue y actualización de infraestructura de <strong class="hud-text-main text-white">Bóveda Cibernética</strong> (Dell PowerProtect Cyber Recovery, Data Domain, CyberSense) en entornos de misión crítica para <strong class="accent-rose text-rose-400">Banorte</strong>, administración de servidores Linux productivos y arquitectura Cloud en <strong class="accent-blue text-blue-400">AWS</strong>.',
        heroLocation: 'Ciudad de México, México',
        waHref: 'https://wa.me/525640028880?text=Hola%20Ing.%20Alan%20Castro%2C%20revis%C3%A9%20tu%20portafolio%20profesional%20y%20me%20gustar%C3%ADa%20contactarte%20respecto%20a%20una%20oportunidad%20%2F%20proyecto%20en%20infraestructura%2C%20cloud%20o%20ciberresiliencia.',
        statCerts: 'Certificados',
        statInst: 'Emisores',
        statExp: 'Años Exp.',
        vaultNodes: {
            prod: '<strong class="accent-blue text-blue-300">[1] Entorno Productivo & Backup:</strong> Replicación controlada desde servidores críticos y Dell NetWorker hacia la zona de aislamiento.',
            airgap: '<strong class="accent-cyan text-cyan-300">[2] Aislamiento Air-Gap Automatizado:</strong> Apertura y cierre programado de enlace físico/lógico para impedir propagación de ransomware.',
            vault: '<strong class="accent-purple text-purple-300">[3] Cyber Recovery Vault & Data Domain:</strong> Almacenamiento inmutable (Retention Lock) con copias limpias verificadas.',
            cybersense: '<strong class="accent-rose text-rose-300">[4] Analítica Forense CyberSense:</strong> Inspección profunda mediante Machine Learning para detectar corrupción de archivos o cifrado malicioso.'
        },
        heroBtnDiplomas: '<i class="fa-solid fa-award mr-1.5 accent-cyan text-cyan-400"></i>Ver Diplomas',
        heroBtnExp: 'Experiencia',
        eduKicker: '01 // FORMACIÓN ACADÉMICA',
        eduHeading: 'Trayectoria Universitaria',
        eduSubheading: 'Base de Ingeniería & Especialización',
        eduGradBadge: '2026 • Egresado',
        eduDegreeTitle: 'Licenciatura en Ingeniería en Sistemas Computacionales',
        eduDesc: 'Formación integral en arquitectura de computadoras, redes de datos, sistemas operativos Linux/Windows, ingeniería de software, bases de datos relacionales y seguridad informática. <span class="accent-pink text-pink-300 font-mono text-xs font-semibold">(Cédula Profesional en proceso)</span>.',
        eduTag1: 'Sistemas Distribuidos',
        eduTag2: 'Redes & Seguridad',
        eduTag3: 'Ingeniería de Software',
        expKicker: '02 // EXPERIENCIA PROFESIONAL',
        expHeading: 'Trayectoria Laboral',
        expSubheading: 'Infraestructura Crítica, Cloud & Ciberresiliencia',
        job1BadgeNow: 'ACTUALIDAD',
        job1BadgeSector: 'Sector Financiero & Banca (Banorte)',
        job1Title: 'Ingeniero de Operaciones / Especialista en Ciberresiliencia y Respaldos',
        job1Dates: 'Marzo 2026 – Presente',
        job1Card1Title: '<i class="fa-solid fa-vault"></i> Cyber Vault Banorte',
        job1Card1Desc: 'Operación, administración y monitoreo continuo de la Bóveda Cibernética (Cyber Vault) protegiendo activos críticos e infraestructura financiera de <strong>Banorte</strong>.',
        job1Card2Title: '<i class="fa-solid fa-arrows-rotate"></i> Actualizaciones & Upgrades',
        job1Card2Desc: 'Ejecución de actualizaciones tecnológicas, parches y mantenimiento evolutivo en <strong>Dell PowerProtect Cyber Recovery</strong>, <strong>Data Domain</strong> y analítica forense <strong>CyberSense</strong>.',
        job1Card3Title: '<i class="fa-solid fa-server"></i> Hardware Data Center & Rack',
        job1Card3Desc: 'Instalación física, reemplazo, montaje en rack y puesta en marcha de sistemas de almacenamiento <strong>Data Domain</strong>, aislamiento Air-Gap y respaldos con <strong>Dell NetWorker</strong>.',
        job1Card4Title: '<i class="fa-brands fa-aws"></i> Certificación Cloud AWS',
        job1Card4Desc: 'Acreditación oficial en servicios y arquitectura nube de Amazon Web Services, fortaleciendo estrategias híbridas de recuperación ante desastres y seguridad.',
        job2BadgeDur: '1 AÑO 6 MESES',
        job2BadgeArea: 'Infraestructura • Redes • QA • Soporte',
        job2Title: 'Ingeniero de Infraestructura, Redes, QA y Soporte Técnico',
        job2Dates: 'Septiembre 2024 – Marzo 2026',
        job2Card1Title: 'Cloud AWS & Servidores Linux',
        job2Card1List: `
            <li>Administración de servidores Linux en producción (Ubuntu, RHEL/CentOS, Linux Mint) y virtualización VMware.</li>
            <li>Despliegue y gestión de recursos AWS: <strong>EC2, S3, IAM y Route 53</strong>.</li>
            <li>Orquestación de contenedores con <strong>Docker y Docker Compose</strong> y automatización con scripting Bash / Ansible.</li>
        `,
        job2Card2Title: 'Redes, Seguridad & Monitoreo',
        job2Card2List: `
            <li>Configuración de VPN empresarial (<strong>FortiClient, Cisco AnyConnect</strong>) y reglas de firewall.</li>
            <li>Implementación de switches, Access Points y cableado estructurado Ethernet.</li>
            <li>Monitoreo continuo de métricas y logs con <strong>Grafana y Zabbix</strong>.</li>
        `,
        job2Card3Title: 'QA / Aseguramiento de Calidad',
        job2Card3List: `
            <li>Pruebas funcionales, de carga y rendimiento mediante <strong>Apache JMeter</strong>.</li>
            <li>Validación de APIs con <strong>Postman</strong>, documentación técnica y seguimiento de hallazgos.</li>
        `,
        job2Card4Title: 'Soporte Técnico Especializado',
        job2Card4List: `
            <li>Resolución de 10 a 20 tickets semanales en ambientes Windows y Linux.</li>
            <li>Mantenimiento preventivo/correctivo y gestión de Google Workspace.</li>
        `,
        certKicker: '03 // BÓVEDA DIGITAL DE CREDENCIALES',
        certHeading: 'CertVault & <span class="text-gradient-spectrum">Certificaciones</span>',
        certSubheading: 'Haz clic en cualquier recuadro para ampliar los detalles completos y verificación del certificado dentro de esta misma página.',
        filterAll: 'Todas (3)',
        filterCloud: 'Cloud & AWS',
        filterDev: 'Programación',
        filterAgile: 'Metodologías Ágiles',
        certSearchPlaceholder: 'Buscar AWS, Huawei, Scrum...',
        certViewBtn: 'Ver diploma',
        certEmptyTitle: 'No se encontraron certificados con ese criterio',
        certEmptySub: 'Intenta con otro término de búsqueda o limpia los filtros.',
        modalDateLabel: 'Fecha / Vigencia',
        modalCredLabel: 'ID / Código de Credencial',
        modalPrevBtn: 'Anterior',
        modalNextBtn: 'Siguiente',
        modalCloseBtn: 'Cerrar Vista',
        modalVerifiedBadge: 'CREDENCIAL OFICIAL VERIFICADA',
        stackKicker: '04 // ARSENAL TÉCNICO',
        stackHeading: 'Stack Tecnológico & Competencias',
        stackCat1: 'Ciberresiliencia & Backup',
        stackCat2: 'Cloud & Contenedores',
        stackCat3: 'Sistemas & Automatización',
        stackCat4: 'Redes, Seguridad & Monitoreo',
        stackCat5: 'Código, Bases de Datos & QA',
        stackCat6: 'Idiomas',
        langEsLabel: 'ESPAÑOL',
        langEsLevel: 'NATIVO (100%)',
        langEnLabel: 'INGLÉS TÉCNICO / PROFESIONAL',
        langEnLevel: 'LECTURA 80% • ORAL 75%',
        footerRoleText: 'ALAN CASTRO CARPIO • Ingeniero en Sistemas Computacionales',
        footerCityText: '🇲🇽 Ciudad de México',
        toastPhoneCopied: 'Teléfono 5640028880 copiado',
        toastEmailCopied: 'Correo alancarpio496@gmail.com copiado',
        toastDiscordCopied: 'Usuario de Discord copiado al portapapeles',
        toastCredCopied: 'ID de credencial copiado al portapapeles',
        toastThemeDark: 'Tema Oscuro activado',
        toastThemeLight: 'Tema Claro Cyber-Contrast activado',
        toastThemeSystem: (mode) => `Tema del Sistema (${mode === 'dark' ? 'Oscuro' : 'Claro'})`,
        toastLangChanged: 'Idioma cambiado a Español (ES)',
        certs: [
            {
                id: 'aws-cp-2026',
                title: 'AWS Certified Cloud Practitioner',
                issuer: 'Amazon Web Services (AWS)',
                category: 'Cloud',
                categoryLabel: 'Cloud & AWS',
                date: 'Nov 20, 2026 – Nov 20, 2029',
                credId: '3a16f52e2e6d4773b2ba20e97574873f',
                accent: 'cyan',
                iconClass: 'fa-brands fa-aws',
                description: 'Certificación oficial de Amazon Web Services que valida conocimientos integrales en arquitectura Cloud, seguridad y cumplimiento (IAM), facturación, redes y despliegue de servicios core en AWS.'
            },
            {
                id: 'huawei-python-2021',
                title: 'Python Programming Basic',
                issuer: 'Huawei Enterprise Business Group (Talent Online)',
                category: 'Desarrollo',
                categoryLabel: 'Programación',
                date: 'Noviembre 9, 2021',
                credId: 'EBG2020NCHW1100108MOOC202111091121',
                accent: 'rose',
                iconClass: 'fa-brands fa-python',
                description: 'Certificado oficial de Huawei Talent Online que acredita fundamentos sólidos de programación en Python, estructuras de datos, lógica algorítmica y automatización.'
            },
            {
                id: 'scrum-sfc-2021',
                title: 'Scrum Fundamentals Certified (SFC™)',
                issuer: 'SCRUMstudy / VMEdu, Inc.',
                category: 'Metodologías',
                categoryLabel: 'Metodologías Ágiles',
                date: 'Octubre 21, 2021',
                credId: '879189',
                accent: 'purple',
                iconClass: 'fa-solid fa-diagram-project',
                description: 'Certificación internacional en marcos de trabajo ágiles Scrum, gestión iterativa de proyectos, roles, artefactos y entrega continua de valor.'
            }
        ]
    },
    en: {
        langBtnPrefix: 'Language:',
        langCode: 'EN',
        themeDark: 'Dark',
        themeLight: 'Light',
        themeSystem: 'System',
        exportPdf: 'Export PDF',
        navInicio: '// Home',
        navEducacion: '// Education',
        navExperiencia: '// Career',
        navCerts: '// CertVault',
        navStack: '// Stack',
        heroRoleKicker: 'Cyber Resilience & Cloud Infrastructure Engineer',
        heroSubtitle: 'Computer Systems Engineer | Specialist in <span class="accent-cyan text-cyan-300 font-semibold">Cyber Resilience</span>, <span class="accent-purple text-purple-300 font-semibold">Cyber Vault</span> & <span class="accent-blue text-blue-300 font-semibold">AWS Cloud</span>',
        heroBio: 'Specialist in operation, deployment, and upgrading of <strong class="hud-text-main text-white">Cyber Vault</strong> infrastructure (Dell PowerProtect Cyber Recovery, Data Domain, CyberSense) within mission-critical banking environments for <strong class="accent-rose text-rose-400">Banorte</strong>, production Linux server administration, and <strong class="accent-blue text-blue-400">AWS</strong> cloud architecture.',
        heroLocation: 'Mexico City, Mexico',
        waHref: 'https://wa.me/525640028880?text=Hi%20Eng.%20Alan%20Castro%2C%20I%20reviewed%20your%20professional%20portfolio%20and%20would%20like%20to%20connect%20regarding%20an%20opportunity%20or%20project%20in%20infrastructure%2C%20cloud%2C%20or%20cyber%20resilience.',
        statCerts: 'Certificates',
        statInst: 'Issuers',
        statExp: 'Years Exp.',
        vaultNodes: {
            prod: '<strong class="accent-blue text-blue-300">[1] Production & Backup Environment:</strong> Controlled replication from mission-critical servers and Dell NetWorker toward the isolation zone.',
            airgap: '<strong class="accent-cyan text-cyan-300">[2] Automated Air-Gap Isolation:</strong> Scheduled physical/logical link opening and locking to prevent lateral ransomware propagation.',
            vault: '<strong class="accent-purple text-purple-300">[3] Cyber Recovery Vault & Data Domain:</strong> Immutable storage (Retention Lock) safeguarding verified clean recovery copies.',
            cybersense: '<strong class="accent-rose text-rose-300">[4] CyberSense Forensic Analytics:</strong> Deep Machine Learning inspection detecting file corruption, entropy anomalies, or malicious encryption.'
        },
        heroBtnDiplomas: '<i class="fa-solid fa-award mr-1.5 accent-cyan text-cyan-400"></i>View Diplomas',
        heroBtnExp: 'Experience',
        eduKicker: '01 // ACADEMIC BACKGROUND',
        eduHeading: 'University Education',
        eduSubheading: 'Engineering Foundation & Specialization',
        eduGradBadge: '2026 • Graduate',
        eduDegreeTitle: 'B.Sc. in Computer Systems Engineering',
        eduDesc: 'Comprehensive engineering training in computer architecture, data networks, Linux/Windows operating systems, software engineering, relational databases, and information security. <span class="accent-pink text-pink-300 font-mono text-xs font-semibold">(Professional License in progress)</span>.',
        eduTag1: 'Distributed Systems',
        eduTag2: 'Networks & Security',
        eduTag3: 'Software Engineering',
        expKicker: '02 // PROFESSIONAL EXPERIENCE',
        expHeading: 'Career Timeline',
        expSubheading: 'Critical Infrastructure, Cloud & Cyber Resilience',
        job1BadgeNow: 'CURRENT ROLE',
        job1BadgeSector: 'Financial & Banking Sector (Banorte)',
        job1Title: 'Operations Engineer / Cyber Resilience & Enterprise Backup Specialist',
        job1Dates: 'March 2026 – Present',
        job1Card1Title: '<i class="fa-solid fa-vault"></i> Banorte Cyber Vault',
        job1Card1Desc: 'End-to-end operation, administration, and continuous monitoring of the Cyber Vault safeguarding mission-critical financial assets for <strong>Banorte</strong>.',
        job1Card2Title: '<i class="fa-solid fa-arrows-rotate"></i> Upgrades & Lifecycle',
        job1Card2Desc: 'Execution of technological upgrades, security patching, and evolutionary maintenance across <strong>Dell PowerProtect Cyber Recovery</strong>, <strong>Data Domain</strong>, and <strong>CyberSense</strong>.',
        job1Card3Title: '<i class="fa-solid fa-server"></i> Data Center Hardware & Rack',
        job1Card3Desc: 'Physical installation, hardware replacement, rack mounting, and commissioning of <strong>Data Domain</strong> storage appliances, Air-Gap isolation, and <strong>Dell NetWorker</strong> backups.',
        job1Card4Title: '<i class="fa-brands fa-aws"></i> AWS Cloud Certified',
        job1Card4Desc: 'Official certification in Amazon Web Services cloud architecture and core services, strengthening hybrid disaster recovery and security strategies.',
        job2BadgeDur: '1 YEAR 6 MONTHS',
        job2BadgeArea: 'Infrastructure • Networking • QA • Support',
        job2Title: 'Infrastructure, Network, QA & Technical Support Engineer',
        job2Dates: 'September 2024 – March 2026',
        job2Card1Title: 'AWS Cloud & Linux Servers',
        job2Card1List: `
            <li>Administration of production Linux servers (Ubuntu, RHEL/CentOS, Linux Mint) and VMware virtualization.</li>
            <li>Deployment and management of AWS resources: <strong>EC2, S3, IAM, and Route 53</strong>.</li>
            <li>Container orchestration with <strong>Docker & Docker Compose</strong> and automation via Bash / Ansible scripting.</li>
        `,
        job2Card2Title: 'Networking, Security & Monitoring',
        job2Card2List: `
            <li>Enterprise VPN configuration (<strong>FortiClient, Cisco AnyConnect</strong>) and firewall policy administration.</li>
            <li>Deployment of network switches, Access Points, and structured Ethernet cabling.</li>
            <li>Continuous metrics and log observability with <strong>Grafana and Zabbix</strong>.</li>
        `,
        job2Card3Title: 'QA / Quality Assurance',
        job2Card3List: `
            <li>Functional, load, and performance testing using <strong>Apache JMeter</strong>.</li>
            <li>API validation with <strong>Postman</strong>, technical documentation, and defect tracking.</li>
        `,
        job2Card4Title: 'Specialized Technical Support',
        job2Card4List: `
            <li>Resolution of 10 to 20 weekly tickets across Windows and Linux environments.</li>
            <li>Preventive/corrective hardware maintenance and Google Workspace administration.</li>
        `,
        certKicker: '03 // DIGITAL CREDENTIAL VAULT',
        certHeading: 'CertVault & <span class="text-gradient-spectrum">Certifications</span>',
        certSubheading: 'Click any card to inspect full credential metadata and verification details inside this page.',
        filterAll: 'All (3)',
        filterCloud: 'Cloud & AWS',
        filterDev: 'Programming',
        filterAgile: 'Agile Methodologies',
        certSearchPlaceholder: 'Search AWS, Huawei, Scrum...',
        certViewBtn: 'View diploma',
        certEmptyTitle: 'No certificates matched your search',
        certEmptySub: 'Try another keyword or reset the active filters.',
        modalDateLabel: 'Issue / Validity Date',
        modalCredLabel: 'Credential ID / Verification Code',
        modalPrevBtn: 'Previous',
        modalNextBtn: 'Next',
        modalCloseBtn: 'Close View',
        modalVerifiedBadge: 'VERIFIED OFFICIAL CREDENTIAL',
        stackKicker: '04 // TECHNICAL ARSENAL',
        stackHeading: 'Tech Stack & Core Competencies',
        stackCat1: 'Cyber Resilience & Backup',
        stackCat2: 'Cloud & Containers',
        stackCat3: 'Systems & Automation',
        stackCat4: 'Networking, Security & Monitoring',
        stackCat5: 'Code, Databases & QA',
        stackCat6: 'Languages',
        langEsLabel: 'SPANISH',
        langEsLevel: 'NATIVE (100%)',
        langEnLabel: 'TECHNICAL / PROFESSIONAL ENGLISH',
        langEnLevel: 'READING 80% • SPEAKING 75%',
        footerRoleText: 'ALAN CASTRO CARPIO • Computer Systems Engineer',
        footerCityText: '🇲🇽 Mexico City, Mexico',
        toastPhoneCopied: 'Phone number 5640028880 copied',
        toastEmailCopied: 'Email alancarpio496@gmail.com copied',
        toastDiscordCopied: 'Discord username copied to clipboard',
        toastCredCopied: 'Credential ID copied to clipboard',
        toastThemeDark: 'Dark Theme enabled',
        toastThemeLight: 'Light Cyber-Contrast Theme enabled',
        toastThemeSystem: (mode) => `System Theme (${mode === 'dark' ? 'Dark' : 'Light'})`,
        toastLangChanged: 'Language switched to English (EN)',
        certs: [
            {
                id: 'aws-cp-2026',
                title: 'AWS Certified Cloud Practitioner',
                issuer: 'Amazon Web Services (AWS)',
                category: 'Cloud',
                categoryLabel: 'Cloud & AWS',
                date: 'Nov 20, 2026 – Nov 20, 2029',
                credId: '3a16f52e2e6d4773b2ba20e97574873f',
                accent: 'cyan',
                iconClass: 'fa-brands fa-aws',
                description: 'Official Amazon Web Services certification validating comprehensive knowledge of Cloud architecture, IAM security and compliance, billing, networking, and core AWS service deployment.'
            },
            {
                id: 'huawei-python-2021',
                title: 'Python Programming Basic',
                issuer: 'Huawei Enterprise Business Group (Talent Online)',
                category: 'Desarrollo',
                categoryLabel: 'Programming',
                date: 'November 9, 2021',
                credId: 'EBG2020NCHW1100108MOOC202111091121',
                accent: 'rose',
                iconClass: 'fa-brands fa-python',
                description: 'Official Huawei Talent Online certificate accrediting solid foundations in Python programming, data structures, algorithmic logic, and task automation.'
            },
            {
                id: 'scrum-sfc-2021',
                title: 'Scrum Fundamentals Certified (SFC™)',
                issuer: 'SCRUMstudy / VMEdu, Inc.',
                category: 'Metodologías',
                categoryLabel: 'Agile Methodologies',
                date: 'October 21, 2021',
                credId: '879189',
                accent: 'purple',
                iconClass: 'fa-solid fa-diagram-project',
                description: 'International certification in Agile Scrum frameworks, iterative project delivery, Scrum roles, artifacts, and continuous value creation.'
            }
        ]
    }
};

/* ==========================================================================
   CONTROL DEL MENÚ DESPLEGABLE DE IDIOMAS
   ========================================================================== */
function toggleLangDropdown(e) {
    if (e) e.stopPropagation();
    const menu = document.getElementById('langDropdownMenu');
    const btn = document.getElementById('langDropdownBtn');
    const chevron = document.getElementById('langChevron');
    const isHidden = menu.classList.contains('hidden');

    if (isHidden) {
        menu.classList.remove('hidden');
        btn.setAttribute('aria-expanded', 'true');
        if (chevron) chevron.style.transform = 'rotate(180deg)';
    } else {
        closeLangDropdown();
    }
}

function closeLangDropdown() {
    const menu = document.getElementById('langDropdownMenu');
    const btn = document.getElementById('langDropdownBtn');
    const chevron = document.getElementById('langChevron');
    if (menu) menu.classList.add('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (chevron) chevron.style.transform = 'rotate(0deg)';
}

function updateLangDropdownOptionsUI(lang) {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    document.querySelectorAll('.lang-option').forEach(opt => {
        const code = opt.getAttribute('data-lang-option');
        const check = opt.querySelector('.lang-check');
        const isSelected = code === lang;

        if (isSelected) {
            opt.setAttribute('aria-selected', 'true');
            opt.className = isLight
                ? 'lang-option w-full px-3 py-2 rounded-xl font-mono text-[11px] flex items-center justify-between gap-2 transition text-left bg-gradient-to-r from-sky-500/20 via-purple-500/15 to-rose-500/20 text-slate-900 border border-sky-500/60 font-bold'
                : 'lang-option w-full px-3 py-2 rounded-xl font-mono text-[11px] flex items-center justify-between gap-2 transition text-left bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 text-white border border-cyan-400/50 font-bold';
            if (check) check.classList.remove('hidden');
        } else {
            opt.setAttribute('aria-selected', 'false');
            opt.className = isLight
                ? 'lang-option w-full px-3 py-2 rounded-xl font-mono text-[11px] flex items-center justify-between gap-2 transition text-left text-slate-700 hover:bg-sky-500/10 border border-transparent'
                : 'lang-option w-full px-3 py-2 rounded-xl font-mono text-[11px] flex items-center justify-between gap-2 transition text-left text-slate-300 hover:bg-white/10 border border-transparent';
            if (check) check.classList.add('hidden');
        }
    });
}

function selectVaultNode(nodeKey) {
    activeVaultNodeKey = nodeKey;
    document.querySelectorAll('.vault-node').forEach(btn => {
        if (btn.getAttribute('data-vault-node') === nodeKey) {
            btn.classList.add('active-node', 'ring-1', 'ring-cyan-400');
        } else {
            btn.classList.remove('active-node', 'ring-1', 'ring-cyan-400');
        }
    });
    const detailBox = document.getElementById('vaultNodeDetail');
    if (detailBox) {
        detailBox.innerHTML = I18N[currentLang].vaultNodes[nodeKey] || I18N[currentLang].vaultNodes.prod;
    }
}

function applyLanguage(lang, announce = false) {
    currentLang = lang === 'en' ? 'en' : 'es';
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    document.documentElement.setAttribute('lang', currentLang);

    const t = I18N[currentLang];

    document.getElementById('langBtnLabel').innerHTML = `${t.langBtnPrefix} <strong class="accent-cyan text-cyan-400 font-bold">${t.langCode}</strong>`;
    document.getElementById('themeLabelDark').textContent = t.themeDark;
    document.getElementById('themeLabelLight').textContent = t.themeLight;
    document.getElementById('themeLabelSystem').textContent = t.themeSystem;
    document.getElementById('exportPdfLabel').textContent = t.exportPdf;

    document.getElementById('navInicio').textContent = t.navInicio;
    document.getElementById('navEducacion').textContent = t.navEducacion;
    document.getElementById('navExperiencia').textContent = t.navExperiencia;
    document.getElementById('navCerts').textContent = t.navCerts;
    document.getElementById('navStack').textContent = t.navStack;

    document.getElementById('heroRoleKicker').textContent = t.heroRoleKicker;
    document.getElementById('heroSubtitle').innerHTML = t.heroSubtitle;
    document.getElementById('heroBio').innerHTML = t.heroBio;
    document.getElementById('heroLocationText').textContent = t.heroLocation;
    document.getElementById('heroWaLink').setAttribute('href', t.waHref);
    document.getElementById('statCertsLabel').textContent = t.statCerts;
    document.getElementById('statInstLabel').textContent = t.statInst;
    document.getElementById('statExpLabel').textContent = t.statExp;
    document.getElementById('heroBtnDiplomas').innerHTML = t.heroBtnDiplomas;
    document.getElementById('heroBtnExp').textContent = t.heroBtnExp;

    document.getElementById('eduKicker').textContent = t.eduKicker;
    document.getElementById('eduHeading').textContent = t.eduHeading;
    document.getElementById('eduSubheading').textContent = t.eduSubheading;
    document.getElementById('eduGradBadge').textContent = t.eduGradBadge;
    document.getElementById('eduDegreeTitle').textContent = t.eduDegreeTitle;
    document.getElementById('eduDesc').innerHTML = t.eduDesc;
    document.getElementById('eduTag1').textContent = t.eduTag1;
    document.getElementById('eduTag2').textContent = t.eduTag2;
    document.getElementById('eduTag3').textContent = t.eduTag3;

    document.getElementById('expKicker').textContent = t.expKicker;
    document.getElementById('expHeading').textContent = t.expHeading;
    document.getElementById('expSubheading').textContent = t.expSubheading;
    document.getElementById('job1BadgeNow').textContent = t.job1BadgeNow;
    document.getElementById('job1BadgeSector').textContent = t.job1BadgeSector;
    document.getElementById('job1Title').textContent = t.job1Title;
    document.getElementById('job1Dates').textContent = t.job1Dates;
    document.getElementById('job1Card1Title').innerHTML = t.job1Card1Title;
    document.getElementById('job1Card1Desc').innerHTML = t.job1Card1Desc;
    document.getElementById('job1Card2Title').innerHTML = t.job1Card2Title;
    document.getElementById('job1Card2Desc').innerHTML = t.job1Card2Desc;
    document.getElementById('job1Card3Title').innerHTML = t.job1Card3Title;
    document.getElementById('job1Card3Desc').innerHTML = t.job1Card3Desc;
    document.getElementById('job1Card4Title').innerHTML = t.job1Card4Title;
    document.getElementById('job1Card4Desc').innerHTML = t.job1Card4Desc;

    document.getElementById('job2BadgeDur').textContent = t.job2BadgeDur;
    document.getElementById('job2BadgeArea').textContent = t.job2BadgeArea;
    document.getElementById('job2Title').textContent = t.job2Title;
    document.getElementById('job2Dates').textContent = t.job2Dates;
    document.getElementById('job2Card1Title').textContent = t.job2Card1Title;
    document.getElementById('job2Card1List').innerHTML = t.job2Card1List;
    document.getElementById('job2Card2Title').textContent = t.job2Card2Title;
    document.getElementById('job2Card2List').innerHTML = t.job2Card2List;
    document.getElementById('job2Card3Title').textContent = t.job2Card3Title;
    document.getElementById('job2Card3List').innerHTML = t.job2Card3List;
    document.getElementById('job2Card4Title').textContent = t.job2Card4Title;
    document.getElementById('job2Card4List').innerHTML = t.job2Card4List;

    document.getElementById('certKicker').textContent = t.certKicker;
    document.getElementById('certHeading').innerHTML = t.certHeading;
    document.getElementById('certSubheading').textContent = t.certSubheading;
    document.getElementById('certSearch').placeholder = t.certSearchPlaceholder;

    const filterMap = {
        all: t.filterAll,
        Cloud: t.filterCloud,
        Desarrollo: t.filterDev,
        'Metodologías': t.filterAgile
    };
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const key = btn.getAttribute('data-filter');
        if (filterMap[key]) btn.textContent = filterMap[key];
    });

    document.getElementById('modalDateLabel').textContent = t.modalDateLabel;
    document.getElementById('modalCredLabel').textContent = t.modalCredLabel;
    document.getElementById('modalPrevBtn').textContent = t.modalPrevBtn;
    document.getElementById('modalNextBtn').textContent = t.modalNextBtn;
    document.getElementById('modalCloseBtn').textContent = t.modalCloseBtn;

    document.getElementById('stackKicker').textContent = t.stackKicker;
    document.getElementById('stackHeading').textContent = t.stackHeading;
    document.getElementById('stackCat1').textContent = t.stackCat1;
    document.getElementById('stackCat2').textContent = t.stackCat2;
    document.getElementById('stackCat3').textContent = t.stackCat3;
    document.getElementById('stackCat4').textContent = t.stackCat4;
    document.getElementById('stackCat5').textContent = t.stackCat5;
    document.getElementById('stackCat6').textContent = t.stackCat6;
    document.getElementById('langEsLabel').textContent = t.langEsLabel;
    document.getElementById('langEsLevel').textContent = t.langEsLevel;
    document.getElementById('langEnLabel').textContent = t.langEnLabel;
    document.getElementById('langEnLevel').textContent = t.langEnLevel;

    document.getElementById('footerRoleText').textContent = t.footerRoleText;
    document.getElementById('footerCityText').textContent = t.footerCityText;

    selectVaultNode(activeVaultNodeKey);
    updateLangDropdownOptionsUI(currentLang);
    renderCertificates();
    if (selectedCertId) openCertDetail(selectedCertId);

    if (announce) {
        showToast(t.toastLangChanged);
    }
}

function selectLanguage(lang) {
    closeLangDropdown();
    applyLanguage(lang, lang !== currentLang);
}

/* ==========================================================================
   GESTIÓN DE TEMA VISUAL: OSCURO / CLARO / PREDETERMINADO DEL SISTEMA
   ========================================================================== */
const THEME_STORAGE_KEY = 'acc_portfolio_theme_pref';
const systemDarkMedia = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

function resolveTheme(pref) {
    if (pref === 'system') {
        return (systemDarkMedia && systemDarkMedia.matches) ? 'dark' : 'light';
    }
    return pref === 'light' ? 'light' : 'dark';
}

function updateThemeButtonsUI(pref, resolved) {
    document.querySelectorAll('.theme-btn').forEach(btn => {
        const mode = btn.getAttribute('data-theme-btn');
        const isActive = mode === pref;
        if (isActive) {
            if (resolved === 'light') {
                btn.className = 'theme-btn px-2 sm:px-2.5 py-1 rounded-lg flex items-center gap-1 transition bg-gradient-to-r from-sky-500/25 via-purple-500/20 to-rose-500/25 text-slate-900 border border-sky-500/70 font-bold shadow-sm';
            } else {
                btn.className = 'theme-btn px-2 sm:px-2.5 py-1 rounded-lg flex items-center gap-1 transition bg-gradient-to-r from-cyan-500/25 via-purple-500/25 to-pink-500/25 text-white border border-cyan-400/60 font-bold shadow-sm';
            }
        } else {
            btn.className = 'theme-btn px-2 sm:px-2.5 py-1 rounded-lg flex items-center gap-1 transition hud-text-muted text-slate-400 hover:text-cyan-400 border border-transparent';
        }
    });
    updateLangDropdownOptionsUI(currentLang);
}

function applyTheme(pref, announce = false) {
    const resolved = resolveTheme(pref);
    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.setAttribute('data-theme-pref', pref);
    localStorage.setItem(THEME_STORAGE_KEY, pref);
    updateThemeButtonsUI(pref, resolved);

    if (announce) {
        const t = I18N[currentLang];
        const labels = {
            dark: t.toastThemeDark,
            light: t.toastThemeLight,
            system: t.toastThemeSystem(resolved)
        };
        showToast(labels[pref] || 'Theme updated');
    }
}

function setThemePreference(pref) {
    applyTheme(pref, true);
}

if (systemDarkMedia) {
    const onSystemThemeChange = () => {
        const currentPref = localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
        if (currentPref === 'system') {
            applyTheme('system', false);
        }
    };
    if (systemDarkMedia.addEventListener) {
        systemDarkMedia.addEventListener('change', onSystemThemeChange);
    } else if (systemDarkMedia.addListener) {
        systemDarkMedia.addListener(onSystemThemeChange);
    }
}

/* ==========================================================================
   1. MOTOR VISUAL DE CIRCUITOS ELECTRÓNICOS FUTURISTAS (CANVAS ADAPTATIVO)
   ========================================================================== */
(function initCircuitCanvas() {
    const canvas = document.getElementById('circuitCanvas');
    const ctx = canvas.getContext('2d');
    let width, height;
    let pulses = [];
    const darkPalette = ['#00f5d4', '#3b82f6', '#9b5de5', '#f15bb5', '#ff2a5f'];
    const lightPalette = ['#0284c7', '#2563eb', '#7c3aed', '#db2777', '#e11d48'];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    class CircuitPulse {
        constructor() {
            this.reset();
        }
        reset() {
            const grid = 44;
            this.x = Math.floor(Math.random() * (width / grid)) * grid;
            this.y = Math.floor(Math.random() * (height / grid)) * grid;
            this.colorIdx = Math.floor(Math.random() * 5);
            this.speed = 1.4 + Math.random() * 1.8;
            this.dir = Math.floor(Math.random() * 4);
            this.history = [{ x: this.x, y: this.y }];
            this.maxLen = 14 + Math.floor(Math.random() * 18);
            this.life = 0;
            this.maxLife = 150 + Math.floor(Math.random() * 180);
            this.turnCounter = 0;
        }
        update() {
            this.life++;
            this.turnCounter++;
            if (this.turnCounter > 28 && Math.random() < 0.08) {
                this.dir = (this.dir + (Math.random() < 0.5 ? 1 : 3)) % 4;
                this.turnCounter = 0;
            }
            if (this.dir === 0) this.x += this.speed;
            if (this.dir === 1) this.y += this.speed;
            if (this.dir === 2) this.x -= this.speed;
            if (this.dir === 3) this.y -= this.speed;

            this.history.push({ x: this.x, y: this.y });
            if (this.history.length > this.maxLen) this.history.shift();

            if (this.life > this.maxLife || this.x < -50 || this.x > width + 50 || this.y < -50 || this.y > height + 50) {
                this.reset();
            }
        }
        draw(palette, isLight) {
            if (this.history.length < 2) return;
            const color = palette[this.colorIdx];
            ctx.beginPath();
            ctx.moveTo(this.history[0].x, this.history[0].y);
            for (let i = 1; i < this.history.length; i++) {
                ctx.lineTo(this.history[i].x, this.history[i].y);
            }
            ctx.strokeStyle = color;
            ctx.lineWidth = isLight ? 1.6 : 1.4;
            ctx.globalAlpha = isLight ? 0.52 : 0.42;
            ctx.stroke();

            const head = this.history[this.history.length - 1];
            ctx.beginPath();
            ctx.arc(head.x, head.y, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = color;
            ctx.globalAlpha = 0.92;
            ctx.shadowBlur = 10;
            ctx.shadowColor = color;
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.globalAlpha = 1;
        }
    }

    const count = Math.min(34, Math.max(14, Math.floor(window.innerWidth / 45)));
    for (let i = 0; i < count; i++) pulses.push(new CircuitPulse());

    function animate() {
        ctx.clearRect(0, 0, width, height);
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        const palette = isLight ? lightPalette : darkPalette;
        for (let p of pulses) {
            p.update();
            p.draw(palette, isLight);
        }
        requestAnimationFrame(animate);
    }
    animate();
})();

/* ==========================================================================
   2. GESTIÓN DE CERTVAULT BILINGÜE CON VISOR MODAL
   ========================================================================== */
let currentFilter = 'all';
let selectedCertId = null;

function setFilter(category) {
    currentFilter = category;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.filter === category) {
            btn.className = 'filter-btn active px-3.5 py-1.5 rounded-lg font-mono text-xs bg-cyan-500/20 accent-cyan text-cyan-300 border border-cyan-400/50 font-bold transition';
        } else {
            btn.className = 'filter-btn hud-btn px-3.5 py-1.5 rounded-lg font-mono text-xs bg-white/5 hud-text-sub text-slate-300 border border-white/10 hover:border-white/30 transition';
        }
    });
    renderCertificates();
}

function getAccentStyles(accent) {
    const map = {
        cyan: { border: 'hover:border-cyan-400/60', badge: 'bg-cyan-500/15 accent-cyan text-cyan-300 border-cyan-400/35', icon: 'accent-cyan text-cyan-400', grad: 'from-cyan-500/25 via-blue-500/15 to-transparent' },
        blue: { border: 'hover:border-blue-400/60', badge: 'bg-blue-500/15 accent-blue text-blue-300 border-blue-400/35', icon: 'accent-blue text-blue-400', grad: 'from-blue-500/25 via-purple-500/15 to-transparent' },
        purple: { border: 'hover:border-purple-400/60', badge: 'bg-purple-500/15 accent-purple text-purple-300 border-purple-400/35', icon: 'accent-purple text-purple-400', grad: 'from-purple-500/25 via-pink-500/15 to-transparent' },
        pink: { border: 'hover:border-pink-400/60', badge: 'bg-pink-500/15 accent-pink text-pink-300 border-pink-400/35', icon: 'accent-pink text-pink-400', grad: 'from-pink-500/25 via-rose-500/15 to-transparent' },
        rose: { border: 'hover:border-rose-400/60', badge: 'bg-rose-500/15 accent-rose text-rose-300 border-rose-400/35', icon: 'accent-rose text-rose-400', grad: 'from-rose-500/25 via-purple-500/15 to-transparent' }
    };
    return map[accent] || map.cyan;
}

function renderCertificates() {
    const grid = document.getElementById('certsGrid');
    const query = (document.getElementById('certSearch')?.value || '').toLowerCase().trim();
    const t = I18N[currentLang];

    const filtered = t.certs.filter(cert => {
        const matchesCat = currentFilter === 'all' || cert.category === currentFilter;
        const matchesQuery = !query ||
            cert.title.toLowerCase().includes(query) ||
            cert.issuer.toLowerCase().includes(query) ||
            cert.categoryLabel.toLowerCase().includes(query) ||
            (cert.credId && cert.credId.toLowerCase().includes(query));
        return matchesCat && matchesQuery;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="col-span-full glass-panel rounded-2xl p-10 text-center space-y-2">
                <i class="fa-solid fa-folder-open text-3xl hud-text-muted text-slate-500"></i>
                <p class="hud-text-main text-slate-300 font-semibold">${t.certEmptyTitle}</p>
                <p class="hud-text-muted text-slate-500 text-xs font-mono">${t.certEmptySub}</p>
            </div>
        `;
        if (window._syncNeonScrollbar) requestAnimationFrame(window._syncNeonScrollbar);
        return;
    }

    grid.innerHTML = filtered.map(cert => {
        const style = getAccentStyles(cert.accent);
        return `
            <article onclick="openCertDetail('${cert.id}')" class="group glass-panel rounded-2xl overflow-hidden border border-white/10 ${style.border} cursor-pointer flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
                <div>
                    <div class="h-32 bg-gradient-to-br ${style.grad} border-b border-white/10 hud-divider p-5 flex flex-col justify-between relative overflow-hidden">
                        <div class="absolute -right-4 -bottom-4 text-7xl opacity-15 group-hover:scale-110 transition-transform duration-500 ${style.icon}">
                            <i class="${cert.iconClass}"></i>
                        </div>
                        <div class="flex items-center justify-between gap-2 relative z-10">
                            <span class="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold backdrop-blur-md border ${style.badge}">
                                ${cert.categoryLabel}
                            </span>
                            <span class="sub-panel w-8 h-8 rounded-lg border border-white/15 flex items-center justify-center ${style.icon}">
                                <i class="fa-solid fa-award text-sm"></i>
                            </span>
                        </div>
                        <span class="font-mono text-[10px] hud-text-sub text-slate-300/90 uppercase tracking-wider font-semibold relative z-10 truncate">
                            ${cert.issuer.split('(')[0].trim()}
                        </span>
                    </div>

                    <div class="p-5 space-y-2">
                        <h3 class="font-bold hud-text-main text-white text-base leading-snug group-hover:text-cyan-400 transition line-clamp-2">
                            ${cert.title}
                        </h3>
                        <p class="text-xs hud-text-muted text-slate-400 font-medium line-clamp-1">
                            ${cert.issuer}
                        </p>
                        <p class="text-xs hud-text-sub text-slate-300/85 line-clamp-2 pt-1 leading-relaxed">
                            ${cert.description}
                        </p>
                    </div>
                </div>

                <div class="px-5 py-3 border-t border-white/10 hud-divider bg-white/[0.02] flex items-center justify-between font-mono text-[11px] hud-text-muted text-slate-400">
                    <span class="truncate max-w-[65%]"><i class="fa-regular fa-calendar mr-1.5 ${style.icon}"></i>${cert.date}</span>
                    <span class="accent-cyan text-cyan-400 font-semibold group-hover:translate-x-0.5 transition inline-flex items-center gap-1 shrink-0">
                        ${t.certViewBtn} <i class="fa-solid fa-arrow-right text-[10px]"></i>
                    </span>
                </div>
            </article>
        `;
    }).join('');

    if (window._syncNeonScrollbar) {
        requestAnimationFrame(window._syncNeonScrollbar);
    }
}

function openCertDetail(certId) {
    const t = I18N[currentLang];
    const cert = t.certs.find(c => c.id === certId);
    if (!cert) return;

    selectedCertId = certId;
    const style = getAccentStyles(cert.accent);

    document.getElementById('modalCategory').textContent = cert.categoryLabel;
    document.getElementById('modalTitle').textContent = cert.title;
    document.getElementById('modalIssuer').textContent = cert.issuer;
    document.getElementById('modalDate').textContent = cert.date;
    document.getElementById('modalCredId').textContent = cert.credId;
    document.getElementById('modalDesc').textContent = cert.description;

    document.getElementById('modalPreviewArea').innerHTML = `
        <div class="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500/20 via-purple-500/20 to-rose-500/20 border border-cyan-400/45 flex items-center justify-center ${style.icon} text-3xl shadow-lg">
            <i class="${cert.iconClass}"></i>
        </div>
        <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 accent-emerald text-emerald-300 font-mono text-[10px] font-bold">
            <i class="fa-solid fa-circle-check"></i>
            <span>${t.modalVerifiedBadge}</span>
        </div>
        <p class="font-display text-sm sm:text-base font-bold hud-text-main text-white max-w-md">${cert.title}</p>
        <p class="font-mono text-xs hud-text-muted text-slate-400">Alan Castro Carpio • ${cert.issuer}</p>
    `;

    const modal = document.getElementById('certDetailModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function navigateCertModal(step) {
    const list = I18N[currentLang].certs;
    const idx = list.findIndex(c => c.id === selectedCertId);
    if (idx === -1) return;
    const nextIdx = (idx + step + list.length) % list.length;
    openCertDetail(list[nextIdx].id);
}

function closeCertDetailModal() {
    selectedCertId = null;
    const modal = document.getElementById('certDetailModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function copyModalCredId() {
    const credText = document.getElementById('modalCredId').textContent;
    copyText(credText, 'toastCredCopied');
}

function copyText(text, toastKeyOrMsg) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    const msg = I18N[currentLang][toastKeyOrMsg] || toastKeyOrMsg;
    showToast(msg);
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = msg;
    toast.classList.remove('translate-y-24', 'opacity-0');
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
        toast.classList.add('translate-y-24', 'opacity-0');
    }, 3000);
}

/* ==========================================================================
   3. EVENTOS GLOBALES Y SCROLLBAR NEÓN PERMANENTE
   ========================================================================== */
document.getElementById('certDetailModal').addEventListener('click', (e) => {
    if (e.target.id === 'certDetailModal') closeCertDetailModal();
});
document.addEventListener('click', (e) => {
    const wrapper = document.getElementById('langDropdownWrapper');
    if (wrapper && !wrapper.contains(e.target)) {
        closeLangDropdown();
    }
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLangDropdown();
        closeCertDetailModal();
    } else if (selectedCertId && e.key === 'ArrowRight') {
        navigateCertModal(1);
    } else if (selectedCertId && e.key === 'ArrowLeft') {
        navigateCertModal(-1);
    }
});

(function initPermanentNeonScrollbar() {
    const rail = document.getElementById('neon-scroll-rail');
    const thumb = document.getElementById('neon-scroll-thumb');
    if (!rail || !thumb) return;

    let isDragging = false;
    let dragStartY = 0;
    let dragStartScrollTop = 0;

    function updateThumb() {
        const docEl = document.documentElement;
        const scrollTop = window.scrollY || docEl.scrollTop || 0;
        const scrollHeight = Math.max(docEl.scrollHeight, document.body.scrollHeight);
        const clientHeight = window.innerHeight || docEl.clientHeight;
        const railHeight = rail.clientHeight;

        const maxScroll = Math.max(0, scrollHeight - clientHeight);
        const ratio = clientHeight / Math.max(scrollHeight, 1);
        const thumbHeight = Math.min(railHeight, Math.max(44, Math.round(railHeight * ratio)));
        const maxThumbTravel = Math.max(0, railHeight - thumbHeight);
        const scrollProgress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
        const thumbTop = scrollProgress * maxThumbTravel;

        thumb.style.height = `${thumbHeight}px`;
        thumb.style.transform = `translateY(${thumbTop}px)`;
        rail.setAttribute('aria-valuenow', Math.round(scrollProgress * 100));
    }

    function scrollToRailPosition(clientY) {
        const rect = rail.getBoundingClientRect();
        const thumbHeight = thumb.offsetHeight;
        const maxThumbTravel = Math.max(1, rect.height - thumbHeight);
        const clickOffset = clientY - rect.top - thumbHeight / 2;
        const progress = Math.min(1, Math.max(0, clickOffset / maxThumbTravel));

        const docEl = document.documentElement;
        const maxScroll = Math.max(0, Math.max(docEl.scrollHeight, document.body.scrollHeight) - window.innerHeight);
        window.scrollTo({
            top: progress * maxScroll,
            behavior: 'smooth'
        });
    }

    rail.addEventListener('pointerdown', (e) => {
        if (e.target === thumb) {
            isDragging = true;
            dragStartY = e.clientY;
            dragStartScrollTop = window.scrollY || document.documentElement.scrollTop || 0;
            rail.classList.add('dragging');
            thumb.setPointerCapture(e.pointerId);
        } else {
            scrollToRailPosition(e.clientY);
        }
    });

    thumb.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const railHeight = rail.clientHeight;
        const thumbHeight = thumb.offsetHeight;
        const maxThumbTravel = Math.max(1, railHeight - thumbHeight);
        const deltaY = e.clientY - dragStartY;

        const docEl = document.documentElement;
        const maxScroll = Math.max(0, Math.max(docEl.scrollHeight, document.body.scrollHeight) - window.innerHeight);
        const scrollDelta = (deltaY / maxThumbTravel) * maxScroll;

        window.scrollTo(0, dragStartScrollTop + scrollDelta);
    });

    function stopDragging(e) {
        if (!isDragging) return;
        isDragging = false;
        rail.classList.remove('dragging');
        if (e && e.pointerId !== undefined && thumb.hasPointerCapture(e.pointerId)) {
            thumb.releasePointerCapture(e.pointerId);
        }
    }

    thumb.addEventListener('pointerup', stopDragging);
    thumb.addEventListener('pointercancel', stopDragging);

    window.addEventListener('scroll', updateThumb, { passive: true });
    window.addEventListener('resize', updateThumb, { passive: true });

    if (window.ResizeObserver) {
        const ro = new ResizeObserver(updateThumb);
        ro.observe(document.body);
    }

    window._syncNeonScrollbar = updateThumb;
    updateThumb();
})();

window.addEventListener('DOMContentLoaded', () => {
    const savedPref = localStorage.getItem(THEME_STORAGE_KEY) || 'dark';
    applyTheme(savedPref, false);
    applyLanguage(currentLang, false);
    if (window.lucide) {
        window.lucide.createIcons();
    }
    if (window._syncNeonScrollbar) {
        window._syncNeonScrollbar();
    }
});