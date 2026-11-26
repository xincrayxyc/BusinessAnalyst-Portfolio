"use client";

import { useState } from "react";
import CaseFile, { CaseFileData } from "./CaseFile";
import SideProjectCard, { SideProjectData } from "./SideProjectCard";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "agile", label: "Agile Delivery" },
  { key: "data", label: "Data Analytics" },
  { key: "bpm", label: "Process Improvement" },
];

const CASE_FILES: CaseFileData[] = [
  {
    id: "CASE 01",
    title: "Commercial Approval System",
    client: "Plaza Premium Group · Sales & Finance Application",
    tags: ["bpm"],
    filterTags: "bpm",
    skillTags: ["Requirements Gathering", "Process Mapping", "Workflow Design", "Power Platform", "Vendor Management"],
    background: (
      <>
        The <strong>sales department</strong> was running its commercial
        approvals through a <strong>highly manual process</strong>, with
        requests, figures, and sign-offs scattered across{" "}
        <strong>Excel spreadsheets</strong> and <strong>email threads</strong>.
        Without a <strong>central system</strong>, it was hard to tell where a
        request stood, who had approved what, or which version of the numbers
        was final. <strong>Commercial Approval</strong> is an app built on{" "}
        <strong>Microsoft Power Platform</strong> to bring the whole approval
        journey into <strong>one system</strong>, so every request is{" "}
        <strong>recorded from submission to final approval</strong> and
        everyone involved works from the <strong>same information</strong>.
      </>
    ),
    role: (
      <>
        <strong>Compiled requirements</strong> from business users, mainly
        the <strong>finance</strong> and <strong>sales teams</strong>, then{" "}
        <strong>consolidated their ideas</strong> and worked through gaps and
        conflicting requests before development started, to set the system up
        for a better outcome. <strong>Designed the ideal workflow</strong>,{" "}
        <strong>aligned it with internal teams</strong> first, and then{" "}
        <strong>communicated our expectations to the vendor</strong> as a
        clear, agreed baseline for the build.
      </>
    ),
    methodologyTags: ["As-Is / To-Be Mapping", "Requirements Workshops", "Vendor Alignment"],
    approachPending: false,
    approachText: (
      <>
        Started by mapping the <strong>as-is process</strong>, tracing how a
        request moved between sales and finance through spreadsheets and
        emails, to find where <strong>delays</strong>,{" "}
        <strong>duplicate data entry</strong>, and{" "}
        <strong>lost visibility</strong> were happening. Ran{" "}
        <strong>requirements sessions</strong> with sales and finance, first
        separately and then together, so each team&apos;s needs were heard
        before reconciling them. Turned the consolidated requirements into a{" "}
        <strong>to-be workflow</strong> that defines{" "}
        <strong>approval stages</strong>, <strong>roles and permissions</strong>,
        and <strong>status tracking</strong>, and reviewed it internally
        before walking the vendor through it. Requirements were then kept{" "}
        <strong>traceable through testing</strong>, so what was delivered
        matched what the business had agreed.
      </>
    ),
    challengesPending: false,
    challengesText: (
      <>
        Sales and finance came in with <strong>different priorities</strong>.
        Sales wanted <strong>speed</strong>, while finance needed{" "}
        <strong>proper checks and control</strong>, and ideas from both
        sides were often <strong>scattered or overlapping</strong>. Much of
        the existing process also lived in <strong>informal habits</strong>{" "}
        rather than written rules, so it had to be turned into clear approval
        logic. Getting <strong>internal agreement before involving the
        vendor</strong> took extra rounds of discussion, but it meant the
        vendor received <strong>one consistent set of expectations</strong>{" "}
        instead of conflicting feedback mid-build.
      </>
    ),
    outcome: (
      <>
        Replaced Excel and email tracking with a{" "}
        <strong>single system of record</strong> for commercial approvals,
        giving sales and finance <strong>real-time visibility</strong> of
        each request&apos;s status and a{" "}
        <strong>complete audit trail</strong> from submission to sign-off.
        Approvals became <strong>easier to track</strong>, with{" "}
        <strong>fewer follow-up emails</strong> and{" "}
        <strong>clear ownership at every stage</strong>, building a more{" "}
        <strong>transparent and accountable</strong> approval process.
      </>
    ),
    images: ["/projects/commercial-approval/as-is-to-be.svg"],
    imagesNote:
      "Illustrative overview of the approval process before and after the Power Platform app.",
  },
  {
    id: "CASE 02",
    title: "Astute Modernization",
    client: "Ewamed (Visamed International) · Healthcare System",
    tags: ["bpm", "agile"],
    filterTags: "bpm agile",
    skillTags: ["Requirements Gathering", "Process Analysis", "SQL", "Power BI"],
    background: (
      <>
        <strong>Astute</strong> is a healthcare system widely used across{" "}
        <strong>Qualitas clinics</strong> as well as{" "}
        <strong>outsourced clinics</strong>, handling everything from{" "}
        <strong>inventory</strong> and <strong>patient records</strong> to{" "}
        <strong>reporting</strong>. As usage scaled across this many sites,
        the legacy workflow began showing <strong>data accuracy issues</strong>,{" "}
        <strong>reporting gaps</strong>, and <strong>manual handoffs</strong>{" "}
        that slowed clinics down and created friction for end users, which
        led to an <strong>entire system revamp</strong> rather than a
        series of smaller fixes.
      </>
    ),
    role: (
      <>
        Led <strong>process analysis</strong> and{" "}
        <strong>stakeholder engagement</strong> workstreams as part of the
        end-to-end modernization effort, working between business
        stakeholders and the technical delivery team. Planned the{" "}
        <strong>workflow and overall timeline</strong> for the revamp
        together with the <strong>product lead</strong>.
      </>
    ),
    methodologyTags: ["Process Mapping", "Stakeholder Workshops", "Scrum"],
    approachPending: false,
    approachText: (
      <>
        Mapped the existing workflow end to end across the{" "}
        <strong>inventory</strong>, <strong>product</strong>, and{" "}
        <strong>reporting modules</strong> to pinpoint exactly where the{" "}
        <strong>data accuracy issues</strong>, <strong>reporting gaps</strong>,
        and <strong>manual handoffs</strong> were originating. Since this
        was an <strong>entire system revamp</strong> rather than a series
        of patches, the workflow and delivery timeline were planned
        together with the <strong>product lead</strong> before
        development began, so the rebuild had a clear sequence to follow
        rather than being tackled module by module on an ad hoc basis.
        Worked closely with stakeholders across Qualitas and outsourced
        clinics to <strong>redesign the workflow logic</strong>, then{" "}
        <strong>validated each change against real test data</strong> before
        rolling it out, so the fixes addressed the root cause rather than just
        the symptom.
      </>
    ),
    challengesPending: false,
    challengesText: (
      <>
        With Astute running across both Qualitas-operated and outsourced
        clinics, the <strong>product</strong> and <strong>inventory data</strong>{" "}
        spanned <strong>thousands of records</strong>, so even small
        inconsistencies could cascade into reporting errors downstream.{" "}
        <strong>Re-running the redesigned workflow repeatedly against live
        data</strong>, rather than relying on a single pass, was what
        eventually confirmed the errors had genuinely been resolved rather
        than just temporarily masked.
      </>
    ),
    outcome: (
      <>
        Delivered a <strong>redesigned workflow</strong> that ran cleanly
        across repeated testing with{" "}
        <strong>no further errors encountered</strong>, giving both Qualitas
        and outsourced clinics <strong>accurate inventory data</strong> and{" "}
        <strong>reliable BI reporting</strong> on metrics like{" "}
        <strong>top products by value and quantity</strong>,{" "}
        <strong>new patients</strong>, and{" "}
        <strong>medical history trends</strong>.
      </>
    ),
    images: [
      "/projects/astute/inventory-products.png",
      "/projects/astute/bi-dashboard-1.png",
      "/projects/astute/bi-dashboard-2.png",
    ],
  },
  {
    id: "CASE 03",
    title: "Qualitas+ App",
    client: "Ewamed (Visamed International) · Healthcare System",
    tags: ["bpm", "agile"],
    filterTags: "bpm agile",
    skillTags: ["Requirements Gathering", "API Integration"],
    background: (
      <>
        <strong>Qualitas+</strong> is the patient-facing companion to{" "}
        <strong>Astute</strong>, made up of two linked pieces: a{" "}
        <strong>mobile app</strong> used widely by patients, and a{" "}
        <strong>website</strong> used by clinics that integrate with the
        platform. Together they let patients{" "}
        <strong>search for nearby clinics and pharmacies</strong> across
        Qualitas locations and partner vendors, and{" "}
        <strong>book appointments</strong> directly with a specific doctor
        or clinic. The platform is maintained and developed continuously,
        with new versions shaped largely by what clients need next.
      </>
    ),
    role: (
      <>
        Work across the full lifecycle of the app and website, combining{" "}
        <strong>ongoing maintenance and support</strong> with{" "}
        <strong>requirements gathering</strong> and{" "}
        <strong>design work</strong> for new features as they come in from
        clients.
      </>
    ),
    methodologyTags: ["Requirements Gathering", "Third-Party Integration", "Agile"],
    approachPending: false,
    approachText: (
      <>
        Since Qualitas+ and Astute are linked, changes on one side often
        have implications for the other, so new feature work starts with
        understanding how a request affects both the{" "}
        <strong>patient-facing app</strong> and the{" "}
        <strong>clinic-facing website</strong> before any design begins.
        For features like the <strong>location search</strong> and{" "}
        <strong>appointment booking function</strong>, that meant working
        closely with <strong>third-party vendors</strong> to understand
        the data and APIs they could provide, then designing around what
        was actually available rather than assuming the integration would
        behave a certain way. A large part of the approach is{" "}
        <strong>ongoing clarification</strong>, since integration details
        with external parties tend to surface gradually rather than all
        at once.
      </>
    ),
    challengesPending: false,
    challengesText: (
      <>
        Working with <strong>third-party vendors</strong> on data and{" "}
        <strong>API integration</strong> meant a steady stream of{" "}
        <strong>clarification meetings</strong>, since each vendor's data
        didn't always map cleanly onto what the app or website needed to
        display or process. Because Qualitas+ links to Astute, changes
        also needed to be checked against how they'd affect the other
        system, adding another layer to coordinate. This work is{" "}
        <strong>ongoing</strong>, so the integration picture keeps
        evolving rather than settling into a single fixed scope.
      </>
    ),
    outcome: (
      <>
        Delivered a platform that lets patients{" "}
        <strong>find nearby clinics, pharmacies, and partner vendors</strong>{" "}
        and <strong>book appointments</strong> directly, while keeping the{" "}
        <strong>app and website in sync</strong> with each other and with
        Astute as new versions roll out based on client needs.
      </>
    ),
    images: [
      "/projects/qualitas-plus/app-home.jpg",
      "/projects/qualitas-plus/app-profile.jpg",
    ],
  },
  {
    id: "CASE 04",
    title: "PACS Modernization",
    client: "Ewamed (Visamed International) · Laundry Management System",
    tags: ["bpm", "agile"],
    filterTags: "bpm agile",
    skillTags: ["Requirements Gathering", "UAT", "SQL", "API Integration"],
    background: (
      <>
        PACS is a <strong>laundry management system</strong> built around{" "}
        <strong>role-based access</strong>, where different users see
        different buttons, sections, and menus depending on their
        permissions. The client needed to modernize the system, including
        adding <strong>quality control dashboards</strong> across each test
        type, to keep pace with evolving regulatory and operational
        requirements. Part of the engagement was also a{" "}
        <strong>redesign and re-consolidation of entry points and
        modules</strong>, since several had been built as separate
        modules when they didn't need to be.
      </>
    ),
    role: (
      <>
        Gathered and clarified requirements from the client, then helped{" "}
        <strong>build and configure parts of the system</strong> itself,
        including the requested <strong>test dashboards</strong>, alongside
        leading <strong>process improvement discussions</strong>,{" "}
        <strong>UAT execution</strong>, and{" "}
        <strong>deployment coordination</strong>. Also led the{" "}
        <strong>review and consolidation of redundant modules</strong>{" "}
        across the system.
      </>
    ),
    methodologyTags: ["UAT Management", "Deployment Coordination", "Kanban"],
    approachPending: false,
    approachText: (
      <>
        Worked directly with the client to translate their{" "}
        <strong>role-based access requirements</strong> into a working
        permission structure, then built out the{" "}
        <strong>dashboards they requested for each test type</strong> (
        <strong>Moisture</strong>, <strong>PC Helmke Drum</strong>,{" "}
        <strong>PC ASTM</strong>, and <strong>ESD testing</strong>), including
        trend views like the <strong>weekly ESD test results breakdown</strong>{" "}
        across conductive, dissipative, and insulative categories.
        Separately, reviewed the system's existing entry points and found
        that several modules had been split apart without a real need to
        be separate, such as <strong>Moisture Tests</strong> and{" "}
        <strong>Moisture Bag Release</strong> existing as two distinct
        modules when they covered the same underlying workflow, so these
        were <strong>consolidated back into a single module</strong>{" "}
        to simplify navigation and reduce duplication. Cross-checked
        the <strong>API provided by the client's end</strong> against what the
        system actually needed, flagging gaps early so the delivery timeline
        could be planned realistically rather than discovered mid-build.
      </>
    ),
    challengesPending: false,
    challengesText: (
      <>
        The client side surfaced a high volume of requirements that were
        difficult to consolidate, and getting them to <strong>compile
        feedback and commit to a final decision</strong> took repeated
        rounds of clarification. This was compounded by gaps in the{" "}
        <strong>API they provided</strong>, where missing fields or
        endpoints only became apparent once development was underway,
        making it necessary to <strong>re-check the API against
        requirements</strong> and adjust the <strong>delivery timeline</strong>{" "}
        as new gaps surfaced.
      </>
    ),
    outcome: (
      <>
        Delivered a system the client was satisfied with, including the{" "}
        <strong>requested QC dashboards</strong> built into each test
        workflow, <strong>consolidated modules</strong> that removed
        unnecessary duplication like the merged{" "}
        <strong>Moisture Tests</strong> module, <strong>role-based
        access</strong> working as intended across different user types,
        and a <strong>realistic delivery timeline</strong> maintained
        despite the API gaps surfaced along the way.
      </>
    ),
    images: [
      "/projects/pacs/wash-information-details.png",
      "/projects/pacs/esd-test-trend.png",
    ],
  },
  {
    id: "CASE 05",
    title: "E-Invoicing Rollout",
    client: "Ewamed (Visamed International) · LHDN E-Invoicing Compliance",
    tags: ["bpm"],
    filterTags: "bpm",
    skillTags: ["Issue Resolution", "Technical Support"],
    background: (
      <>
        Malaysia's <strong>LHDN e-Invoicing mandate</strong> required the
        business to submit invoices, credit notes, and debit notes through a
        compliant middleware across several internal customer systems,
        including <strong>Astute</strong>, <strong>OSC</strong> (integrated
        with Strateq HIS), <strong>Vista</strong> (integrated with
        Salesforce and Quickbooks), and <strong>MLIT</strong>. Each customer
        had its own document flows, consolidation schedules, and
        integration quirks that needed to keep working reliably against
        LHDN's submission and validation requirements.
      </>
    ),
    role: (
      <>
        Handled <strong>day-to-day issue resolution</strong> across all
        e-Invoicing clients, alongside hands-on configuration work like{" "}
        <strong>onboarding new companies</strong> and{" "}
        <strong>managing user access</strong> through the admin middleware.
      </>
    ),
    methodologyTags: ["Issue Resolution", "Client Onboarding", "Kanban"],
    approachPending: false,
    approachText: (
      <>
        Worked within the standard{" "}
        <strong>Receive → Process → Submit → Validate → Post Submission</strong>{" "}
        flow that every invoice moves through, using that structure to
        narrow down where a given issue was actually occurring. When a
        submission failed or showed a mismatch (like an invoice marked{" "}
        <strong>valid in the LHDN portal</strong> but still showing{" "}
        <strong>processed in the middleware</strong>), traced it back
        through the relevant stage and the client's own system (
        <strong>Strateq HIS</strong> for OSC, <strong>Salesforce</strong>{" "}
        for Vista, the ERP login API for MLIT) to confirm whether the root
        cause sat on the client side or in the middleware integration.
        Handled new company onboarding through the{" "}
        <strong>middleware API</strong> and kept{" "}
        <strong>user access</strong> up to date as teams changed.
      </>
    ),
    challengesPending: false,
    challengesText: (
      <>
        Each client integrated differently, so the same category of
        issue, such as a <strong>data mapping error</strong> or an{" "}
        <strong>LHDN rejection code</strong>, could trace back to a
        completely different root cause depending on whether it came from
        Astute, OSC, Vista, or MLIT. <strong>Rate limits</strong> on
        submission and validation calls added another constraint, since
        issues sometimes only surfaced once a client's invoice volume
        pushed close to those limits, which made some problems hard to
        reproduce outside of live conditions.
      </>
    ),
    outcome: (
      <>
        Kept <strong>e-Invoicing submissions compliant and flowing</strong>{" "}
        across four structurally different client integrations, resolving
        issues as they came up while also handling{" "}
        <strong>new company onboarding</strong> and{" "}
        <strong>user management</strong> so the system could keep scaling
        without compliance gaps.
      </>
    ),
    images: ["/projects/e-invoicing/workflow-diagram.svg"],
  },
  {
    id: "CASE 06",
    title: "Business Intelligence Projects",
    client: "Accenture · Internal & Client Reporting",
    tags: ["data"],
    filterTags: "data",
    skillTags: ["Power BI", "Data Modelling", "SQL"],
    background: (
      <>
        Project teams and business stakeholders needed{" "}
        <strong>consistent, real-time visibility</strong> into project
        progress, performance, and operational metrics to support timely
        decisions, rather than relying on static reports that were already
        out of date by the time they were reviewed.
      </>
    ),
    role: (
      <>
        Designed and built <strong>Power BI dashboards</strong> and
        supporting reporting solutions for tracking delivery and
        performance metrics, working from the data each client was able to
        provide.
      </>
    ),
    methodologyTags: ["Power BI", "Data Modelling", "Stakeholder Reporting"],
    approachPending: false,
    approachText: (
      <>
        Started each dashboard by mapping out what stakeholders actually
        needed to see and how often, then built the{" "}
        <strong>data model</strong> underneath it so the numbers stayed
        consistent across views rather than being calculated differently in
        each chart. Combined <strong>KPI summary cards</strong>,{" "}
        <strong>trend charts over time</strong>,{" "}
        <strong>category breakdowns</strong>, and{" "}
        <strong>geographic views</strong> depending on what best
        communicated each metric, then refined the layout with stakeholders
        until the dashboard answered their questions at a glance rather
        than requiring extra digging.
      </>
    ),
    challengesPending: false,
    challengesText: (
      <>
        The dashboards could only ever be as good as the{" "}
        <strong>data provided by the client</strong>. When that underlying
        data had gaps or inconsistencies, stakeholders sometimes expected
        the dashboard to surface insights or numbers that simply weren't
        supported by what was actually in the dataset, which meant managing
        expectations around what the data could and couldn't show, rather
        than the dashboard itself being the limitation.
      </>
    ),
    outcome: (
      <>
        Enabled <strong>faster, data-driven decision-making</strong> across
        project and business stakeholders by giving them dashboards built
        on a <strong>consistent data model</strong>, replacing the delays
        and version mismatches that came with static reporting.
      </>
    ),
    images: [
      "/projects/bi-projects/trek-dashboard-1.png",
      "/projects/bi-projects/trek-dashboard-2.png",
    ],
    imagesNote:
      "Client dashboards can't be shown due to confidentiality. These are from a personal Power BI practice project using public sample data, shown here to demonstrate dashboard design and data modelling skills.",
  },
  {
    id: "CASE 07",
    title: "Distributor Management System",
    client: "Accenture · Global Consumer Clients",
    tags: ["bpm"],
    filterTags: "bpm",
    skillTags: ["Requirements Gathering", "Functional Specs", "SQL"],
    background: (
      <>
        Several global consumer clients, including{" "}
        <strong>Nestlé</strong>, <strong>Reckitt Benckiser</strong>, and{" "}
        <strong>Carlsberg</strong>, relied on a shared{" "}
        <strong>Distributor Management System (DMS)</strong> covering the{" "}
        <strong>entire FMCG flow</strong>, from the start of the
        distribution day through to its end, including{" "}
        <strong>inventory</strong>, <strong>trade assets</strong>, and{" "}
        <strong>transactions</strong>. The system needed{" "}
        <strong>ongoing support and enhancement</strong> across every
        client account to keep up with day-to-day business needs.
      </>
    ),
    role: (
      <>
        Provided <strong>system support</strong> across the DMS and the{" "}
        <strong>R7 Mobile Manager (R7MM) portal</strong>, preparing{" "}
        <strong>functional specifications</strong> for enhancements and{" "}
        <strong>DBN (data breach notification) instructions</strong> where
        needed, while maintaining the system across multiple client
        accounts.
      </>
    ),
    methodologyTags: ["Functional Specs", "Multi-Client Delivery"],
    approachPending: false,
    approachText: (
      <>
        Focused primarily on <strong>supporting the system itself</strong>{" "}
        rather than the client's day-to-day operations, stepping in to{" "}
        <strong>check what was happening on the client's side</strong>{" "}
        whenever an issue was reported. Prepared{" "}
        <strong>functional specifications</strong> so that each
        enhancement was clearly scoped before being built, and prepared{" "}
        <strong>DBN (data breach notification) instructions</strong> where
        a reported issue required one. Used the <strong>R7MM portal</strong>{" "}
        to manage device users and access across client accounts, since
        the DMS and R7MM together covered everything from{" "}
        <strong>inventory and stock control</strong> to{" "}
        <strong>device-level access management</strong>.
      </>
    ),
    challengesPending: false,
    challengesText: (
      <>
        Because the same DMS and R7MM setup served{" "}
        <strong>multiple global consumer clients</strong> at once, an issue
        traced back to one client's configuration could easily look
        similar to an unrelated issue on another client's account, so each
        report needed to be checked carefully against the right client's
        side before assuming the cause. Keeping enhancements consistent
        across accounts while still respecting each client's own setup
        meant the functional specs, and any DBN instructions when required,
        had to be precise enough to avoid the same ambiguity recurring on
        the next request.
      </>
    ),
    outcome: (
      <>
        Kept the <strong>DMS and R7MM portal</strong> running reliably
        across multiple <strong>global consumer clients</strong>,
        supporting the full FMCG flow end to end while keeping
        enhancements clearly scoped through{" "}
        <strong>functional specs</strong> and handling{" "}
        <strong>DBN instructions</strong> for each client account as
        needed.
      </>
    ),
    images: [
      "/projects/distributor-mgmt/dms-portal.jpg",
      "/projects/distributor-mgmt/r7mm-portal.jpg",
    ],
    imagesNote:
      "Client-identifying details such as user IDs, company IDs, and hardware IDs have been redacted from these screenshots.",
  },
];

const SIDE_PROJECTS: SideProjectData[] = [
  {
    title: "EV Charging Network Optimization",
    description:
      "Web app combining predictive modelling and a conversational chatbot to support charging station location optimization and deployment decisions.",
    credit: "First Author · Shortlisted finalist, SIET 2024",
    skillTags: ["Python", "Machine Learning"],
    image: "/projects/ev-charging/model-performance-comparison.png",
    imageWidth: 808,
    imageHeight: 710,
  },
  {
    title: "Stock Monitoring System",
    description:
      "Built with Rust and Java to track inventory performance, surface stock trends and anomalies, and generate actionable insights.",
    skillTags: ["Rust", "Java"],
    image: "/projects/stock-monitoring/terminal-output.png",
    imageWidth: 2820,
    imageHeight: 1688,
  },
  {
    title: "Brain Tumor Detection (Deep Learning)",
    description:
      "Applied deep learning models to classify brain MRI scans into tumor categories, with an optimization layer to improve detection accuracy across scan types.",
    credit: "First Author · Presented at ICDECT 2024",
    skillTags: ["Python", "Deep Learning"],
    image: "/projects/brain-tumor/mri-classification-categories.png",
    imageWidth: 900,
    imageHeight: 792,
  },
  {
    title: "ML Model Building With SAS & Python",
    description:
      "Built and evaluated machine learning models including data transformation and visualization workflows.",
    skillTags: ["SAS", "Python"],
    image: "/projects/ml-model/pipeline-diagram.svg",
    imageWidth: 546,
    imageHeight: 284,
  },
  {
    title: "Database System Design",
    description:
      "Designed SQL Server databases supporting reporting and analytical needs, with data validation and quality assurance built in.",
    skillTags: ["SQL Server", "SQL"],
    image: "/projects/db-design/ssms-illustrative-mockup.svg",
    imageWidth: 600,
    imageHeight: 360,
  },
];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [openCase, setOpenCase] = useState<string | null>(CASE_FILES[0].id);

  const visibleCases = CASE_FILES.filter(
    (c) => activeFilter === "all" || c.tags.includes(activeFilter)
  );

  return (
    <section id="projects">
      <div className="wrap">
        <div className="section-head">
          <div className="section-kicker">Selected Work</div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-sub">
            A selection of business transformation, process improvement, and
            data analytics work spanning enterprise system modernization,
            UAT delivery, and reporting — each case below breaks down the
            background, approach, methodology, and outcome. Click a row to
            expand it, or open a few at once to compare side by side.
          </p>
        </div>

        <div className="project-filter">
          {FILTERS.map((filter) => (
            <span
              key={filter.key}
              className={`filter-chip ${
                activeFilter === filter.key ? "active" : ""
              }`}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
            </span>
          ))}
        </div>

        <div className="case-files-list">
          {visibleCases.map((c) => (
            <CaseFile
              key={c.id}
              data={c}
              isOpen={openCase === c.id}
              onToggle={() => setOpenCase(openCase === c.id ? null : c.id)}
            />
          ))}
        </div>

        <div className="side-projects">
          <div className="side-projects-head">
            Academic &amp; Independent Projects
          </div>
          <div className="side-grid">
            {SIDE_PROJECTS.map((p) => (
              <SideProjectCard key={p.title} data={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
