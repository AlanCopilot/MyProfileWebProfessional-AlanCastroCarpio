/* ==========================================================================
   BASE DE DATOS ESTRUCTURADA DEL PORTAFOLIO (ES / EN)
   Administrada desde AdminProfileConsole-AlanCastroCarpio
   ========================================================================== */
const DEFAULT_PORTFOLIO_DATA = {
    exportedAt: 1796850000000,
    profile: {
        fullName: "ALAN CASTRO CARPIO",
        avatarBadge: "AC",
        avatarSub: "SYS // SEC",
        phone: "56 4002 8880",
        phoneRaw: "525640028880",
        email: "alancarpio496@gmail.com",
        linkedin: "https://www.linkedin.com/in/alan-castro-carpio-15a11a27b",
        github: "https://github.com/AlanCopilot",
        linkhub: "https://alancopilot.github.io/LinkHub-AlanCastroCarpio/",
        stats: {
            certs: "3",
            issuers: "3",
            yearsExp: "2+"
        },
        es: {
            roleKicker: "Ingeniero en Ciberresiliencia & Infraestructura Cloud",
            subtitle: 'Ingeniero en Sistemas Computacionales | Especialista en <span class="accent-cyan text-cyan-300 font-semibold">Ciberresiliencia</span>, <span class="accent-purple text-purple-300 font-semibold">Cyber Vault</span> & <span class="accent-blue text-blue-300 font-semibold">Cloud (AWS)</span>',
            bio: 'Especialista en operación, despliegue y actualización de infraestructura de <strong class="hud-text-main text-white">Bóveda Cibernética</strong> (Dell PowerProtect Cyber Recovery, Data Domain, CyberSense) en entornos de misión crítica para <strong class="accent-rose text-rose-400">Banorte</strong>, administración de servidores Linux productivos y arquitectura Cloud en <strong class="accent-blue text-blue-400">AWS</strong>.',
            location: "Ciudad de México, México"
        },
        en: {
            roleKicker: "Cyber Resilience & Cloud Infrastructure Engineer",
            subtitle: 'Computer Systems Engineer | Specialist in <span class="accent-cyan text-cyan-300 font-semibold">Cyber Resilience</span>, <span class="accent-purple text-purple-300 font-semibold">Cyber Vault</span> & <span class="accent-blue text-blue-300 font-semibold">AWS Cloud</span>',
            bio: 'Specialist in operation, deployment, and upgrading of <strong class="hud-text-main text-white">Cyber Vault</strong> infrastructure (Dell PowerProtect Cyber Recovery, Data Domain, CyberSense) within mission-critical banking environments for <strong class="accent-rose text-rose-400">Banorte</strong>, production Linux server administration, and <strong class="accent-blue text-blue-400">AWS</strong> cloud architecture.',
            location: "Mexico City, Mexico"
        }
    },
    education: {
        institution: "Tecnológico de Estudios Superiores de Huixquilucan (TESH)",
        es: {
            gradBadge: "2026 • Egresado",
            degreeTitle: "Licenciatura en Ingeniería en Sistemas Computacionales",
            description: 'Formación integral en arquitectura de computadoras, redes de datos, sistemas operativos Linux/Windows, ingeniería de software, bases de datos relacionales y seguridad informática. <span class="accent-pink text-pink-300 font-mono text-xs font-semibold">(Cédula Profesional en proceso)</span>.',
            tags: ["Sistemas Distribuidos", "Redes & Seguridad", "Ingeniería de Software"]
        },
        en: {
            gradBadge: "2026 • Graduate",
            degreeTitle: "B.Sc. in Computer Systems Engineering",
            description: 'Comprehensive engineering training in computer architecture, data networks, Linux/Windows operating systems, software engineering, relational databases, and information security. <span class="accent-pink text-pink-300 font-mono text-xs font-semibold">(Professional License in progress)</span>.',
            tags: ["Distributed Systems", "Networks & Security", "Software Engineering"]
        }
    },
    experiences: [
        {
            id: "exp-gnr-2026",
            company: "GNR Apoyo Estratégico S.A. de C.V.",
            dotColor: "cyan",
            tags: ["Cyber Recovery", "Data Domain", "CyberSense", "Dell NetWorker", "Air-Gap Security", "Linux / Virtualización"],
            es: {
                badgePrimary: "ACTUALIDAD",
                badgeSecondary: "Sector Financiero & Banca (Banorte)",
                title: "Ingeniero de Operaciones / Especialista en Ciberresiliencia y Respaldos",
                dates: "Marzo 2026 – Presente",
                highlights: [
                    { heading: "Cyber Vault Banorte", text: "Operación, administración y monitoreo continuo de la Bóveda Cibernética (Cyber Vault) protegiendo activos críticos e infraestructura financiera de Banorte." },
                    { heading: "Actualizaciones & Upgrades", text: "Ejecución de actualizaciones tecnológicas, parches y mantenimiento evolutivo en Dell PowerProtect Cyber Recovery, Data Domain y analítica forense CyberSense." },
                    { heading: "Hardware Data Center & Rack", text: "Instalación física, reemplazo, montaje en rack y puesta en marcha de sistemas de almacenamiento Data Domain, aislamiento Air-Gap y respaldos con Dell NetWorker." },
                    { heading: "Certificación Cloud AWS", text: "Acreditación oficial en servicios y arquitectura nube de Amazon Web Services, fortaleciendo estrategias híbridas de recuperación ante desastres y seguridad." }
                ]
            },
            en: {
                badgePrimary: "CURRENT ROLE",
                badgeSecondary: "Financial & Banking Sector (Banorte)",
                title: "Operations Engineer / Cyber Resilience & Enterprise Backup Specialist",
                dates: "March 2026 – Present",
                highlights: [
                    { heading: "Banorte Cyber Vault", text: "End-to-end operation, administration, and continuous monitoring of the Cyber Vault safeguarding mission-critical financial assets for Banorte." },
                    { heading: "Upgrades & Lifecycle", text: "Execution of technological upgrades, security patching, and evolutionary maintenance across Dell PowerProtect Cyber Recovery, Data Domain, and CyberSense." },
                    { heading: "Data Center Hardware & Rack", text: "Physical installation, hardware replacement, rack mounting, and commissioning of Data Domain storage appliances, Air-Gap isolation, and Dell NetWorker backups." },
                    { heading: "AWS Cloud Certified", text: "Official certification in Amazon Web Services cloud architecture and core services, strengthening hybrid disaster recovery and security strategies." }
                ]
            }
        },
        {
            id: "exp-habil-2024",
            company: "HÁBIL RH S.A. de C.V.",
            dotColor: "pink",
            tags: ["AWS EC2/S3/IAM", "Linux RHEL/Ubuntu", "Docker", "FortiClient VPN", "Grafana & Zabbix", "Apache JMeter"],
            es: {
                badgePrimary: "1 AÑO 6 MESES",
                badgeSecondary: "Infraestructura • Redes • QA • Soporte",
                title: "Ingeniero de Infraestructura, Redes, QA y Soporte Técnico",
                dates: "Septiembre 2024 – Marzo 2026",
                highlights: [
                    { heading: "Cloud AWS & Servidores Linux", text: "Administración de servidores Linux en producción (Ubuntu, RHEL/CentOS, Linux Mint), virtualización VMware, recursos AWS (EC2, S3, IAM, Route 53) y contenedores Docker." },
                    { heading: "Redes, Seguridad & Monitoreo", text: "Configuración de VPN empresarial (FortiClient, Cisco AnyConnect), reglas de firewall, switches, Access Points y monitoreo continuo con Grafana y Zabbix." },
                    { heading: "QA / Aseguramiento de Calidad", text: "Pruebas funcionales, de carga y rendimiento mediante Apache JMeter, validación de APIs con Postman y documentación técnica." },
                    { heading: "Soporte Técnico Especializado", text: "Resolución de 10 a 20 tickets semanales en ambientes Windows y Linux, mantenimiento preventivo/correctivo y gestión de Google Workspace." }
                ]
            },
            en: {
                badgePrimary: "1 YEAR 6 MONTHS",
                badgeSecondary: "Infrastructure • Networking • QA • Support",
                title: "Infrastructure, Network, QA & Technical Support Engineer",
                dates: "September 2024 – March 2026",
                highlights: [
                    { heading: "AWS Cloud & Linux Servers", text: "Administration of production Linux servers (Ubuntu, RHEL/CentOS, Linux Mint), VMware virtualization, AWS resources (EC2, S3, IAM, Route 53), and Docker containers." },
                    { heading: "Networking, Security & Monitoring", text: "Enterprise VPN configuration (FortiClient, Cisco AnyConnect), firewall rules, switches, Access Points, and continuous observability with Grafana and Zabbix." },
                    { heading: "QA / Quality Assurance", text: "Functional, load, and performance testing using Apache JMeter, API validation with Postman, and technical documentation." },
                    { heading: "Specialized Technical Support", text: "Resolution of 10 to 20 weekly tickets across Windows and Linux environments, preventive/corrective maintenance, and Google Workspace administration." }
                ]
            }
        }
    ],
    certificates: [
        {
            id: "aws-cp-2026",
            issuer: "Amazon Web Services (AWS)",
            category: "Cloud",
            credId: "3a16f52e2e6d4773b2ba20e97574873f",
            accent: "cyan",
            iconClass: "fa-brands fa-aws",
            es: {
                title: "AWS Certified Cloud Practitioner",
                categoryLabel: "Cloud & AWS",
                date: "Nov 20, 2026 – Nov 20, 2029",
                description: "Certificación oficial de Amazon Web Services que valida conocimientos integrales en arquitectura Cloud, seguridad y cumplimiento (IAM), facturación, redes y despliegue de servicios core en AWS."
            },
            en: {
                title: "AWS Certified Cloud Practitioner",
                categoryLabel: "Cloud & AWS",
                date: "Nov 20, 2026 – Nov 20, 2029",
                description: "Official Amazon Web Services certification validating comprehensive knowledge of Cloud architecture, IAM security and compliance, billing, networking, and core AWS service deployment."
            }
        },
        {
            id: "huawei-python-2021",
            issuer: "Huawei Enterprise Business Group (Talent Online)",
            category: "Desarrollo",
            credId: "EBG2020NCHW1100108MOOC202111091121",
            accent: "rose",
            iconClass: "fa-brands fa-python",
            es: {
                title: "Python Programming Basic",
                categoryLabel: "Programación",
                date: "Noviembre 9, 2021",
                description: "Certificado oficial de Huawei Talent Online que acredita fundamentos sólidos de programación en Python, estructuras de datos, lógica algorítmica y automatización."
            },
            en: {
                title: "Python Programming Basic",
                categoryLabel: "Programming",
                date: "November 9, 2021",
                description: "Official Huawei Talent Online certificate accrediting solid foundations in Python programming, data structures, algorithmic logic, and task automation."
            }
        },
        {
            id: "scrum-sfc-2021",
            issuer: "SCRUMstudy / VMEdu, Inc.",
            category: "Metodologías",
            credId: "879189",
            accent: "purple",
            iconClass: "fa-solid fa-diagram-project",
            es: {
                title: "Scrum Fundamentals Certified (SFC™)",
                categoryLabel: "Metodologías Ágiles",
                date: "Octubre 21, 2021",
                description: "Certificación internacional en marcos de trabajo ágiles Scrum, gestión iterativa de proyectos, roles, artefactos y entrega continua de valor."
            },
            en: {
                title: "Scrum Fundamentals Certified (SFC™)",
                categoryLabel: "Agile Methodologies",
                date: "October 21, 2021",
                description: "International certification in Agile Scrum frameworks, iterative project delivery, Scrum roles, artifacts, and continuous value creation."
            }
        }
    ],
    skills: [
        {
            id: "skill-cyber",
            accent: "rose",
            iconClass: "fa-solid fa-shield-virus",
            esTitle: "Ciberresiliencia & Backup",
            enTitle: "Cyber Resilience & Backup",
            items: ["PowerProtect Cyber Recovery", "Dell Data Domain", "CyberSense", "Dell NetWorker", "Dell APEX"]
        },
        {
            id: "skill-cloud",
            accent: "cyan",
            iconClass: "fa-solid fa-cloud",
            esTitle: "Cloud & Contenedores",
            enTitle: "Cloud & Containers",
            items: ["AWS Certified", "EC2 / S3 / IAM / Route 53", "VMware vSphere", "Docker", "Docker Compose"]
        },
        {
            id: "skill-sys",
            accent: "blue",
            iconClass: "fa-brands fa-linux",
            esTitle: "Sistemas & Automatización",
            enTitle: "Systems & Automation",
            items: ["RHEL / CentOS", "Ubuntu / Linux Mint", "Windows Server", "Bash Scripting", "Ansible & Satellite"]
        },
        {
            id: "skill-net",
            accent: "purple",
            iconClass: "fa-solid fa-diagram-project",
            esTitle: "Redes, Seguridad & Monitoreo",
            enTitle: "Networking, Security & Monitoring",
            items: ["FortiClient & Cisco VPN", "Grafana & Zabbix", "Firewalls & Switches", "InfluxDB / Netdata"]
        },
        {
            id: "skill-dev",
            accent: "pink",
            iconClass: "fa-solid fa-code",
            esTitle: "Código, Bases de Datos & QA",
            enTitle: "Code, Databases & QA",
            items: ["Python", "Apache JMeter & Postman", "MySQL / MariaDB / Oracle", "Git / GitLab / Jenkins"]
        }
    ]
};

function getPortfolioData() {
    try {
        const storedRaw = localStorage.getItem("acc_portfolio_cms_data");
        if (storedRaw) {
            const stored = JSON.parse(storedRaw);
            if (DEFAULT_PORTFOLIO_DATA.exportedAt && (!stored.exportedAt || DEFAULT_PORTFOLIO_DATA.exportedAt > stored.exportedAt)) {
                localStorage.setItem("acc_portfolio_cms_data", JSON.stringify(DEFAULT_PORTFOLIO_DATA));
                return JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
            }
            return stored;
        }
    } catch (e) {
        console.warn("Error leyendo datos locales del portafolio:", e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
}

function savePortfolioData(data) {
    localStorage.setItem("acc_portfolio_cms_data", JSON.stringify(data));
}