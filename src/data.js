export const expertise = [
  { group: "Cloud platforms", items: ["Amazon Web Services", "Microsoft Azure (Landing Zones, AKS, VNets, Entra ID)", "Google Cloud (GKE, Shared VPC)", "Hybrid cloud", "Amazon Bedrock guardrails"] },
  { group: "Infrastructure & networking", items: ["VPC & network architecture", "Transit Gateway", "Direct Connect & Site-to-Site VPN", "PrivateLink & VPC endpoints", "DNS, load balancing", "Palo Alto (Panorama), Cisco & WAF", "Windows & Linux"] },
  { group: "Automation & platforms", items: ["Terraform / IaC (fmt, validate, plan)", "Kubernetes, EKS, ECS, AKS, GKE", "Docker", "GitHub Actions & CI/CD", "OIDC, AWS STS & IAM roles", "Argo CD", "Python, Bash, Ansible & PowerShell", "Golden AMIs & patch automation"] },
  { group: "Security, observability & operations", items: ["IAM & least privilege", "Cloud governance", "KMS & Secrets Manager", "GuardDuty, Security Hub & Inspector", "Wiz & Darktrace", "Vulnerability management & patching", "CloudTrail & Athena investigation", "Prometheus & Grafana", "Splunk & Amazon CloudWatch", "Datadog", "AWS Config", "Incident response & operational monitoring", "FinOps"] },
  { group: "Identity & endpoint", items: ["Entra ID SSO (SAML, SCIM)", "Active Directory", "Group Policy", "ADFS", "Intune", "SCCM & WSUS", "Microsoft 365"] },
  { group: "Resilience & recovery", items: ["AWS Elastic Disaster Recovery", "Veeam", "Multi-AZ failover testing", "RTO / RPO planning", "Migration tooling (MGN, DMS, Migration Hub)", "Backup & recovery planning", "Runbooks", "Post-incident reviews"] }
];

export const experience = [
  {
    role: "Network and System Admin | AWS Cloud Platform Engineering & Infrastructure Operations",
    scope: "Functional scope: AWS Cloud Architecture | Senior Cloud & Platform Engineering | Infrastructure Automation & Security",
    company: "Numeris",
    link: "https://www.linkedin.com/in/damanpreet-singh-chadha/",
    dates: "May 2022 – September 2026 · North York, Ontario, Canada",
    detail: "I worked across AWS platform engineering and day-to-day infrastructure operations. The platform supported five engineering teams and more than 30 engineers. My work covered cloud governance, Terraform automation, hybrid networking, Kubernetes, security and production support, in collaboration with engineering and security teams. I also took part in the 24x7 on-call rotation.",
    bullets: [
      { label: "AWS governance", text: "Helped design and operate an eight-account AWS Organization using Control Tower and SCP guardrails, bringing more consistency to account setup and security controls." },
      { label: "Architecture design & review", text: "Created infrastructure designs for engineering requirements, assessed technical options, recommended changes to improve security, reliability, scalability and operations, and implemented approved designs in line with business decisions." },
      { label: "Terraform & delivery workflows", text: "Built reusable Terraform modules for development, UAT and production, managing remote state in Amazon S3 with DynamoDB state locking and clear environment separation. Reviewed Terraform plans through GitHub pull requests, requested changes where needed and approved updated submissions. GitHub Actions handled formatting, validation, planning and security scanning. I also automated patching with Ansible and built golden AMIs." },
      { label: "Credential security", text: "Replaced long-lived AWS keys with GitHub Actions OIDC and scoped IAM roles across more than 30 repositories, allowing pipelines to use short-lived credentials." },
      { label: "Container platforms", text: "Supported production EKS and ECS environments using Kubernetes, Docker and Argo CD, including private networking, autoscaling, persistent storage and GPU workloads. Personally troubleshot production Kubernetes issues with kubectl, investigated pod failures and node pressure, and diagnosed deployment problems. I also worked on Azure AKS clusters and VNets for a data lake project." },
      { label: "Hybrid networking", text: "Built and troubleshot connectivity between on-premises environments and AWS using Transit Gateway, Direct Connect and VPN, alongside Route 53, load balancers, Network Firewall and Palo Alto." },
      { label: "Identity & access", text: "Set up Entra ID single sign-on using SAML and SCIM for AWS, Salesforce and other applications, with access managed through Active Directory groups. I also worked with IAM Identity Center for AWS access." },
      { label: "Security operations", text: "Worked with security teams to investigate vulnerabilities, coordinate patching and track remediation. Tools included Wiz, Darktrace, Security Hub, GuardDuty, Inspector, Config and CloudTrail." },
      { label: "Monitoring & production support", text: "Supported production operations, handling around 10 incidents a week and 8–10 Jira requests a day. Used Prometheus, Grafana, Splunk, Datadog and CloudWatch to investigate issues, identify root causes and keep runbooks and operating procedures current." },
      { label: "Migration & recovery", text: "Contributed to VMware-to-AWS modernization using Migration Hub, MGN, DMS and Elastic Disaster Recovery. Also supported Veeam backups, RDS Multi-AZ and failover testing." },
      { label: "Cost improvements", text: "Contributed to approximately $100K in cumulative cloud savings through Savings Plans, rightsizing and lifecycle policies. Helped modernize a legacy FTP service with AWS Transfer Family and S3, reducing costs in that environment by about 70%." },
      { label: "Knowledge sharing", text: "Led bi-weekly AWS knowledge-sharing sessions, reviewed Terraform changes with engineers and documented architecture decisions and operating procedures in Confluence." }
    ]
  },
  {
    role: "Information Technology Manager",
    company: "Get Your Solutions",
    dates: "January 2012 – April 2022 · Panchkula, India",
    detail: "I led the IT function and managed a team of 11–20 people, including direct reports, with responsibility for IT support and software delivery. The role combined people leadership with the practical work of keeping business systems, infrastructure and development services running.",
    bullets: [
      { label: "IT leadership", text: "Set priorities for IT operations and technology initiatives, coordinated support and development teams, and worked with the team to improve service quality and day-to-day efficiency." },
      { label: "Infrastructure & connectivity", text: "Managed on-premises and cloud infrastructure, including servers, networking, connectivity and core business systems, with a focus on keeping services stable and available." },
      { label: "Security & risk", text: "Put security practices in place, coordinated security reviews and followed up on infrastructure risks, access controls, system protection and remediation." },
      { label: "Disaster recovery & continuity", text: "Developed and maintained backup, disaster recovery and business continuity plans to protect data and reduce disruption when services were affected." },
      { label: "Service delivery", text: "Oversaw IT support and incident management, prioritized operational issues and coordinated technical teams to restore services and maintain availability." },
      { label: "Releases & change", text: "Coordinated infrastructure changes, software releases and deployments with development teams and customers, making sure work was planned and communicated to limit disruption." },
      { label: "Capacity & lifecycle", text: "Managed infrastructure capacity, maintenance, upgrades and technology refreshes, and planned improvements as business requirements changed." },
      { label: "Budgets & vendors", text: "Managed IT budgets, assessed infrastructure needs and looked for ways to control technology spending without compromising service quality." }
    ]
  },
  {
    role: "Network Manager",
    company: "Soft Prodigy System Solutions",
    dates: "March 2010 – January 2012 · Punjab, India",
    detail: "Managed network and server operations across cloud, virtualized and on-premises environments. The role covered infrastructure availability, security, core network services and support for development systems.",
    bullets: [
      { label: "Cloud & virtualization", text: "Managed services across AWS, Rackspace and Scaler, and administered VMware and Hyper-V environments to make effective use of available infrastructure." },
      { label: "Server & data centre operations", text: "Monitored and maintained production and development servers, administered Windows Server environments and supported .NET development tools." },
      { label: "Network & email security", text: "Managed hardware and software firewalls and implemented distributed spam and antivirus solutions to protect network traffic and email services." },
      { label: "Core services & web infrastructure", text: "Configured and maintained DNS, LAMP stacks, FTP services and web proxies to support day-to-day application and web operations." },
      { label: "Automation & performance", text: "Used shell scripts to automate administration tasks and worked on source-code and kernel compilation when performance tuning was required." }
    ]
  },
  {
    role: "Senior Network Administrator",
    company: "Cogniter Technologies",
    dates: "April 2009 – March 2010 · Chandigarh, India",
    detail: "Supported Linux server and network operations, with responsibility for monitoring, security, storage, databases and the web services used by development teams.",
    bullets: [
      { label: "Monitoring & reliability", text: "Deployed and administered Nagios, MRTG, SNMP and TCPDUMP for network and server monitoring, and carried out remote Linux administration and performance tuning." },
      { label: "Network security", text: "Configured Linux firewalls using iptables to control traffic and strengthen server security." },
      { label: "Storage & databases", text: "Managed NIS, NFS and NAS services for shared storage, and installed and maintained MySQL databases." },
      { label: "Web & development platforms", text: "Configured Apache with Tomcat, maintained Bugzilla and MediaWiki for development collaboration, and set up Java tools including JRE, JDK, Eclipse and NetBeans on Linux." }
    ]
  },
  {
    role: "Network Administrator",
    company: "Conjoinix Total Solutions",
    dates: "February 2006 – April 2009 · Chandigarh, India",
    detail: "Worked on client network and systems infrastructure, including fibre-connected LANs, Cisco routing, secure remote access and wireless links. The work included infrastructure for military organization clients.",
    bullets: [
      { label: "Network design", text: "Planned and designed network and systems infrastructure, including fibre-connected LANs for military organizations." },
      { label: "Routing & traffic control", text: "Configured Cisco routers with QoS, access lists and source routing to manage traffic and control network access." },
      { label: "Remote access & firewalls", text: "Implemented SSL-based OpenVPN for secure client access and managed Linux-based firewalls for corporate customers." },
      { label: "Wireless networking", text: "Configured point-to-multipoint wireless networks, access points and radio links using Aperto Networks and MikroTik." },
      { label: "Bandwidth management", text: "Monitored bandwidth using MRTG on Linux and Windows, managed traffic through Cisco routers and Inventum Bandwidth Manager, and designed bandwidth management for leased-line clients." }
    ]
  }
];
export const projects = [
  {
    number: "01",
    title: "Multi-account AWS governance",
    category: "AWS Organizations • Security",
    summary: "Designed and supported an eight-account AWS Organization using Control Tower, Organizations and Service Control Policies, with shared governance and account-level guardrails.",
    outcome: "A more consistent foundation for account provisioning, security controls and operational ownership.",
    caseStudy: [
      { label: "Problem", text: "Multiple AWS accounts needed consistent provisioning, security controls and clear operational ownership." },
      { label: "Architecture", text: "An eight-account AWS Organization using Control Tower, organizational units, Service Control Policies and IAM Identity Center." },
      { label: "Security", text: "Account-level guardrails applied through SCPs, with shared governance across accounts." },
      { label: "Operations", text: "A more predictable path for new accounts and a clearer split of responsibility between teams." },
      { label: "My contribution", text: "Designed and supported the governance model and guardrails. The linked repository is my separate reference implementation." }
    ],
    tags: ["Control Tower", "Organizations", "SCPs", "IAM Identity Center"],
    repo: "aws-landing-zone-terraform"
  },
  {
    number: "02",
    title: "GitHub Actions with AWS OIDC",
    category: "CI/CD • IAM • Security",
    summary: "Implemented federated GitHub Actions authentication using OIDC and scoped IAM roles, replacing long-lived AWS credentials across 30+ repositories.",
    outcome: "Reduced credential-management risk and improved least-privilege CI/CD access.",
    caseStudy: [
      { label: "Problem", text: "CI/CD pipelines relied on long-lived AWS credentials stored in repositories, which are hard to rotate and audit." },
      { label: "Architecture", text: "GitHub Actions requests an OIDC token and assumes a scoped IAM role through AWS STS, with trust policies tied to the calling repository and branch." },
      { label: "Security", text: "No stored AWS keys, short-lived credentials and least-privilege roles per pipeline." },
      { label: "Operations", text: "Rolled out across 30+ repositories, removing the need to rotate stored secrets." },
      { label: "My contribution", text: "Implemented the federation pattern and the roles across the repositories." }
    ],
    tags: ["GitHub Actions", "OIDC", "IAM", "CI/CD"],
    repo: "github-actions-oidc-aws"
  },
  {
    number: "03",
    title: "Private Kubernetes platform",
    category: "EKS • Terraform • GitOps",
    summary: "Worked on private EKS and ECS platforms with reusable Terraform modules across three environments, Argo CD for deployments, autoscaling, persistent storage and GPU workloads. Terraform changes were reviewed as pull requests before they were deployed.",
    outcome: "Repeatable platform foundations for engineering teams and controlled workload delivery.",
    caseStudy: [
      { label: "Problem", text: "Engineering teams needed repeatable, controlled foundations for running workloads on Kubernetes." },
      { label: "Architecture", text: "Private EKS clusters built from reusable Terraform patterns (VPC, EKS with IRSA, IAM service roles), with Argo CD for GitOps delivery." },
      { label: "Security", text: "Private cluster networking and IAM roles for service accounts, so workloads get scoped AWS permissions." },
      { label: "Operations", text: "Workload autoscaling, persistent storage and network integrations, delivered through Git-driven deployments. Terraform modules were reused across 3 environments." },
      { label: "My contribution", text: "Worked on the private EKS environments and the reusable Terraform patterns." }
    ],
    tags: ["Amazon EKS", "Terraform", "Argo CD", "Kubernetes"],
    repo: "terraform-aws-modules"
  },
  {
    number: "04",
    title: "Hybrid network connectivity",
    category: "Networking • AWS • Security",
    summary: "Designed and implemented AWS Transit Gateway networking and supported Direct Connect, Site-to-Site VPN, Route 53, load balancers, Nginx, AWS Network Firewall and Palo Alto for secure connectivity between on-premises and AWS.",
    outcome: "Secure, predictable routing between on-premises and cloud workloads, and a clear path for troubleshooting when something breaks.",
    tags: ["Transit Gateway", "Direct Connect", "VPN", "Network Firewall", "Palo Alto"]
  },
  {
    number: "05",
    title: "Secure SFTP modernization",
    category: "AWS • Storage • Cost optimization",
    summary: "Contributed to modernizing a legacy EC2-based FTP/FTPS/SFTP service with AWS Transfer Family and S3, using vendor-isolated prefixes, IAM roles and lifecycle controls.",
    outcome: "About a 70% cost reduction in that environment, with less server patching and maintenance overhead.",
    caseStudy: [
      { label: "Problem", text: "A legacy EC2-based FTP/FTPS/SFTP pattern that required ongoing server patching and maintenance." },
      { label: "Architecture", text: "AWS Transfer Family in front of Amazon S3, with IAM roles for access and S3 lifecycle policies for retention." },
      { label: "Security", text: "Vendor-isolated S3 prefixes and controlled, role-based access so each vendor reaches only its own data." },
      { label: "Operations", text: "Removed the self-managed servers, which reduced patching and routine maintenance overhead." },
      { label: "Financial impact", text: "About a 70% cost reduction in that environment." },
      // Optional: add verified monthly before and after figures to the line above.
      { label: "My contribution", text: "Contributed to the migration and its ongoing operational support." }
    ],
    tags: ["AWS Transfer Family", "Amazon S3", "IAM", "Lifecycle policies"]
  },
  {
    number: "06",
    title: "Vulnerability management & security posture",
    category: "Security • AWS • Operations",
    summary: "Worked with security teams on vulnerability management and remediation across AWS, Windows and Linux, using Wiz, Darktrace, Security Hub, GuardDuty, Inspector, Config, CloudTrail and Athena for posture review and investigation, and coordinating patching with engineering owners.",
    outcome: "Security findings that are prioritized, assigned, fixed and verified instead of sitting in a queue.",
    tags: ["Wiz", "Darktrace", "Security Hub", "GuardDuty", "Inspector", "Athena"]
  },
  {
    number: "07",
    title: "Hybrid infrastructure modernization",
    category: "Migration • Networking",
    summary: "Contributed to the VMware-to-AWS modernization using Migration Hub, MGN, DMS and Elastic Disaster Recovery, including connectivity, network design and Terraform-based provisioning.",
    outcome: "A structured path from legacy infrastructure toward cloud-managed services.",
    tags: ["VMware", "AWS MGN", "Migration Hub", "DMS", "Terraform"]
  },
  {
    number: "08",
    title: "Resilient data platform foundations",
    category: "Data • Availability • Operations",
    summary: "Supported data platform components including Kafka, RDS Multi-AZ, backups, DMS and managed storage integrations, with attention to recovery and operational support.",
    outcome: "Improved resilience and maintainability through managed services and repeatable operations.",
    tags: ["Amazon RDS", "Kafka", "DMS", "Elastic Disaster Recovery"]
  },
  {
    number: "09",
    title: "Disaster recovery & resilience",
    category: "Resilience • Backup • Operations",
    summary: "Supported AWS Elastic Disaster Recovery, Veeam backups and recovery planning, and validated Multi-AZ failover through regular resilience testing, with post-incident reviews feeding back into runbooks.",
    outcome: "Recovery procedures that are written down, tested and improved after each incident.",
    tags: ["Elastic Disaster Recovery", "Veeam", "Multi-AZ", "Runbooks"],
    repo: "aws-dr-resilience-toolkit"
  },
  {
    number: "10",
    title: "Hybrid identity & endpoint management",
    category: "Identity • Microsoft • Security",
    summary: "Built Entra ID enterprise-application SSO (SAML, SCIM) for AWS, Salesforce and other applications with access managed through AD groups, and supported Active Directory, Group Policy, ADFS, Intune, SCCM and WSUS.",
    outcome: "Single sign-on with group-based access and managed Windows endpoints.",
    tags: ["Entra ID", "ADFS", "Intune", "SCCM", "WSUS"]
  },
  {
    number: "11",
    title: "Azure AKS & Entra ID access",
    category: "Azure • AKS • Identity",
    summary: "Built Azure Kubernetes Service (AKS) clusters and VNets for a data lake project, alongside Entra ID enterprise-application SSO with access managed through AD groups.",
    outcome: "Kubernetes workloads on Azure with controlled networking and group-based, identity-driven access.",
    caseStudy: [
      { label: "Problem", text: "A data lake project needed Kubernetes workloads on Azure with controlled networking and clear, auditable access." },
      { label: "Architecture", text: "AKS clusters inside Azure VNets, provisioned as code. In my reference implementation, Entra ID groups map to Azure RBAC roles on the cluster." },
      { label: "Security", text: "Identity-based access through Entra ID groups instead of shared credentials, with network separation by subnet." },
      { label: "Operations", text: "Access changes happen by changing group membership, so joiners and leavers do not need cluster-level changes." },
      { label: "My contribution", text: "Built the AKS clusters and VNets for the data lake project and built Entra ID SSO for AWS, Salesforce and other apps. The linked repository is my separate reference implementation." }
    ],
    tags: ["Azure AKS", "VNets", "Entra ID", "Azure RBAC", "Terraform"],
    repo: "azure-aks-vnet-terraform"
  },
  {
    number: "12",
    title: "Secure Amazon Bedrock foundation",
    category: "Generative AI • Security • AWS",
    summary: "Contributed to the secure foundation for Amazon Bedrock, helping define and put in place the private networking and guardrail controls for generative-AI workloads.",
    outcome: "A governed starting point for teams adopting generative AI on AWS.",
    tags: ["Amazon Bedrock", "Guardrails", "Private networking", "IAM"]
  },
  {
    number: "13",
    title: "Production operations & incident response",
    category: "Reliability • Observability • On-call",
    summary: "Supported 24x7 production operations for five engineering teams, handling roughly 10 incidents a week with Prometheus, Grafana, Splunk, Datadog and CloudWatch for monitoring, root-cause analysis and written runbooks.",
    outcome: "Incidents handled consistently, with each fix written down for the next time.",
    tags: ["Datadog", "CloudWatch", "Grafana", "Athena", "Runbooks"]
  },
  {
    number: "14",
    title: "Standards, mentoring & documentation",
    category: "Architecture • Enablement • Leadership",
    summary: "Contributed to architecture standards, decision records and runbooks, reviewed engineers' Terraform code, and led bi-weekly AWS knowledge-sharing sessions for the engineering teams.",
    outcome: "Shared practices across five teams, so knowledge does not sit with one person.",
    tags: ["Architecture standards", "Decision records", "Confluence", "Mentoring"]
  }
];
export const repos = [
  { name: "aws-landing-zone-terraform", summary: "Multi-account AWS Organization with OUs, SCP guardrails, organization CloudTrail and delegated security services.", tags: ["Terraform", "SCPs", "CloudTrail"] },
  { name: "github-actions-oidc-aws", summary: "Keyless GitHub Actions deployments with least-privilege roles and short-lived credentials.", tags: ["OIDC", "IAM", "GitHub Actions"] },
  { name: "terraform-aws-modules", summary: "Reusable Terraform modules for a secure VPC, EKS with IRSA, and IAM service roles.", tags: ["VPC", "EKS", "IRSA"] },
  { name: "aws-cost-optimizer", summary: "Read-only Python CLI that finds idle and orphaned AWS resources and estimates monthly savings.", tags: ["FinOps", "Python", "Rightsizing"] },
  { name: "aws-dr-resilience-toolkit", summary: "Multi-AZ failover test, AZ spread check, and runbooks for Elastic Disaster Recovery drills and Veeam restore tests.", tags: ["Elastic DR", "Veeam", "Multi-AZ"] },
  { name: "azure-aks-vnet-terraform", summary: "Terraform for an Azure VNet with NSGs and a zone-redundant AKS cluster, with Microsoft Entra ID groups mapped to Azure RBAC for Kubernetes and a keyless GitHub Actions pipeline.", tags: ["Azure", "AKS", "Entra ID"] },
  { name: "ai-agent-guardrails-aws", summary: "Guardrails for running AI coding agents headlessly in CI: short-lived read-only credentials, protected-path approval gates and usage and cost logging. A template with unit-tested tooling, not a production deployment.", tags: ["OIDC", "Approval gates", "Cost tracking"], personal: true }
];

export const recommendations = [
  { name: "Punitkumar Tandel", role: "Solution architect · Worked together at Numeris", text: "I had the pleasure of working closely with Damanpreet on multiple projects and applications, and their technical expertise in AWS infrastructure and Cloud Operations was instrumental to our success. When a critical incident arose, Damanpreet stepped in with immediate, professional assistance. He rapidly diagnosed the issue, stabilized our environment, and established clear response protocols to resolve the incident with impressive turnaround time. Beyond incident management, Damanpreet built and streamlined our AWS deployment pipeline, greatly improving our team\u2019s deployment velocity and platform reliability. Their responsiveness, deep infrastructure knowledge, and calm demeanor under pressure make them an incredible asset to any engineering or cloud team. I would welcome the opportunity to work with Damanpreet again anytime." },
  { name: "Alexander Tkachenko", role: "Senior Software Engineer · Numeris", text: "I had a great experience working with Damanpreet on several complex AWS solutions involving Lambda, API Gateway, ELB, ECS, SQS, and other AWS services. He consistently demonstrated strong AWS infrastructure expertise, followed architectural best practices, and was always quick to respond when application or infrastructure issues arose. I was also impressed by his ability to learn new technologies quickly and turn that knowledge into practical solutions. Damanpreet is knowledgeable, dependable, and a great person to collaborate with. I highly recommend him." },
  { name: "Randy Kolenko", role: "Creator of Maestro, the open source workflow engine and Senior Solutions Architect", text: "I had the absolute pleasure of working with Damanpreet at Numeris where he led the IT team for incident support, AWS architecture and all of the deployment pipelines for our custom written business application. No matter what the issue was, Damanpreet was on it. Coming up with solutions to problems that involved security, connectivity and accessibility. Without Damanpreet\u2019s AWS knowledge, the site would not have been able to run nearly as good as it did, providing expert knowledge on AWS, SSO, networking, databases and multiple operating systems. I hope I have the opportunity to work with Damanpreet again in the future! He\u2019s not only an exceptional AWS cloud architect, he\u2019s also an exceptional person." }
];

export const education = [
  { title: "Master of Computer Applications (MCA)", detail: "Punjab Technical University", year: "2007–2009" },
  { title: "Bachelor of Computer Applications (BCA)", detail: "Panjab University", year: "2004–2006" }
];

// Add ONLY examinations you have successfully passed. While this list is empty, the section is hidden.
export const certifications = [
  { title: "AWS Certified Solutions Architect – Professional", detail: "Amazon Web Services · certification exam passed", year: "2026", url: "https://www.credly.com/badges/9c557a99-e420-433a-94c6-8925423825b4/" },
  { title: "AWS Incident Response Demonstrated", detail: "Amazon Web Services · hands-on AWS environment exam passed", year: "2026", url: "https://www.credly.com/badges/17b22bc8-bc95-496d-86dc-d39a2872f2c4" },
  { title: "AWS Serverless Demonstrated", detail: "Amazon Web Services · hands-on AWS environment exam passed", year: "2026",url: "https://www.credly.com/badges/d6bb6324-52be-4d2f-8c92-7f79265b6fba" },
  { title: "AWS Certified Solutions Architect – Associate", detail: "Amazon Web Services · certification exam passed", year: "2022",url: "https://www.credly.com/badges/4bfa5b0b-1dd3-43f4-bdab-e3f988cdf168" }
];

export const learningCredentials = [  
  { title: "AWS Knowledge: Serverless – Training Badge", detail: "AWS training badge (not a certification exam)", year: "2026",url: "https://www.credly.com/badges/6b921b1b-c608-4a2f-8386-1b45ff59f914/" },
  { title: "Build Infrastructure with Terraform on Google Cloud", detail: "Google Cloud skill badge", year: "2026",url: "https://www.credly.com/badges/6793eb01-6a21-4541-8dc5-728ef9f039b7/" },
  { title: "Connecting Cloud Networks with NCC", detail: "Google Cloud learning credential", year: "Learning",url: "https://www.credly.com/badges/77f4c717-0604-4311-a819-312537b45d57/" }
];

export const languages = [
  { title: "English", detail: "Full professional proficiency", year: "" },
  { title: "Punjabi and Hindi", detail: "Native", year: "" }
];

export const architectureTraining = [
  { title: "TOGAF Foundation and Practitioner", detail: "Training completed.", year: "Training" }
];

// Keep this list short: recruiters rarely wait for a long ticker to loop.
// The $100K figure is cumulative across initiatives (not annual).
export const highlights = [
  { tag: "EXPERIENCE", text: "20+ years in IT, including 4+ years of AWS engineering in Canada", href: "#experience" },
  { tag: "CERTIFIED", text: "AWS Solutions Architect – Professional, Incident Response and Serverless Demonstrated", href: "#education" },
  { tag: "RELIABILITY", text: "24x7 on-call for five teams: incident response, root cause analysis and runbooks", href: "#experience" },
  { tag: "GOVERNANCE", text: "Multi-account AWS governance with Control Tower and SCPs", href: "#projects" },
  { tag: "PLATFORM", text: "Terraform, private EKS and GitOps platforms", href: "#projects" },
  { tag: "AZURE", text: "Azure AKS, VNets and Entra ID SSO alongside AWS", href: "#projects" },
  { tag: "SECURITY", text: "GitHub Actions OIDC across 30+ repositories", href: "#projects" },
  { tag: "VULN MGMT", text: "Vulnerability remediation with Wiz, Security Hub and Inspector", href: "#simulator" },
  { tag: "COST", text: "$100K cumulative savings across initiatives (not annual)", href: "#about" }
];
